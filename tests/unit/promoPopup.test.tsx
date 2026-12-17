import React from "react";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";

vi.mock("@clerk/nextjs", async () =>
  (await import("../support/appMocks")).clerkMock(),
);
vi.mock("posthog-js", async () =>
  (await import("../support/appMocks")).posthogMock(),
);

import { appState, resetAppState } from "../support/appMocks";
import { PromoPopup } from "../../src/components/PromoPopup";

describe("PromoPopup", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    resetAppState();
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("opens after an image is scrubbed and shows the $4.99 discount", () => {
    appState.pro = false;
    render(<PromoPopup />);

    expect(screen.queryByRole("dialog")).toBeNull();

    act(() => {
      window.dispatchEvent(new CustomEvent("scrubai:image-scrubbed"));
      vi.advanceTimersByTime(1300);
    });

    const dialog = screen.getByRole("dialog");
    expect(dialog.textContent).toContain("$4.99");
    expect(dialog.textContent).toContain("$24.99");
    expect(dialog.textContent).toContain("80% off");

    fireEvent.click(screen.getByText("Continue with free tier"));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(window.localStorage.getItem("scrubai-promo-dismissed-at")).toBeTruthy();
  });

  it("never renders for Pro users", () => {
    appState.signedIn = true;
    appState.pro = true;
    render(<PromoPopup />);

    act(() => {
      window.dispatchEvent(new CustomEvent("scrubai:image-scrubbed"));
      vi.advanceTimersByTime(20000);
    });

    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
