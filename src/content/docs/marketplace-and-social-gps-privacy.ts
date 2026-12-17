export const marketplaceAndSocialGpsPrivacy = `## The hidden data inside everyday phone photos

Every photo taken on an iPhone or Android phone defaults to storing far more than pixels. Before you post a picture on Facebook Marketplace, eBay, Craigslist, Depop, or a forum, your file can carry:

- **Exact GPS coordinates** (\`GPSLatitude\`, \`GPSLongitude\`, \`GPSAltitude\`) pinpointing your home, driveway, or workplace within a few meters.
- **Device identity** (\`Make\`, \`Model\`, \`LensModel\`, and sometimes internal firmware/serial identifiers).
- **Capture timestamp & timezone offset** (\`DateTimeOriginal\`, \`OffsetTime\`), showing when you were physically at that location.
- **HEIC container extras** on iOS, including embedded thumbnails and depth/burst metadata.

## Why "taking a screenshot" or trusting apps isn't enough

1. **Email, AirDrop, and Cloud links preserve EXIF:** Sending full-resolution files over AirDrop, Google Drive, iCloud links, or Discord/Slack/Telegram (when sent as "File") keeps your GPS tags intact.
2. **Screenshots still leak platform & resolution fingerprints:** While screenshots strip camera GPS, they create oversized PNGs with OS-specific color profiles and screen-resolution dimensions, and they degrade photo sharpness for product listings.
3. **Desktop "Remove Properties" tools miss XMP and HEIC:** Built-in OS dialogs frequently leave XMP sidecars, thumbnail previews, or JUMBF chunks behind, and rarely convert HEIC cleanly for web marketplaces.

## Best workflow for sellers, freelancers, and everyday sharing

1. **Drop your photos into [ScrubAI](/):** It accepts JPEG, PNG, WebP, AVIF, and iPhone **HEIC** files directly in your browser.
2. **Inspect before cleaning:** ScrubAI highlights high-risk tags like GPS coordinates and camera identifiers immediately—nothing is uploaded to any server (read [how local-first processing protects your files](/docs/local-first-processing)).
3. **Clean a full listing in one pass:** If you're posting 6–15 angles of an item on eBay, Depop, or Facebook Marketplace, Pro batch mode scrubs all of them together and exports one clean ZIP with neutral filenames.

## Quick privacy checklist before listing items from home

- Strip GPS and EXIF data from every photo before uploading.
- Use neutral filenames instead of \`IMG_4821.HEIC\` or \`PXL_20261217_...\`.
- Check backgrounds for shipping labels, license plates, or Wi-Fi stickers—metadata cleaners remove file tags, not visible text in the frame.
`;
