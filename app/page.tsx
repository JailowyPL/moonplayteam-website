import Link from "next/link";
import { ArrowRight, ArrowUpRight, Blocks, Gauge, Sparkles } from "lucide-react";
import { Directory, Hero, Art } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { discordUrl, featuredProjects } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <Hero>
        <div className="hero-layout">
          <Reveal className="hero-copy">
            <p className="eyebrow"><span className="signal-dot" /> Independent Minecraft development</p>
            <h1>Beyond the ordinary Minecraft experience.</h1>
            <p className="hero-intro">
              MoonPlay Team makes Minecraft modpacks, mods and texture packs for players
              and creators who want more from the game.
            </p>
            <div className="hero-actions">
              <Link href="/projects/" className="button button-primary">
                Explore projects <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a href="#community" className="button button-quiet">Our community</a>
            </div>
          </Reveal>

          <Reveal className="hero-showcase" delay={0.12}>
            <div className="showcase-frame">
              <Art name="Light Craft" className="showcase-art" />
              <div className="showcase-shade" />
              <div className="showcase-label">
                <span className="showcase-kicker">Featured modpack</span>
                <strong>Light Craft</strong>
                <span>Performance, without changing the game.</span>
              </div>
              <Link href="/projects/light-craft/" className="showcase-link" aria-label="Explore Light Craft">
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </div>
            <div className="showcase-foot">
              <span>Made for the way you play.</span>
              <span className="showcase-index">MOONPLAY TEAM <span>·</span> 01</span>
            </div>
          </Reveal>
        </div>
      </Hero>

      <section className="section wrap" aria-labelledby="featured-title">
        <Reveal className="section-heading">
          <p className="eyebrow">A few ways to play</p>
          <h2 id="featured-title">Made for different kinds of worlds.</h2>
          <p>From a lighter-feeling game to big builds and long survival runs.</p>
        </Reveal>
        <Directory items={featuredProjects} showFilters={false} />
      </section>

      <section className="section section-inset">
        <div className="wrap">
          <Reveal className="section-heading">
            <p className="eyebrow">Our philosophy</p>
            <h2>Good play starts with the details.</h2>
          </Reveal>
          <div className="principle-grid">
            <Reveal className="principle" delay={0.04}>
              <span className="principle-icon"><Gauge size={20} aria-hidden="true" /></span>
              <h3>Performance</h3>
              <p>Light Craft is designed to maximize FPS while leaving Minecraft’s mechanics untouched.</p>
            </Reveal>
            <Reveal className="principle" delay={0.1}>
              <span className="principle-icon"><Blocks size={20} aria-hidden="true" /></span>
              <h3>Creativity</h3>
              <p>Constructa brings builders more decorative blocks and tools for detailed projects.</p>
            </Reveal>
            <Reveal className="principle" delay={0.16}>
              <span className="principle-icon"><Sparkles size={20} aria-hidden="true" /></span>
              <h3>Quality</h3>
              <p>Core Essentials gives modpack creators thoughtful ways to personalize the player experience.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section wrap about-band">
        <Reveal className="about-copy">
          <p className="eyebrow">About MoonPlay Team</p>
          <h2>We make the tools and worlds we want to play.</h2>
          <p>
            MoonPlay Team is an independent Minecraft development team. We publish
            modpacks, mods and texture packs on CurseForge and Modrinth, and keep
            practical guides in our documentation.
          </p>
          <Link href="/about/" className="text-link">More about the team <ArrowRight size={16} aria-hidden="true" /></Link>
        </Reveal>
        <Reveal className="about-note" delay={0.1}>
          <span className="note-mark">“</span>
          <p>You are what matter most to us.</p>
          <span>MoonPlay Team · community welcome</span>
        </Reveal>
      </section>

      <section className="community-section" id="community">
        <div className="wrap community-inner">
          <Reveal>
            <p className="eyebrow">The community</p>
            <h2>Better worlds are shared.</h2>
            <p>Get help with Light Craft or find people to play multiplayer with.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <a href={discordUrl} target="_blank" rel="noreferrer" className="button button-primary">
              Join our Discord <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
