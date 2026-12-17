/**
 * ScrubAI Privacy Docs registry.
 *
 * Single source of truth for the `/docs` section. Each entry is a Markdown
 * string in its own module so future authors can edit one doc without
 * touching the others.
 */

import { reachPenalties } from "./reach-penalties";
import { pixelRedrawTechnique } from "./pixel-redraw-technique";
import { platformsCheatsheet } from "./platforms-cheatsheet";
import { c2paExplained } from "./c2pa-explained";
import { localFirstProcessing } from "./local-first-processing";
import { aiGeneratorsMetadataGuide } from "./ai-generators-metadata-guide";
import { marketplaceAndSocialGpsPrivacy } from "./marketplace-and-social-gps-privacy";

export type DocCategory = "Strategy" | "Technical" | "Reference";

export interface DocEntry {
    slug: string;
    title: string;
    /** One-line teaser shown on the index and in search results. */
    summary: string;
    /** Coarse grouping shown in the sidebar. */
    category: DocCategory;
    /** Approximate read time (minutes). */
    readMinutes: number;
    /** Inline tags that power client-side search. */
    tags: string[];
    /** Raw Markdown body. */
    body: string;
}

export const DOCS: DocEntry[] = [
    {
        slug: "reach-penalties",
        title: "Why Instagram & Pinterest Penalize AI Metadata",
        summary:
            "How algorithmic suppression actually works on visual platforms, and why metadata - not the pixels - usually triggers it.",
        category: "Strategy",
        readMinutes: 9,
        tags: [
            "instagram",
            "pinterest",
            "shadowban",
            "reach",
            "algorithm",
            "suppression",
            "made with ai",
            "c2pa",
            "exif",
        ],
        body: reachPenalties,
    },
    {
        slug: "pixel-redraw-technique",
        title: "Pixel Redraw Technique: Complete Metadata Removal",
        summary:
            "A technical walkthrough of why re-encoding pixels destroys C2PA / JUMBF manifests in ways tag-removers physically cannot.",
        category: "Technical",
        readMinutes: 12,
        tags: [
            "canvas",
            "c2pa",
            "jumbf",
            "exif",
            "xmp",
            "iptc",
            "pixel",
            "redraw",
            "cryptography",
            "credentials",
        ],
        body: pixelRedrawTechnique,
    },
    {
        slug: "platforms-cheatsheet",
        title: "Platforms Cheatsheet: What Each Network Looks At",
        summary:
            "Quick reference: which metadata blocks each major social platform reads, and the suppression patterns associated with them.",
        category: "Reference",
        readMinutes: 5,
        tags: [
            "instagram",
            "pinterest",
            "tiktok",
            "x",
            "linkedin",
            "facebook",
            "reference",
            "cheatsheet",
        ],
        body: platformsCheatsheet,
    },
    {
        slug: "c2pa-explained",
        title: "What is C2PA? Content Credentials, Trust and Limitations",
        summary:
            "A valid C2PA signature authenticates signed claims under a trust model. It doesn't prove a photo is real, and missing credentials prove nothing about origin.",
        category: "Technical",
        readMinutes: 8,
        tags: [
            "c2pa",
            "content credentials",
            "jumbf",
            "provenance",
            "cryptography",
            "trust",
            "ai metadata",
            "signature",
            "validation",
        ],
        body: c2paExplained,
    },
    {
        slug: "local-first-processing",
        title: "How Browser-Local Image Processing Protects Privacy",
        summary:
            "ScrubAI processes images entirely in your browser. No uploads, no server logs. What stays on your device, what we track, and how to verify it yourself.",
        category: "Technical",
        readMinutes: 10,
        tags: [
            "privacy",
            "local processing",
            "browser",
            "canvas",
            "security",
            "analytics",
            "data collection",
            "client-side",
        ],
        body: localFirstProcessing,
    },
    {
        slug: "ai-generators-metadata-guide",
        title: "What AI Image Generators Embed in 2026 (C2PA, XMP & PNG Chunks)",
        summary:
            "A tool-by-tool breakdown of the headers, JUMBF manifests, and workflow chunks embedded by ChatGPT, Firefly, Midjourney, ComfyUI, and Gemini.",
        category: "Reference",
        readMinutes: 7,
        tags: [
            "chatgpt",
            "openai",
            "midjourney",
            "firefly",
            "comfyui",
            "flux",
            "gemini",
            "synthid",
            "c2pa",
            "png chunks",
        ],
        body: aiGeneratorsMetadataGuide,
    },
    {
        slug: "marketplace-and-social-gps-privacy",
        title: "How to Strip GPS & Device Data Before Posting or Selling Online",
        summary:
            "Why iPhone HEIC and Android photos expose home GPS coordinates and device identifiers on marketplaces and forums—and how to wipe them in one pass.",
        category: "Strategy",
        readMinutes: 6,
        tags: [
            "gps",
            "location",
            "privacy",
            "heic",
            "iphone",
            "facebook marketplace",
            "ebay",
            "depop",
            "exif",
        ],
        body: marketplaceAndSocialGpsPrivacy,
    },
];

export const DOC_CATEGORIES: DocCategory[] = [
    "Strategy",
    "Technical",
    "Reference",
];

export function getDoc(slug: string): DocEntry | undefined {
    return DOCS.find((d) => d.slug === slug);
}
