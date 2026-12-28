import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import DocsShell from "@/components/docs/DocsShell";
import "./docs.css";

export const metadata: Metadata = {
  title: {
    default: "Docs · BuyWise AI",
    template: "%s · BuyWise AI Docs",
  },
  description:
    "BuyWise AI documentation: five shopping modes, Deep Research, Quick Buy, Quick Food, Virtual Wardrobe, architecture, issue-first workflow, and FAQ.",
  keywords: [
    "BuyWise AI",
    "shopping assistant",
    "Deep Research",
    "Quick Buy",
    "Quick Food",
    "Virtual Wardrobe",
    "documentation",
  ],
  alternates: {
    canonical: "/docs",
  },
  openGraph: {
    title: "BuyWise AI Docs",
    description:
      "One chat box, five ways to shop smarter. Learn every mode, the architecture, and the issue-first workflow behind BuyWise AI.",
    url: "/docs",
    siteName: "BuyWise AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BuyWise AI Docs",
    description:
      "One chat box, five ways to shop smarter. Every mode, the stack, and the build workflow in one place.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function DocsLayout({ children }: { children: ReactNode }) {
  return <DocsShell>{children}</DocsShell>;
}
