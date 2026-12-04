import type { Metadata } from "next";

const description =
  "Read the refund policy for ScrubAI Lifetime Pro. Learn why one-time purchases are final and how to report a duplicate PayPal charge or billing error by email.";

export const metadata: Metadata = {
  title: "Refund Policy - ScrubAI",
  description,
  alternates: { canonical: "/refund" },
  openGraph: {
    title: "Refund Policy - ScrubAI",
    description,
  },
};

export default function RefundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
