"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function MoonPassage() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 0.5, 1], ["-42vw", "0vw", "42vw"]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], ["12vh", "-14vh", "9vh"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.92, 1],
    [0.35, 1, 1, 0.35],
  );

  return (
    <section
      ref={sectionRef}
      className="moon-passage"
      aria-labelledby="moon-passage-title"
    >
      <div className="grid-atmosphere grid-atmosphere-soft" aria-hidden="true" />
      <div className="moon-scene">
        <div className="moon-copy">
          <p className="eyebrow">MoonPlay Team</p>
          <h2 id="moon-passage-title">New ways to build, explore and play.</h2>
          <p>Modpacks, mods and resource packs for Minecraft.</p>
        </div>
        <motion.div
          className="moon-orbit"
          style={
            reducedMotion
              ? { opacity: 1 }
              : { x, y, rotate, opacity }
          }
          aria-hidden="true"
        >
          <span className="moon-halo" />
          <span className="moon-disc">
            <span className="moon-shadow" />
            <span className="moon-crater moon-crater-one" />
            <span className="moon-crater moon-crater-two" />
            <span className="moon-crater moon-crater-three" />
          </span>
        </motion.div>
        <div className="moon-scene-caption" aria-hidden="true">
          <span>MOONPLAY TEAM</span>
          <span>{reducedMotion ? "Minecraft projects" : "Scroll to move the moon"}</span>
        </div>
        {!reducedMotion && (
          <motion.span
            className="moon-progress"
            style={{ scaleX: scrollYProgress }}
            aria-hidden="true"
          />
        )}
      </div>
    </section>
  );
}
