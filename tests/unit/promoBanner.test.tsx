import React from "react";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

vi.mock("@clerk/nextjs", async () =>
  (await import("../support/appMocks")).clerkMock(),
);
vi.mock("posthog-js", async () =>
  (await import("../support/appMocks")).posthogMock(),
);

import { appState, resetAppState } from "../support/appMocks";
import { PromoBanner } from "../../src/components/PromoBanner";
import { PRICING, TIER_LIMITS } from "../../src/config/pricing";

describe("PromoBanner", () => {
  beforeEach(() => {
    resetAppState();
    window.sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it("shows the price drop for non-Pro visitors and dismisses for the session", () => {
    appState.signedIn = false;
    appState.pro = false;
    render(<PromoBanner />);

    const link = screen.getByRole("link");
    expect(link.getAttribute("href")).toBe("/pricing");
    expect(link.textContent).toContain(PRICING.displayPrice);
    expect(link.textContent).toContain(PRICING.originalDisplayPrice);
    expect(link.textContent).toContain(String(TIER_LIMITS.pro.maxBatchSize));

    fireEvent.click(screen.getByLabelText("Dismiss price drop banner"));
    expect(screen.queryByRole("link")).toBeNull();
    expect(window.sessionStorage.getItem("scrubai-promo-banner-dismissed")).toBe("1");
  });

  it("does not render for Pro users", () => {
    appState.signedIn = true;
    appState.pro = true;
    render(<PromoBanner />);

    expect(screen.queryByRole("link")).toBeNull();
  });
});
