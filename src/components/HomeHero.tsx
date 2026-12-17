"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { CleanerInterface } from "./CleanerInterface";
import { useAppAuth } from "../hooks/useAppAuth";
import { PRICING, TIER_LIMITS } from "../config/pricing";

export function HomeHero() {
  const { isPro, isSignedIn } = useAppAuth();
  const activeDailyLimit = isSignedIn
    ? TIER_LIMITS.user_free.dailyCleanLimit
    : TIER_LIMITS.guest_free.dailyCleanLimit;

  return (
    <section className="relative w-full hero-gradient">
      <div className="max-w-[1440px] mx-auto w-full px-3 sm:px-5 lg:px-6 pt-5 lg:pt-7 pb-12 lg:pb-16">
        {/* Title header — compact, keeps tool first */}
        <div className="text-center mb-4 lg:mb-5">
          <h1 className="font-sans text-[22px] lg:text-[28px] font-semibold tracking-tight text-ink mb-2">
            Free Online Image Metadata Remover
          </h1>
          <p className="font-sans text-[13.5px] text-n500 max-w-2xl mx-auto leading-relaxed">
            Remove EXIF, GPS, XMP and C2PA data from JPEG, PNG, WebP, AVIF and HEIC files — entirely in your browser.{" "}
            {TIER_LIMITS.guest_free.dailyCleanLimit} free cleans/day as a guest ({TIER_LIMITS.user_free.dailyCleanLimit}/day signed in).{" "}
            <Link href="/c2pa-scanner" className="text-accent hover:underline">
              Check if an image has C2PA
            </Link>{" "}
            or{" "}
            <Link href="/docs/platforms-cheatsheet" className="text-accent hover:underline">
              see what social platforms read
            </Link>.
          </p>
        </div>

        {!isPro && (
          <div className="flex flex-col items-center gap-2.5 mb-4 lg:mb-5">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-[12.5px] text-ink">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="font-medium">100% in your browser</span>
              </span>
              <span className="hidden sm:inline text-n300">·</span>
              <span className="text-[12.5px] text-n500">No uploads, ever</span>
              <span className="hidden sm:inline text-n300">·</span>
              <span className="text-[12.5px] text-n500">No account to start</span>
              <span className="hidden sm:inline text-n300">·</span>
              <span className="text-[12.5px] text-n500">
                Free up to {activeDailyLimit} images / day
              </span>
            </div>

            <Link
              href="/pricing"
              className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-accent/30 bg-accent-soft/80 px-3.5 py-1.5 text-[12px] font-sans text-ink hover:border-accent/60 transition-colors"
            >
              <span className="inline-flex items-center gap-1 font-semibold text-accent">
                <Sparkles size={12} strokeWidth={2.4} />
                {PRICING.discountLabel} price drop
              </span>
              <span className="text-n600">
                Lifetime Pro now{" "}
                <strong className="font-semibold text-ink">{PRICING.displayPrice}</strong>{" "}
                <span className="line-through text-n400">{PRICING.originalDisplayPrice}</span>{" "}
                one-time
              </span>
              <span className="inline-flex items-center gap-0.5 font-medium text-accent">
                Claim offer
                <ArrowRight size={11} strokeWidth={2.4} />
              </span>
            </Link>
          </div>
        )}
        {isPro && (
          <div className="flex justify-center mb-4 lg:mb-5">
            <span className="inline-flex items-center gap-1.5 text-[12.5px] text-ink">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="font-medium">
                Pro · Unlimited cleans, batch up to {TIER_LIMITS.pro.maxBatchSize}
              </span>
            </span>
          </div>
        )}

        <div className="surface-card overflow-hidden">
          <CleanerInterface />
        </div>

        <p className="mt-5 text-center font-sans text-[13.5px] text-n500 max-w-3xl mx-auto leading-relaxed">
          Strips EXIF, GPS, IPTC, XMP, and C2PA Content Credentials by redrawing
          your photos pixel-by-pixel. Nothing leaves your device.
        </p>
      </div>
    </section>
  );
}
