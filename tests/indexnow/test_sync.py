import json
import unittest
from io import BytesIO
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch
from urllib.error import HTTPError

from scripts import indexnow


def sitemap(pages):
    entries = "".join(
        f"<url><loc>{indexnow.ORIGIN}{path}</loc><lastmod>{date}</lastmod></url>"
        for path, date in pages.items()
    )
    return f'<urlset xmlns="{indexnow.NS["sm"]}">{entries}</urlset>'.encode()


class IndexNowTests(unittest.TestCase):
    def setUp(self):
        directory = TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.checkpoint = Path(directory.name) / "sitemap.json"
        self.pages = {"/": "2026-01-01", "/refund": "2026-01-01"}
        self.status = 200
        self.root_file = b"fixture-123"
        self.submissions = []
        network = patch.object(indexnow, "urlopen", side_effect=self.respond)
        self.network = network.start()
        self.addCleanup(network.stop)

    def respond(self, request, timeout):
        if request == indexnow.KEY_DISCOVERY:
            return BytesIO(b"fixture-123")
        if request == indexnow.ORIGIN + "/fixture-123.txt":
            response = BytesIO(self.root_file)
            response.geturl = lambda: request
            return response
        if request == indexnow.ORIGIN + "/sitemap.xml":
            return BytesIO(sitemap(self.pages))
        self.assertEqual(request.full_url, indexnow.ENDPOINT)
        self.assertEqual(request.get_method(), "POST")
        self.assertEqual(request.get_header("Content-type"), "application/json; charset=utf-8")
        self.submissions.append(json.loads(request.data))
        if self.status >= 400:
            raise HTTPError(request.full_url, self.status, "submission failed", {}, None)
        response = BytesIO()
        response.status = self.status
        return response

    def test_only_submit_additions_updates_and_removals(self):
        self.assertTrue(indexnow.sync(self.checkpoint))
        self.assertFalse(indexnow.sync(self.checkpoint))
        self.assertEqual(self.submissions, [])
        self.pages = {"/": "2026-02-02", "/new": "2026-02-02"}
        self.status = 202
        self.assertTrue(indexnow.sync(self.checkpoint))
        self.assertEqual(self.submissions, [{
            "host": indexnow.HOST,
            "key": "fixture-123",
            "keyLocation": indexnow.ORIGIN + "/fixture-123.txt",
            "urlList": [indexnow.ORIGIN + p for p in ["/", "/new", "/refund"]],
        }])
        self.assertFalse(indexnow.sync(self.checkpoint))
        self.assertEqual(len(self.submissions), 1)

    def test_failed_submission_is_retried_from_previous_checkpoint(self):
        indexnow.sync(self.checkpoint)
        before = self.checkpoint.read_bytes()
        self.pages["/new"] = "2026-02-02"
        self.status = 429
        with self.assertRaises(HTTPError):
            indexnow.sync(self.checkpoint)
        self.assertEqual(self.checkpoint.read_bytes(), before)
        self.status = 200
        self.assertTrue(indexnow.sync(self.checkpoint))
        self.assertEqual(self.submissions[0], self.submissions[1])

    def test_manual_paths_are_deduplicated_and_checked_against_the_live_sitemap(self):
        indexnow.sync(self.checkpoint, ["/refund", "/refund"])
        self.assertEqual(self.submissions[0]["urlList"], [indexnow.ORIGIN + "/refund"])
        with self.assertRaises(ValueError):
            indexnow.sync(self.checkpoint, ["//other.example/", "/dashboard"])
        self.assertEqual(len(self.submissions), 1)

    def test_absent_key_disables_submissions(self):
        self.network.side_effect = HTTPError(indexnow.KEY_DISCOVERY, 404, "disabled", {}, None)
        self.assertFalse(indexnow.sync(self.checkpoint))
        self.assertFalse(self.checkpoint.exists())
        self.network.assert_called_once()

    def test_wrong_root_file_leaves_the_checkpoint_untouched(self):
        self.root_file = b"different"
        with self.assertRaises(ValueError):
            indexnow.sync(self.checkpoint, ["/"])
        self.assertFalse(self.checkpoint.exists())
        self.assertEqual(self.submissions, [])

    def test_empty_sitemap_does_not_report_mass_deletions(self):
        indexnow.sync(self.checkpoint)
        self.pages = {}
        with self.assertRaises(ValueError):
            indexnow.sync(self.checkpoint)
        self.assertEqual(self.submissions, [])
