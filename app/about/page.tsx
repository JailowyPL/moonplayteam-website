import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import { profiles } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "Meet MoonPlay Team, an independent Minecraft development team.",
  openGraph: {
    title: "About MoonPlay Team",
    description: "An independent Minecraft development team making modpacks, mods and texture packs.",
  },
};

export default function About() {
  return (
    <main className="wrap page-shell">
      <Reveal className="page-intro about-intro">
        <p className="eyebrow">About MoonPlay Team</p>
        <h1>Made for Minecraft players and creators.</h1>
        <p>
          MoonPlay Team is an independent Minecraft development team creating
          modpacks, mods and texture packs.
        </p>
      </Reveal>

      <section className="about-details">
        <Reveal className="detail-panel">
          <p className="eyebrow">What we make</p>
          <h2>Different projects, one shared love of the game.</h2>
          <p>
            Light Craft focuses on performance. Constructa is built around
            building. NewCraft 2 brings quests, exploration and technology into
            long survival play. Modpack Core Essentials gives creators a
            lightweight set of client-side customization tools.
          </p>
          <Link href="/projects/" className="text-link">Explore the projects <ArrowRight size={16} aria-hidden="true" /></Link>
        </Reveal>
        <Reveal className="detail-panel" delay={0.08}>
          <p className="eyebrow">Where to find us</p>
          <h2>Follow MoonPlay Team</h2>
          <p>Our official project profiles are on CurseForge and Modrinth.</p>
          <div className="official-links">
            {profiles.map((profile) => (
              <a key={profile.name} href={profile.url} target="_blank" rel="noreferrer">
                {profile.name}<ArrowRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </Reveal>
      </section>
    </main>
  );
}
