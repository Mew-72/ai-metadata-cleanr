"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import posthog from "posthog-js";
import { X, Sparkles, Check, ArrowRight } from "lucide-react";
import { useAppAuth } from "../hooks/useAppAuth";
import { PRICING, TIER_LIMITS } from "../config/pricing";

const DISMISS_STORAGE_KEY = "scrubai-promo-dismissed-at";
const COOLDOWN_MS = 24 * 60 * 60 * 1000;
const AUTO_SHOW_DELAY_MS = 14000;

/**
 * Timed & post-clean promotional popup offering Lifetime Pro at the discounted price.
 * Respects a 24-hour dismissal cooldown and never renders for existing Pro users.
 */
export function PromoPopup() {
  const { isPro, isLoaded } = useAppAuth();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isLoaded || isPro || typeof window === "undefined") return;

    const dismissedRaw = window.localStorage.getItem(DISMISS_STORAGE_KEY);
    if (dismissedRaw) {
      const dismissedAt = Number(dismissedRaw);
      if (Number.isFinite(dismissedAt) && Date.now() - dismissedAt < COOLDOWN_MS) {
        return;
      }
    }

    let shown = false;
    const openPopup = (trigger: "timer" | "after_scrub") => {
      if (shown) return;
      shown = true;
      setIsOpen(true);
      posthog.capture("promo_popup_shown", {
        trigger,
        price: PRICING.amount,
      });
    };

    const timer = window.setTimeout(() => openPopup("timer"), AUTO_SHOW_DELAY_MS);
    const onScrubbed = () => {
      window.setTimeout(() => openPopup("after_scrub"), 1200);
    };

    window.addEventListener("scrubai:image-scrubbed", onScrubbed);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scrubai:image-scrubbed", onScrubbed);
    };
  }, [isLoaded, isPro]);

  const dismiss = (reason: "close_button" | "backdrop" | "later") => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(DISMISS_STORAGE_KEY, String(Date.now()));
    }
    posthog.capture("promo_popup_dismissed", { reason });
    setIsOpen(false);
  };

  if (!isOpen || isPro) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-popup-title"
    >
      <div
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={() => dismiss("backdrop")}
      />

      <div className="relative surface-card w-full max-w-[440px] p-7 lg:p-8 z-10 animate-scaleUp">
        <button
          onClick={() => dismiss("close_button")}
          className="absolute top-4 right-4 w-8 h-8 rounded-md text-n400 hover:text-ink hover:bg-n100 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close offer"
        >
          <X size={15} strokeWidth={2.2} />
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft text-accent px-3 py-1 font-sans text-[12px] font-medium mb-3">
          <Sparkles size={12} strokeWidth={2.4} />
          Limited-time discount · {PRICING.discountLabel}
        </span>

        <h3
          id="promo-popup-title"
          className="font-sans text-[22px] font-semibold tracking-tight text-ink mb-1.5"
        >
          Unlock Lifetime Pro for {PRICING.displayPrice}
        </h3>
        <p className="font-sans text-[13.5px] text-n500 leading-relaxed mb-5">
          Skip the {TIER_LIMITS.guest_free.dailyCleanLimit}-image daily limit and
          clean up to {TIER_LIMITS.pro.maxBatchSize} photos in one pass. Pay once —
          no monthly subscription ever.
        </p>

        <div className="rounded-xl border border-accent/30 bg-accent-soft/40 p-5 mb-5">
          <div className="flex items-baseline gap-2.5 mb-3">
            <span className="font-sans text-[34px] font-semibold tracking-tight text-ink">
              {PRICING.displayPrice}
            </span>
            <span className="font-sans text-[17px] text-n400 line-through">
              {PRICING.originalDisplayPrice}
            </span>
            <span className="font-sans text-[13px] text-n500">one-time</span>
          </div>

          <ul className="flex flex-col gap-2">
            {[
              `Batch clean up to ${TIER_LIMITS.pro.maxBatchSize} images at once`,
              "Unlimited daily scrubs & C2PA scans",
              `One-click ZIP downloads + ${TIER_LIMITS.pro.maxUploadMB} MB files`,
              "All future privacy tools included",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 font-sans text-[13px] text-n700"
              >
                <Check
                  size={13}
                  className="text-accent mt-0.5 shrink-0"
                  strokeWidth={2.5}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2.5">
          <Link
            href="/pricing"
            onClick={() => {
              posthog.capture("promo_popup_clicked", { price: PRICING.amount });
              setIsOpen(false);
            }}
            className="btn-accent w-full"
          >
            Claim {PRICING.displayPrice} Lifetime Deal
            <ArrowRight size={14} strokeWidth={2.2} />
          </Link>
          <button
            onClick={() => dismiss("later")}
            className="btn-secondary w-full"
          >
            Continue with free tier
          </button>
        </div>

        <p className="font-sans text-[11.5px] text-n500 text-center mt-4">
          Instant PayPal checkout · Zero recurring fees
        </p>
      </div>
    </div>
  );
}
