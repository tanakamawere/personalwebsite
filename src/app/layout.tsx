import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import { Navigation } from "@/components/navigation";
import { ThemePicker } from "@/components/theme";
import { Analytics } from "@/components/site-scripts";
import { isPreview, site } from "@/lib/site";
import "@/styles/main.scss";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: site.description,
  robots: isPreview ? { index: false, follow: false } : undefined,
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = { themeColor: "#eaf3fb" };

const themeScript = `(()=>{let theme;try{theme=localStorage.getItem('theme')}catch{}if(theme!=='light'&&theme!=='dark')theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.bsTheme=theme})()`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;600;900&family=Lora:ital,wght@1,400;1,500&display=swap"
        />
        <link
          rel="alternate"
          type="application/atom+xml"
          title={site.name}
          href="/feed.xml"
        />
      </head>
      <body>
        <ThemePicker />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navigation />
        <main id="main-content">{children}</main>
        <footer className="journal-footer">
          <div className="site-shell">
            <div className="footer-top">
              <p>A little curiosity goes a long way.</p>
              <div className="footer-links">
                {site.social.map(([label, url]) => (
                  <a key={url} href={url}>
                    {label} ↗
                  </a>
                ))}
                <a href={`mailto:${site.email}`}>Email ↗</a>
              </div>
            </div>
            <div className="footer-bottom">
              <p>
                © {new Date().getFullYear()} {site.name}
              </p>
              <p>Medicine, technology, music. And whatever comes next.</p>
              <Link href="/privacy-policy">Privacy policy</Link>
            </div>
          </div>
        </footer>
        <Script
          src="https://kit.fontawesome.com/f4b902f1d9.js"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {process.env.NODE_ENV === "production" && !isPreview && <Analytics />}
      </body>
    </html>
  );
}
