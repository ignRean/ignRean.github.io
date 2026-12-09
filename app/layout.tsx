import type { Metadata, Viewport } from "next";
import "./globals.css";

const description =
  "Software engineering student at Sunway University and Lancaster University. Projects in Flutter, Python, Scala and the web. Looking for an internship from 25 Jan to 23 Apr 2027.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ignrean.github.io"),
  title: "Rehaan Mohiuddin Mohammed",
  description,
  authors: [{ name: "Rehaan Mohiuddin Mohammed" }],
  openGraph: {
    type: "website",
    url: "/",
    title: "Rehaan Mohiuddin Mohammed",
    description,
    images: [{ url: "/images/og-card.jpg", width: 1200, height: 630, alt: "Rehaan Mohiuddin Mohammed" }],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#f2eada",
};

// Without JavaScript the board can't move, so lay the sheets out one after another instead.
const noScriptCss = `
html,body{height:auto!important;overflow:auto!important}
.viewport{position:static!important;overflow:visible!important}
.world{position:static!important;display:block!important;transform:none!important}
.sheet{width:auto!important;height:auto!important;min-height:0!important;overflow:visible!important}
.arrow,.compass,.titleblock,.sheetmap,.table-controls,.overview-hit,.more-cue{display:none!important}
*{opacity:1!important}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/Switzer-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        {/* Fontshare drops a font when two are requested in one link, so each has its own. */}
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=sharpie@400,700&display=swap" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=comico@400&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <noscript>
          <style>{noScriptCss}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
