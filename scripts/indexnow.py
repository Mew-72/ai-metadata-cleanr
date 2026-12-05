"""Notify IndexNow of changes to the published ScrubAI sitemap."""

import json
import os
import re
import sys
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree

HOST = "www.scrubai.app"
ORIGIN = f"https://{HOST}"
KEY_DISCOVERY = f"{ORIGIN}/indexnow-key.txt"
ENDPOINT = "https://api.indexnow.org/indexnow"
NS = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}


def read_sitemap(xml):
    root = ElementTree.fromstring(xml)
    pages = {}
    for item in root.findall("sm:url", NS):
        url = item.findtext("sm:loc", namespaces=NS) or ""
        parsed = urlsplit(url)
        if (parsed.scheme, parsed.netloc) != ("https", HOST) or parsed.query or parsed.fragment:
            raise ValueError(f"Unexpected canonical URL in sitemap: {url}")
        lastmod = item.findtext("sm:lastmod", namespaces=NS)
        if not lastmod or url in pages:
            raise ValueError(f"Expected a unique URL with a lastmod date: {url}")
        pages[url] = lastmod
    if not pages:
        raise ValueError("Empty or unrecognized sitemap")
    return pages


def sync(checkpoint, paths=()):
    try:
        with urlopen(KEY_DISCOVERY, timeout=30) as response:
            key = response.read(129).decode("utf-8")
    except HTTPError as error:
        if error.code != 404:
            raise
        print("IndexNow is disabled on the production site.")
        return False
    if not re.fullmatch(r"[A-Za-z0-9-]{8,128}", key):
        raise ValueError("Invalid IndexNow verification file")

    key_location = f"{ORIGIN}/{key}.txt"
    with urlopen(key_location, timeout=30) as response:
        if response.geturl() != key_location or response.read(129) != key.encode("utf-8"):
            raise ValueError("The root verification file must serve the exact IndexNow key")

    with urlopen(f"{ORIGIN}/sitemap.xml", timeout=30) as response:
        current = read_sitemap(response.read())

    requested = {ORIGIN + path for path in paths}
    if requested.difference(current):
        raise ValueError("Each requested path must appear in the production sitemap")

    previous = None
    if checkpoint.exists():
        previous = json.loads(checkpoint.read_text(encoding="utf-8"))
        requested.update(
            url for url in current.keys() | previous.keys()
            if current.get(url) != previous.get(url)
        )
    else:
        print(f"Recording {len(current)} existing URLs as the initial baseline.")

    changed = sorted(requested)
    for start in range(0, len(changed), 10_000):
        urls = changed[start:start + 10_000]
        body = {"host": HOST, "key": key, "keyLocation": key_location, "urlList": urls}
        request = Request(
            ENDPOINT,
            data=json.dumps(body).encode("utf-8"),
            headers={"Content-Type": "application/json; charset=utf-8"},
        )
        with urlopen(request, timeout=30) as response:
            if response.status not in (200, 202):
                raise RuntimeError(f"Unexpected IndexNow HTTP status {response.status}")
            print(f"IndexNow received {len(urls)} changed URL(s), HTTP {response.status}.")

    if not changed:
        print("No sitemap changes to submit.")
    if previous == current:
        return False
    checkpoint.parent.mkdir(parents=True, exist_ok=True)
    checkpoint.write_text(json.dumps(current, sort_keys=True), encoding="utf-8")
    return True


if __name__ == "__main__":
    updated = sync(Path(sys.argv[1]), os.environ.get("INDEXNOW_PATHS", "").split())
    if updated and "GITHUB_OUTPUT" in os.environ:
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
            print("updated=true", file=output)
