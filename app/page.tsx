import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Directory, Hero } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { MoonPassage } from "@/components/moon-passage";
import { discordUrl, projects } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <Hero>
        <div className="hero-layout">
          <Reveal className="hero-copy">
            <h1>Minecraft projects by MoonPlay Team.</h1>
            <p className="hero-intro">
              Modpacks, mods and resource packs for Minecraft players and creators.
            </p>
            <div className="hero-actions">
              <Link href="/projects/" className="button button-primary">
                Explore projects <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a href="#community" className="button button-secondary">Discord</a>
            </div>
          </Reveal>
        </div>
      </Hero>

      <MoonPassage />

      <section className="section portfolio-section">
        <div className="grid-atmosphere grid-atmosphere-soft" aria-hidden="true" />
        <div className="wrap section-content">
          <Reveal className="section-heading">
            <p className="eyebrow">Portfolio</p>
            <h2>Projects</h2>
          </Reveal>
          <Directory items={projects} showFilters={false} searchable={false} className="project-grid" />
          <div className="section-footer-link">
            <Link href="/projects/" className="text-link">Browse the full project library <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section wrap about-band">
        <Reveal className="about-copy">
          <p className="eyebrow">About MoonPlay Team</p>
          <h2>About the team.</h2>
          <p>MoonPlay Team is an independent Minecraft development team.</p>
          <Link href="/about/" className="text-link">About the team <ArrowRight size={16} aria-hidden="true" /></Link>
        </Reveal>
      </section>

      <section className="community-section" id="community">
        <div className="wrap community-inner">
          <Reveal>
            <p className="eyebrow">The community</p>
            <h2>Join the Discord.</h2>
            <p>Get help with Light Craft or find other players.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <a href={discordUrl} target="_blank" rel="noreferrer" className="button button-primary">
              Join the MoonPlay Discord <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
