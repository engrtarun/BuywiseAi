import type { Metadata, Viewport } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import { Sora } from "next/font/google";
import { Quicksand } from "next/font/google";
import { ThemeInitializer } from "@/components/ThemeInitializer";
import { AppModeProvider } from "@/contexts/AppModeContext";
import { OnboardingProvider } from "@/contexts/OnboardingContext";
import { CanvasOnboardingTour } from "@/components/onboarding/CanvasOnboardingTour";
import { PremiumProvider } from "@/contexts/PremiumContext";
import { UserProvider } from "@/contexts/UserContext";
import { PremiumModal } from "@/components/premium/PremiumModal";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://buywiseai.pages.dev").replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "BuyWise AI – Smart AI Shopping Assistant",
  description: "Experience premium smart shopping assistant. Find, compare and make intelligent purchase decisions instantly with BuyWise AI.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

import { ThemeProvider } from "@/hooks/useTheme";
import { I18nProvider } from "@/contexts/I18nContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${ibmPlexMono.variable} ${quicksand.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeInitializer />
      </head>
      <body className="bg-ink-deeper">
        <I18nProvider>
          <ThemeProvider>
            <UserProvider>
              <OnboardingProvider>
                <PremiumProvider>
                  <AppModeProvider>
                    <TooltipProvider delayDuration={300}>
                      {children}
                      <CanvasOnboardingTour />
                      <PremiumModal />
                    </TooltipProvider>
                  </AppModeProvider>
                </PremiumProvider>
              </OnboardingProvider>
            </UserProvider>
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
