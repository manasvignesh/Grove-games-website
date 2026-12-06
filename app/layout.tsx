import type { Metadata, Viewport } from "next";
import ClickSpark from "@/components/ClickSpark";
import { StudioSplash } from "@/components/splash/StudioSplash";
import TargetCursor from "@/components/TargetCursor";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { siteConfig } from "@/lib/site";
import { colors } from "@/lib/tokens";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Grove Games",
    "Independent Game Studio",
    "Indian Game Studio",
    "Original IP",
    "Game Worlds",
  ],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.headline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.headline}`,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: colors.primary.forestBlack,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
        />
      </head>
      <body className="min-h-dvh bg-[#061B22] text-ivory-white antialiased">
        <SmoothScroll />
        <TargetCursor
          targetSelector="a, button, [role='tab'], .cursor-target"
          cursorColor="#F2ECE1"
          cursorColorOnTarget="#FFB547"
          spinDuration={2.2}
          hoverDuration={0.15}
          size={32}
          cornerSize={10}
          thickness={2}
          padding={5}
          dotSize={4}
          blendMode="normal"
          parallaxOn
          hideDefaultCursor
          showLabel={false}
          clickEffect
        />
        <ClickSpark
          sparkColor={["#FFB547", "#F2ECE1"]}
          sparkSize={10}
          sparkRadius={22}
          sparkCount={8}
          sparkWidth={2}
          duration={400}
          easing="ease-out"
          shape="line"
          randomness={0.25}
          className="min-h-dvh"
          style={{ height: "auto" }}
        >
          <StudioSplash />
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          {children}
        </ClickSpark>
      </body>
    </html>
  );
}
