import type { Metadata } from "next";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "MoonPlay Team",
  description: "We’re committed to creating a variety of projects.",
  openGraph: {
    title: "MoonPlay Team",
    description: "We’re committed to creating a variety of projects.",
  },
};

export default function About() {
  return (
    <main className="grid-page">
      <div className="grid-atmosphere grid-atmosphere-soft" aria-hidden="true" />
      <div className="wrap page-shell">
        <Reveal className="about-history">
          <h1 className="visually-hidden">About MoonPlay Team</h1>
          <p>We’re committed to creating a variety of projects.</p>
          <p>In particular, when creating mods, we strive to make them either unique (e.g., Pigs Can Poop) or useful for modpack creators (e.g., IntroCraft or MCE)</p>
          <p>We started by creating Light Craft. Around the turn of 2022/2023, the project really took off. On April 1, 2023, a new project website (the current one) was launched, and unfortunately, the old download count (380,000) and old versions were lost :(.</p>
          <p>NewCraft 1 and NewCraft 1.18 FORGE were also created during this period. Initially, these were supposed to be projects focused on adding all the elements from the Wild Update and other Vanilla+ add-ons, but… NewCraft 1 went in a slightly different direction, lol.</p>
          <p>Then there was a hiatus. I didn’t feel like working on any more projects. I lost my motivation.</p>
          <p>However, for the past year, I’ve been trying to rebuild what I had started-more professionally and with greater dedication. My motivation has returned, and we’re constantly working on something.</p>
          <p>We created NewCraft 2, then the Modpack Core Essentials, then an update for Pigs Can Poop, then the LC Client, and our latest project is IntroCraft. We hope that these projects will one day gain as much popularity as the projects I worked on in the past.</p>
        </Reveal>
      </div>
    </main>
  );
}
