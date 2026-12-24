import type { Metadata } from "next";
import "./globals.css";
import "@fontsource-variable/inter";
import Link from "next/link";
import { Motion } from "@/components/ui";
import { profiles } from "@/lib/data";

const description =
  "MoonPlay Team creates Minecraft modpacks, mods and texture packs for players and creators.";

export const metadata: Metadata = {
  title: {
    default: "MoonPlay Team — Minecraft, made to play",
    template: "%s — MoonPlay Team",
  },
  description,
  openGraph: {
    title: "MoonPlay Team — Minecraft, made to play",
    description,
    siteName: "MoonPlay Team",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "MoonPlay Team — Minecraft, made to play",
    description,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <header className="site-header">
          <nav className="wrap site-nav" aria-label="Main navigation">
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true"><i /></span>
              <span>MoonPlay <span className="brand-light">Team</span></span>
            </Link>
            <div className="nav-links">
              <Link href="/projects/">Projects</Link>
              <Link href="/about/">About</Link>
              <Link href="/docs/">Docs</Link>
              <Link href="/contact/">Contact</Link>
              <Link href="/#community" className="nav-community">Community <span aria-hidden="true">↗</span></Link>
            </div>
          </nav>
        </header>
        <Motion>{children}</Motion>
        <footer className="site-footer">
          <div className="wrap footer-main">
            <div className="footer-brand">
              <Link href="/" className="brand">
                <span className="brand-mark" aria-hidden="true"><i /></span>
                <span>MoonPlay <span className="brand-light">Team</span></span>
              </Link>
              <p>Independent Minecraft development, made to play.</p>
            </div>
            <div className="footer-column">
              <span className="footer-label">Explore</span>
              <Link href="/projects/">Projects</Link>
              <Link href="/about/">About</Link>
              <Link href="/docs/">Documentation</Link>
              <Link href="/contact/">Contact</Link>
            </div>
            <div className="footer-column">
              <span className="footer-label">Around the web</span>
              <a href="https://discord.gg/2gQGYw3qfF" target="_blank" rel="noreferrer">Discord <span>↗</span></a>
              {profiles.map((profile) => (
                <a key={profile.name} href={profile.url} target="_blank" rel="noreferrer">
                  {profile.name} <span>↗</span>
                </a>
              ))}
            </div>
          </div>
          <div className="wrap footer-bottom">
            <span>© {new Date().getFullYear()} MoonPlay Team</span>
            <span>Built for the next block.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
