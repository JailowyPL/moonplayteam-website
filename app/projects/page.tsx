import type { Metadata } from "next";
import { Reveal } from "@/components/motion";
import { Directory } from "@/components/ui";

export const metadata: Metadata = {
  title: "Projects",
  description: "Browse the official MoonPlay Team Minecraft modpacks, mods and resource packs.",
  openGraph: {
    title: "MoonPlay Team projects",
    description: "Browse official Minecraft projects from MoonPlay Team.",
  },
};

export default function Projects() {
  return (
    <main className="grid-page">
      <div className="grid-atmosphere grid-atmosphere-soft" aria-hidden="true" />
      <div className="wrap page-shell">
        <Reveal className="page-intro">
          <p className="eyebrow">Project library</p>
          <h1>MoonPlay Team projects.</h1>
          <p>Modpacks, mods and resource packs, with links to their official listings.</p>
        </Reveal>
        <Directory />
      </div>
    </main>
  );
}
