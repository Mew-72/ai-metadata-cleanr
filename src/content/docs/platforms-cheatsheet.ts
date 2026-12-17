export const platformsCheatsheet = `## Quick reference (Updated December 2026)

This is the field-tested matrix for which metadata signals each major visual platform and marketplace reads as of late 2026. Suppression and labeling patterns are based on public platform disclosures, creator reach tests, and C2PA inspection.

| Platform | Reads EXIF \`Software\` | Reads XMP \`CreatorTool\` | Reads C2PA / JUMBF | Reads filename | Visible "Made with AI" / AI Info tag |
|---|---|---|---|---|---|
| Instagram | yes | yes | yes | yes | yes |
| Threads | yes | yes | yes | yes | yes |
| Facebook & Marketplace | yes | yes | yes | yes | yes |
| Pinterest | yes | yes | yes | **strict** | partial |
| TikTok | yes | partial | yes | yes | yes |
| LinkedIn | partial | partial | yes | partial | yes |
| X (Twitter) | partial | no | partial | partial | partial |
| YouTube (thumbnails) | partial | partial | yes | partial | yes |
| Reddit | partial | partial | partial | no | community/mod rules |

## Notes per platform

### Instagram & Threads
Both share Meta's ingestion pipeline. Meta aggressively parses **C2PA / JUMBF** manifests alongside IPTC \`DigitalSourceType\` tags (\`trainedAlgorithmicMedia\`). Even if you strip basic EXIF headers, an intact JUMBF box or IPTC AI tag triggers the **"AI Info"** label and can throttle Explore/Reels/For You distribution.

### Pinterest
Still the strictest network for AI fingerprints. Pinterest inspects C2PA manifests during pin ingestion *and* flags filenames matching generator templates (\`ComfyUI_*\`, \`midjourney_*\`, \`DALL·E*\`). Always pair a pixel redraw with a randomized filename before pinning.

### X (Twitter)
X re-encodes uploaded JPEGs and PNGs, which strips most casual EXIF tags after upload—but its ingestion worker inspects headers, software tags, and C2PA blocks *at upload time*, and X increasingly surfaces provenance/context labels on flagged media. Scrubbing before upload keeps ingestion clean.

### TikTok
Reads EXIF, XMP, and C2PA manifests on photo carousels and still image posts. Clean pixel-redrawn exports do not carry those file-level generative markers.

### LinkedIn & YouTube Thumbnails
Both platforms support C2PA Content Credentials verification. Thumbnails and creator images exported straight from Firefly or ChatGPT carry signed JUMBF manifests unless redrawn.

### Online Marketplaces (Facebook Marketplace, eBay, Depop, Craigslist)
Most marketplaces strip public EXIF before displaying listings, **but** your original upload is still parsed at ingestion (revealing device model, software, and sometimes exact GPS coordinates to platform moderation or unstripped download paths). Always clean photos straight off your phone before listing items from home.

## What to clean for each

If you only want the fastest checklist:

- **Pinterest:** use ScrubAI's pixel redraw **and** randomized filename output.
- **Instagram, Threads, Facebook:** pixel redraw strips both JUMBF/C2PA and IPTC \`DigitalSourceType\`.
- **X & TikTok carousels:** default ScrubAI clean removes EXIF \`Software\`, XMP \`CreatorTool\`, and C2PA blocks in one pass.
- **Selling items from home:** run photos through ScrubAI first to wipe GPS latitude/longitude and camera serial metadata before uploading.

Want to check whether an image currently carries Content Credentials? Run it through the [C2PA scanner](/c2pa-scanner) before posting.
`;
