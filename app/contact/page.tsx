import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import { discordUrl, docsHome, profiles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Connect with MoonPlay Team through the official Discord and project profiles.",
  openGraph: {
    title: "Contact MoonPlay Team",
    description: "Join the MoonPlay Team Discord or find the official project profiles.",
  },
};

export default function Contact() {
  return (
    <main className="wrap page-shell">
      <Reveal className="page-intro">
        <p className="eyebrow">Contact & community</p>
        <h1>Come say hello.</h1>
        <p>
          The MoonPlay Team documentation points players to Discord for help,
          multiplayer, updates and reports about the site.
        </p>
      </Reveal>
      <section className="contact-grid">
        <Reveal className="contact-card contact-card-primary">
          <p className="eyebrow">Join the community</p>
          <h2>Find your people and get support.</h2>
          <p>Need help with Light Craft or looking for people to play with? Join the official Discord.</p>
          <a href={discordUrl} target="_blank" rel="noreferrer" className="button button-primary">
            Open Discord <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal className="contact-card" delay={0.08}>
          <p className="eyebrow">More from MoonPlay Team</p>
          <h2>Browse official pages.</h2>
          <div className="official-links">
            <a href={docsHome} target="_blank" rel="noreferrer">Documentation<ArrowUpRight size={16} aria-hidden="true" /></a>
            {profiles.map((profile) => (
              <a key={profile.name} href={profile.url} target="_blank" rel="noreferrer">
                {profile.name}<ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </Reveal>
      </section>
    </main>
  );
}
