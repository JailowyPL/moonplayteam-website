import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import { discordUrl, docsHome, profiles } from "@/lib/data";

export const metadata: Metadata = {
  title: "MoonPlay Team",
  description: "Join the MoonPlay Team Discord or visit its official project profiles.",
  openGraph: {
    title: "MoonPlay Team",
    description: "Find the MoonPlay Team community and official project profiles.",
  },
};

export default function Contact() {
  return (
    <main className="grid-page">
      <div className="grid-atmosphere grid-atmosphere-soft" aria-hidden="true" />
      <div className="wrap page-shell">
        <Reveal className="page-intro">
          <p className="eyebrow">Contact & community</p>
          <h1>Join the MoonPlay community.</h1>
        </Reveal>
        <section className="contact-grid" aria-label="Community and official profiles">
          <Reveal className="contact-card contact-card-primary">
            <p className="eyebrow">Join the community</p>
            <h2>Get help and find players.</h2>
            <p>
              Ask about any MoonPlay Team project or meet players looking for a
              multiplayer world.
            </p>
            <a href={discordUrl} target="_blank" rel="noreferrer" className="button button-primary">
              Join the Discord <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
          <Reveal className="contact-card" delay={0.08}>
            <p className="eyebrow">Official pages</p>
            <h2>Browse project releases and guides.</h2>
            <div className="official-links">
              <a href={docsHome} target="_blank" rel="noreferrer">
                MoonPlay Team documentation<ArrowUpRight size={15} aria-hidden="true" />
              </a>
              {profiles.map((profile) => (
                <a key={profile.name} href={profile.url} target="_blank" rel="noreferrer">
                  {profile.name}<ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </Reveal>
        </section>
      </div>
    </main>
  );
}
