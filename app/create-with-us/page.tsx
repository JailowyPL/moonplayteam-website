import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import { Hero } from "@/components/ui";

export const metadata: Metadata = {
  title: "MoonPlay Team",
  description:
    "Hey! We’re looking for regular collaborators who are willing to work with us and help us grow our team on a larger scale.",
};

export default function CreateWithUs() {
  return (
    <main>
      <Hero>
        <div className="hero-layout">
          <Reveal className="hero-copy">
            <h1>Create with us</h1>
            <p className="hero-intro create-with-us-copy">
              Hey! We’re looking for regular collaborators who are willing to work with us and help us grow our team on a larger scale. I know it’s much easier to work together, which is why I came up with this idea. We're looking for people willing to get involved in various types of projects, such as Resource Packs / Mods / Shaders / Modpacks / Quest Design, and more. A Content Creator would also be welcome :). We would split the revenue based on each person’s contribution to ensure fairness. My goal is to build a cohesive team under one name -&gt; MoonPlay Team. If you’re interested, please fill out our form. For now it is only revenue share.
            </p>
            <div className="hero-actions">
              <a
                href="https://forms.gle/EZaEzZfPxMDeRLAT6"
                target="_blank"
                rel="noreferrer"
                className="button button-primary"
              >
                Fill out the form <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </Hero>
    </main>
  );
}
