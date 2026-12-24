import type { Metadata } from "next";
import "./globals.css";
import "@fontsource-variable/inter";
import Link from "next/link";
import { Motion } from "@/components/ui";
import { discordUrl, moonplayLogo, profiles } from "@/lib/data";

const description =
  "Minecraft modpacks, mods and resource packs by MoonPlay Team.";

export const metadata: Metadata = {
  title: {
    default: "MoonPlay Team — Minecraft projects",
    template: "%s — MoonPlay Team",
  },
  description,
  openGraph: {
    title: "MoonPlay Team — Minecraft projects",
    description,
    siteName: "MoonPlay Team",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: moonplayLogo,
        alt: "MoonPlay Team official logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MoonPlay Team — Minecraft projects",
    description,
    images: [
      moonplayLogo,
    ],
  },
};

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="MoonPlay Team home">
      <img src={moonplayLogo} alt="MoonPlay Team official logo" width="34" height="34" />
      <span>MoonPlay <span className="brand-light">Team</span></span>
    </Link>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <header className="site-header">
          <nav className="wrap site-nav" aria-label="Main navigation">
            <Brand />
            <div className="nav-links">
              <Link href="/projects/">Projects</Link>
              <Link href="/about/">About</Link>
              <Link href="/docs/">Guides</Link>
              <Link href="/contact/">Contact</Link>
              <Link href="/#community" className="nav-community">Community <span aria-hidden="true">↗</span></Link>
            </div>
          </nav>
        </header>
        <Motion>{children}</Motion>
        <footer className="site-footer">
          <div className="wrap footer-main">
            <div className="footer-brand">
              <Brand />
              <p>Modpacks, mods and resource packs.</p>
            </div>
            <div className="footer-column">
              <span className="footer-label">Explore</span>
              <Link href="/projects/">Projects</Link>
              <Link href="/about/">About</Link>
              <Link href="/docs/">Guides</Link>
              <Link href="/contact/">Contact</Link>
            </div>
            <div className="footer-column">
              <span className="footer-label">Find MoonPlay Team</span>
              <a href={discordUrl} target="_blank" rel="noreferrer">Discord <span>↗</span></a>
              {profiles.map((profile) => (
                <a key={profile.name} href={profile.url} target="_blank" rel="noreferrer">
                  {profile.name} <span>↗</span>
                </a>
              ))}
            </div>
          </div>
          <div className="wrap footer-bottom">
            <span>© {new Date().getFullYear()} MoonPlay Team</span>
            <span>Modpacks, mods and resource packs.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
