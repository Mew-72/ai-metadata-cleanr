import type { Metadata } from "next";
import Link from "next/link";
import { Lock, Layers, Fingerprint, Zap, Eye, ShieldCheck, ArrowRight } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { HomeHero } from "../components/HomeHero";
import { HomeFaq } from "../components/HomeFaq";
import { HomeCta } from "../components/HomeCta";
import { PromoPopup } from "../components/PromoPopup";
import { TIER_LIMITS } from "../config/pricing";

export const metadata: Metadata = {
  title: "Free Image Metadata Remover - EXIF, GPS & C2PA",
  description:
    "Remove EXIF, GPS, XMP and C2PA metadata from images in your browser. No image uploads or account required to start.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Free Image Metadata Remover - EXIF, GPS & C2PA | ScrubAI",
    description:
      "Remove EXIF, GPS, XMP and C2PA metadata from images in your browser. No image uploads or account required to start.",
  },
};

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "ScrubAI Image Metadata Remover",
  url: "https://www.scrubai.app/",
  description:
    `Remove EXIF, GPS, XMP and C2PA metadata from JPEG, PNG, WebP, AVIF and HEIC images entirely in your browser. ${TIER_LIMITS.guest_free.dailyCleanLimit} free cleans per day, no account required.`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-bg text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <Header />

      <HomeHero />

      {/* ═════ HOW IT WORKS ════════════════════════════════════════ */}
      <section
        id="how-it-works"
        className="w-full bg-surface border-y border-muted-border"
      >
        <div className="max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="text-center max-w-xl mx-auto mb-10">
            <div className="font-sans text-[12px] uppercase tracking-wider text-accent mb-2 font-medium">
              How it works
            </div>
            <h2 className="font-sans text-[26px] lg:text-[34px] font-semibold tracking-tight text-ink">
              Three steps. No servers involved.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
            {[
              {
                step: "01",
                title: "Drop your image",
                body: `JPEG, PNG, WebP, AVIF, or HEIC from your phone. Up to ${TIER_LIMITS.guest_free.maxUploadMB} MB free, ${TIER_LIMITS.pro.maxUploadMB} MB on Pro.`,
                linkHref: "/docs/marketplace-and-social-gps-privacy",
                linkLabel: "See what phone photos leak",
              },
              {
                step: "02",
                title: "We redraw the pixels",
                body: "An invisible HTML5 canvas renders raw RGB data. EXIF, GPS, XMP, JUMBF, C2PA - all of it lives in the file structure, not the pixels.",
                linkHref: "/docs/pixel-redraw-technique",
                linkLabel: "Read how pixel redraw works",
              },
              {
                step: "03",
                title: "Download the clean file",
                body: "A fresh export with all embedded metadata removed. JPEG output uses 95% quality canvas re-encoding, which may alter pixel values slightly — that is exactly what destroys every signed metadata block.",
                linkHref: "/c2pa-scanner",
                linkLabel: "Check your export for C2PA",
              },
            ].map((s) => (
              <Link
                key={s.step}
                href={s.linkHref}
                className="group card-soft taste-card p-6 flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div className="font-mono text-[12px] text-accent font-medium mb-3">
                  {s.step}
                </div>
                <h3 className="font-sans text-[16px] font-semibold tracking-tight text-ink mb-2">
                  {s.title}
                </h3>
                <p className="font-sans text-[13.5px] leading-relaxed text-n500 mb-5">
                  {s.body}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 font-sans text-[12.5px] font-medium text-accent">
                  <span className="taste-link">{s.linkLabel}</span>
                  <ArrowRight size={12} strokeWidth={2.2} className="taste-arrow" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-[13px] font-sans text-n500">
            <Link
              href="/docs/local-first-processing"
              className="taste-link hover:text-ink"
            >
              Read how local processing works
            </Link>
            <span className="hidden sm:inline text-n300">·</span>
            <Link
              href="/about"
              className="taste-link hover:text-ink"
            >
              See why we built ScrubAI
            </Link>
            <span className="hidden sm:inline text-n300">·</span>
            <a
              href="https://github.com/Mew-72/"
              target="_blank"
              rel="noopener noreferrer"
              className="taste-link hover:text-ink"
            >
              Follow on GitHub
            </a>
            <span className="hidden sm:inline text-n300">·</span>
            <a
              href="https://www.linkedin.com/in/mayank-kumar77/"
              target="_blank"
              rel="noopener noreferrer"
              className="taste-link hover:text-ink"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* ═════ FEATURES ════════════════════════════════════════════ */}
      <section id="features" className="w-full bg-bg">
        <div className="max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-xl mb-10 lg:mb-14">
            <div className="font-sans text-[12px] uppercase tracking-wider text-accent mb-2 font-medium">
              Features
            </div>
            <h2 className="font-sans text-[26px] lg:text-[36px] font-semibold tracking-tight text-ink mb-3">
              Everything you can strip from a photo.
            </h2>
            <p className="font-sans text-[14.5px] lg:text-[15.5px] text-n500 leading-relaxed">
              Modern image files carry far more than the picture itself. ScrubAI
              removes the parts you didn&apos;t put there yourself.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {[
              {
                icon: Lock,
                title: "100% client-side",
                body: "Image bytes never go over the network. The canvas pipeline runs entirely inside your browser sandbox.",
                linkHref: "/security",
                linkLabel: "Verify zero-upload security",
              },
              {
                icon: Layers,
                title: "Pixel redraw, not tag deletion",
                body: "Most tools strip EXIF headers and stop. ScrubAI rebuilds the file from raw pixels, so JUMBF blocks and signed C2PA chains are gone too.",
                linkHref: "/docs/c2pa-explained",
                linkLabel: "See what C2PA proves",
              },
              {
                icon: Fingerprint,
                title: "C2PA & 'Made with AI' tags",
                body: "Cryptographically signed Content Credentials embedded by Adobe, OpenAI, and Midjourney are removed at the source.",
                linkHref: "/docs/reach-penalties",
                linkLabel: "See why platforms penalize AI",
              },
              {
                icon: Zap,
                title: `Batch up to ${TIER_LIMITS.pro.maxBatchSize} images`,
                body: "Pro users drag in queues, run them through the cleaner in one pass, and download a single ZIP. Built for workflows.",
                linkHref: "/pricing",
                linkLabel: "Compare Free and Pro",
              },
              {
                icon: Eye,
                title: "Live metadata inspector",
                body: "See exactly what's in your file before stripping it. EXIF, IPTC, XMP, and C2PA structures surfaced in plain language.",
                linkHref: "/docs/ai-generators-metadata-guide",
                linkLabel: "See what AI tools embed",
              },
              {
                icon: ShieldCheck,
                title: "Zero telemetry on content",
                body: "We track UI events to improve the product. We never log image bytes, filenames, or extracted metadata. Period.",
                linkHref: "/privacy",
                linkLabel: "Read our privacy policy",
              },
            ].map((f) => (
              <Link
                key={f.title}
                href={f.linkHref}
                className="group card-soft taste-card p-6 flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="w-10 h-10 rounded-lg bg-accent-soft text-accent flex items-center justify-center mb-3.5">
                  <f.icon size={17} strokeWidth={2} />
                </span>
                <h3 className="font-sans text-[15.5px] font-semibold tracking-tight text-ink mb-1.5">
                  {f.title}
                </h3>
                <p className="font-sans text-[13.5px] leading-relaxed text-n500 mb-5">
                  {f.body}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 font-sans text-[12.5px] font-medium text-accent">
                  <span className="taste-link">{f.linkLabel}</span>
                  <ArrowRight size={12} strokeWidth={2.2} className="taste-arrow" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeFaq />

      <HomeCta />

      <PromoPopup />

      <Footer />
    </div>
  );
}
