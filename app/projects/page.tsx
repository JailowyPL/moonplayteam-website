import type { Metadata } from "next";
import { Directory } from "@/components/ui";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore MoonPlay Team modpacks, mods, texture packs and client projects.",
  openGraph: {
    title: "MoonPlay Team projects",
    description: "Modpacks, mods, texture packs and client projects from MoonPlay Team.",
  },
};

export default function Projects() {
  return (
    <main className="wrap page-shell">
      <Reveal className="page-intro">
        <p className="eyebrow">The project library</p>
        <h1>Projects</h1>
        <p>Find a new world to explore, a build to start, or a tool for your own modpack.</p>
      </Reveal>
      <Directory />
      <p className="directory-note">
        Project guides and detailed instructions are available in the{" "}
        <a href="/docs/">documentation library</a>.
      </p>
    </main>
  );
}
