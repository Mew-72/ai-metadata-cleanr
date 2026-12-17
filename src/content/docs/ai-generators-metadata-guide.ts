export const aiGeneratorsMetadataGuide = `## Why every AI tool leaves different fingerprints

If you generate images across ChatGPT, Midjourney, Flux, Adobe Firefly, or Google Gemini, each tool embeds a different mix of headers, signed manifests, and text chunks. Knowing what is inside your PNG or JPEG explains why a basic "Save As" or Finder metadata toggle often fails to clear everything.

## Breakdown by generator (2026)

### 1. OpenAI (ChatGPT / GPT Image / DALL·E)
- **What it embeds:** Signed **C2PA Content Credentials** inside a JUMBF chunk, IPTC \`DigitalSourceType\` (\`trainedAlgorithmicMedia\`), and OpenAI certificate chains.
- **Filename risk:** Default exports often include \`ChatGPT Image...\` or \`DALL·E ...\` patterns.
- **How ScrubAI handles it:** Pixel redraw rebuilds a clean PNG/JPEG/WebP without the JUMBF box or IPTC tags, and generates a neutral filename.

### 2. Adobe Firefly & Photoshop Generative Fill
- **What it embeds:** Full **C2PA** manifests documenting every generative fill step, \`CreatorTool: Adobe Firefly\`, and XMP edit history (\`xmpMM:History\`).
- **Gotcha:** Even a 5% generative fill edit on a real camera photo can attach a C2PA \`trainedAlgorithmicMedia\` assertion, causing social networks to label the whole photo as AI.

### 3. ComfyUI, Automatic1111 & Flux Workflows
- **What it embeds:** Raw **PNG \`tEXt\` / \`iTXt\` chunks** containing your entire workflow JSON, model checkpoints, LoRA names, seeds, and full prompt text.
- **Gotcha:** Standard EXIF viewers often miss PNG text chunks—meaning anyone who downloads your PNG can drag it into ComfyUI and extract your exact prompt and node graph.
- **How ScrubAI handles it:** Drawing the decoded image onto an HTML5 canvas drops all PNG ancillary chunks (\`tEXt\`, \`zTXt\`, \`iTXt\`), leaving only pixel data.

### 4. Midjourney
- **What it embeds:** IPTC \`DigitalSourceType\` markers, \`Description\` / prompt remnants, and descriptive filenames containing job UUIDs.
- **How ScrubAI handles it:** Strips all IPTC/XMP packets and outputs a fresh, randomized filename.

### 5. Google Gemini / Imagen (C2PA vs. SynthID)
- **What it embeds:** File-level **C2PA** credentials *plus* **SynthID**—an imperceptible statistical watermark baked directly into the pixel frequencies.
- **Important distinction:** Pixel redraw removes **100% of file-level metadata** (C2PA, EXIF, XMP, IPTC, PNG chunks), which is what most social feeds parse instantly during upload. However, no metadata cleaner removes pixel-domain watermarks like SynthID without visibly altering the image.

## How to verify your file before publishing

1. Inspect your original export in the [C2PA scanner](/c2pa-scanner) to see if a signed manifest is present.
2. Drop single images—or up to 50 files at once on Pro—into the [ScrubAI metadata cleaner](/).
3. Re-check the cleaned download in the inspector or C2PA scanner to confirm zero EXIF, XMP, IPTC, or JUMBF chunks remain.
`;
