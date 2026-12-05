# ScrubAI 🛡️✨

> **Reclaim your reach, bypass algorithmic suppression, and sanitize your digital assets with high-fidelity, browser-only metadata purification.**

[ScrubAI](https://www.scrubai.app/) is an editorial-grade, premium, high-performance local-first utility designed to neutralize algorithmic reach suppression on modern visual platforms.

When digital creators upload files to platforms like Instagram, Pinterest, or Facebook, the platforms scan these files for hidden EXIF, XMP, IPTC headers, software-identifying tags (e.g., Midjourney, DALL-E signatures), and cryptographically signed Content Credentials (C2PA/JUMBF). ScrubAI neutralizes this tracking profile entirely in your browser's sandboxed environment, without your assets ever leaving your device.

---

## ⚡ Key Architectural Features

- 🎨 **Total Canvas Purification:** Draws raw image pixels onto a sandboxed, offline HTML5 canvas and re-compiles the image from scratch. All camera metrics, history tags, and cryptographically signed C2PA credentials are physically annihilated.
- 🔒 **100% Local-First Sandbox:** GDPR compliant by design. Your data never touches our servers. Exif header parsing and JSZip batch packaging are processed entirely in browser sandboxed memory.
- 🏷️ **Identifier Randomization:** Cleans platform-identifiable default labels, stripping filenames and structural footprint headers to bypass automatic algorithmic suppressions.
- ⚡ **Batch Queuing (Pro):** Instantly process queues of up to 50 assets at a time, performing pixel-perfect parallel purification in milliseconds, and exporting clean assets in structured `.zip` format.
- 💳 **Frictionless Clerk Billing:** Modern billing flows integrated directly into the dashboard interface with live checkouts via Stripe.

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.x or later)
- npm, yarn, pnpm, or bun

### Local Development

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/Mew-72/ai-metadata-cleanr.git
   cd aimetadatacleaner
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory (never commit this to version control!) with your Clerk or billing variables.

4. **Start the Development Server:**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to run the application locally.

### IndexNow on Vercel

1. Download the key file from [Bing’s IndexNow setup page](https://www.bing.com/indexnow/getstarted).
2. In Vercel **Settings → Environment Variables**, set `INDEXNOW_KEY` for **Production** to the key inside the file, then redeploy. Copy only the 8 to 128 letters, digits, or hyphens.
3. Open `https://www.scrubai.app/<key>.txt`, replacing `<key>.txt` with the downloaded filename. The app serves the file directly at the website root, with HTTP 200 and the key as its entire UTF-8 body. The submission workflow verifies that exact URL before sending it to IndexNow.

The **Notify IndexNow** GitHub Actions workflow reads the live sitemap after successful production deployments and promotions. It also checks daily to catch missed events or retry a failed submission. Its first enabled run records the current sitemap. Subsequent runs submit added pages, pages whose `lastmod` changed, and removed URLs. The workflow keeps the last successful snapshot in the Actions cache. If that cache is cleared, the next run establishes a new baseline.

When publishing a content edit, update its date in `LAST_MODIFIED` in `src/app/sitemap.ts`. To submit specific live pages immediately, including a second edit on the same date, open **Actions → Notify IndexNow → Run workflow** on `main` and enter space-separated paths such as `/ /c2pa-scanner /refund`. The run log reports HTTP 200 for receipt or 202 for pending key validation. Check subsequent activity in [Bing Webmaster Tools](https://www.bing.com/webmasters/).

---

## 📂 Project Structure

```
aimetadatacleaner/
├── src/
│   ├── app/                 # Next.js 15+ App Router layouts and routes
│   │   ├── docs/            # Privacy docs and technical briefing guides
│   │   └── dashboard/       # Subscriber portal and billing control flow
│   ├── components/          # Reusable React core interfaces (Cleaner, Header, Footer)
│   ├── hooks/               # Custom hooks for canvas processing and authentication
│   └── content/             # Documentation markdown sources
├── public/                  # Static assets and site icons
├── package.json             # Core dependency manifest
└── AGENTS.md                # ScrubAI Multi-Agent Developer Matrix
```

---

## 🔒 Security & Privacy Briefing

Unlike standard EXIF stripping software that merely updates or clears tag headers, **ScrubAI uses pixel redrawing**. By writing pure RGB pixel buffers to a fresh canvas element and downloading a freshly initiated image, we break the cryptographic hash chain of signed signatures (like C2PA). This is mathematically equivalent to taking a digital photograph of a printed photograph—destroying the provenance trail while keeping every line and tone visually perfect.

For a deeper dive into reaches, math, and suppression bypass techniques, explore our **[Technical Briefing Docs Hub](https://www.scrubai.app/docs)**.

---

*Crafted for premium editorial workflows and digital privacy.*
