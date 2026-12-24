import Link from "next/link";
import { ArrowRight, ArrowUpRight, Blocks, Gauge, Sparkles } from "lucide-react";
import { Directory, Hero } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { MoonPassage } from "@/components/moon-passage";
import { discordUrl, featuredProjects, moonplayLogo } from "@/lib/data";

const principles = [
  {
    title: "Performance packs",
    description: "Light Craft focuses on performance while keeping familiar Minecraft features.",
    icon: Gauge,
  },
  {
    title: "Building",
    description: "Constructa adds decorative blocks and tools for building.",
    icon: Blocks,
  },
  {
    title: "Creator tools",
    description: "Modpack Core Essentials adds client-side settings for modpack makers.",
    icon: Sparkles,
  },
];

export default function Home() {
  return (
    <main>
      <Hero>
        <div className="hero-layout">
          <Reveal className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> MoonPlay Team</p>
            <h1>Minecraft projects, made by MoonPlay Team.</h1>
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

          <Reveal className="hero-showcase" delay={0.12}>
            <div className="hero-brand-frame">
              <svg
                className="hero-constellation"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <g className="hero-constellation-lines">
                  <path d="M14 22 28 12 39 23 31 38 14 22" />
                  <path d="M66 16 81 27 73 42 88 55" />
                  <path d="M15 66 29 78 43 69" />
                  <path d="M73 42 69 63 82 76" />
                </g>
                <g className="hero-constellation-stars">
                  <circle className="constellation-star star-one" cx="14" cy="22" r=".8" />
                  <circle className="constellation-star star-two" cx="28" cy="12" r=".65" />
                  <circle className="constellation-star star-three" cx="39" cy="23" r=".55" />
                  <circle className="constellation-star star-four" cx="31" cy="38" r=".7" />
                  <circle className="constellation-star star-five" cx="66" cy="16" r=".7" />
                  <circle className="constellation-star star-six" cx="81" cy="27" r=".55" />
                  <circle className="constellation-star star-seven" cx="73" cy="42" r=".8" />
                  <circle className="constellation-star star-eight" cx="88" cy="55" r=".65" />
                  <circle className="constellation-star star-nine" cx="15" cy="66" r=".55" />
                  <circle className="constellation-star star-ten" cx="29" cy="78" r=".75" />
                  <circle className="constellation-star star-eleven" cx="43" cy="69" r=".55" />
                  <circle className="constellation-star star-twelve" cx="69" cy="63" r=".6" />
                  <circle className="constellation-star star-thirteen" cx="82" cy="76" r=".7" />
                </g>
              </svg>
              <div className="hero-brand-orbit hero-brand-orbit-one" aria-hidden="true" />
              <div className="hero-brand-orbit hero-brand-orbit-two" aria-hidden="true" />
              <img src={moonplayLogo} alt="MoonPlay Team official crescent logo" width="96" height="96" />
              <span>MoonPlay Team</span>
              <span className="hero-brand-caption">Independent Minecraft projects</span>
            </div>
            <div className="showcase-foot">
              <span>Modpacks · Mods · Resource packs</span>
              <span className="showcase-index">MOONPLAY TEAM <i>—</i> 01</span>
            </div>
          </Reveal>
        </div>
      </Hero>

      <MoonPassage />

      <section className="section portfolio-section">
        <div className="grid-atmosphere grid-atmosphere-soft" aria-hidden="true" />
        <div className="wrap section-content">
          <Reveal className="section-heading">
            <p className="eyebrow">Selected projects</p>
            <h2>Modpacks, mods and tools.</h2>
            <p>Explore official MoonPlay Team releases from CurseForge and Modrinth.</p>
          </Reveal>
          <Directory items={featuredProjects} showFilters={false} searchable={false} className="project-grid-featured" />
          <div className="section-footer-link">
            <Link href="/projects/" className="text-link">Browse the full project library <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section philosophy-section">
        <div className="wrap">
          <Reveal className="section-heading">
            <p className="eyebrow">What we make</p>
            <h2>Three kinds of projects.</h2>
          </Reveal>
          <div className="principle-grid">
            {principles.map(({ title, description, icon: Icon }, index) => (
              <Reveal key={title} className="principle" delay={index * 0.06}>
                <span className="principle-icon"><Icon size={19} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap about-band">
        <Reveal className="about-copy">
          <p className="eyebrow">About MoonPlay Team</p>
          <h2>Independent Minecraft projects.</h2>
          <p>
            MoonPlay Team makes modpacks, mods and resource packs. Follow our
            official project pages for releases and project details.
          </p>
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
