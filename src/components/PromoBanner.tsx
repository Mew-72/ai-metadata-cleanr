"use client";

import React, { useState } from "react";
import Link from "next/link";
import posthog from "posthog-js";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { useAppAuth } from "../hooks/useAppAuth";
import { PRICING, TIER_LIMITS } from "../config/pricing";

const BANNER_DISMISSED_KEY = "scrubai-promo-banner-dismissed";

/**
 * Sitewide announcement banner highlighting the limited-time price drop.
 * Hidden for Pro users and dismissible for the current browser session.
 */
export function PromoBanner() {
  const { isPro } = useAppAuth();
  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(BANNER_DISMISSED_KEY) === "1";
    } catch {
      return false;
    }
  });

  if (isPro || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(BANNER_DISMISSED_KEY, "1");
    } catch {
      /* ignore storage errors */
    }
    posthog.capture("promo_banner_dismissed", { price: PRICING.amount });
  };

  return (
    <div
      translate="no"
      className="notranslate relative w-full bg-ink text-bg border-b border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-9 sm:px-10 py-2 flex items-center justify-center gap-2.5 text-center">
        <Link
          href="/pricing"
          onClick={() =>
            posthog.capture("promo_banner_clicked", { price: PRICING.amount })
          }
          className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-sans text-[12px] sm:text-[12.5px] leading-snug group"
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-white">
            <Sparkles size={10} strokeWidth={2.5} />
            {PRICING.discountLabel} price drop
          </span>
          <span className="text-bg/90">
            Lifetime Pro dropped from{" "}
            <span className="line-through text-bg/55">
              {PRICING.originalDisplayPrice}
            </span>{" "}
            to <strong className="font-semibold text-white">{PRICING.displayPrice}</strong>{" "}
            one-time — {TIER_LIMITS.pro.maxBatchSize}-image batches &amp; unlimited cleans
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-accent group-hover:underline">
            Get deal
            <ArrowRight size={12} strokeWidth={2.4} />
          </span>
        </Link>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss price drop banner"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md text-bg/60 hover:text-bg hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X size={13} strokeWidth={2.2} />
        </button>
      </div>
    </div>
  );
}
