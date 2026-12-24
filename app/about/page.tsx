import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import { profiles } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about MoonPlay Team, an independent Minecraft development team.",
  openGraph: {
    title: "About MoonPlay Team",
    description: "An independent team making Minecraft modpacks, mods and resource packs.",
  },
};

export default function About() {
  return (
    <main className="grid-page">
      <div className="grid-atmosphere grid-atmosphere-soft" aria-hidden="true" />
      <div className="wrap page-shell">
        <Reveal className="page-intro about-intro">
          <p className="eyebrow">About MoonPlay Team</p>
          <h1>About MoonPlay Team.</h1>
          <p>
            MoonPlay Team is an independent Minecraft development team. Its
            public catalog spans modpacks, utility and gameplay mods, and a
            resource pack.
          </p>
        </Reveal>

        <section className="about-details" aria-label="About the projects">
          <Reveal className="detail-panel">
            <p className="eyebrow">The work</p>
            <h2>Projects for players and pack makers.</h2>
            <p>
              Light Craft focuses on performance, and Constructa is made for
              building. NewCraft 1 and 2 add quests and exploration. NewCraft
              Forge 1.18 has been discontinued. Modpack Core Essentials and
              IntroCraft provide tools for modpack creators.
            </p>
            <Link href="/projects/" className="text-link">Explore the project library <ArrowRight size={16} aria-hidden="true" /></Link>
          </Reveal>
          <Reveal className="detail-panel" delay={0.08}>
            <p className="eyebrow">Official profiles</p>
            <h2>Follow the releases at the source.</h2>
            <p>
              Project pages are the source for current files, version support
              and loader details.
            </p>
            <div className="official-links">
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
