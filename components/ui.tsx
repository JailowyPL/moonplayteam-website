"use client";

import { motion, MotionConfig } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, projectHref, type Project } from "@/lib/data";
import { cover } from "@/lib/media";

export function Motion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function Art({ name, className = "" }: { name: string; className?: string }) {
  const image = cover(name);
  const key = name.toLowerCase().replace(/[^a-z0-9]/g, "");

  return (
    <div aria-hidden="true" className={`art art-${key} ${className}`}>
      {image ? <img src={image} alt="" /> : <span className="art-mark" />}
      <span className="art-grain" />
    </div>
  );
}

export function Hero({ children }: { children: React.ReactNode }) {
  return (
    <section
      className="hero"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
        event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
      }}
    >
      <div className="wrap">{children}</div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.li layout whileHover={{ y: -4 }} transition={{ duration: 0.22 }}>
      <Link href={projectHref(project)} className="project-card">
        <Art name={project.name} className="project-card-art" />
        <div className="project-card-copy">
          <div className="project-card-meta">
            <span>{project.type}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </div>
          <h3>{project.name}</h3>
          {project.description && <p>{project.description}</p>}
          {project.status && <span className="status-tag">{project.status}</span>}
        </div>
      </Link>
    </motion.li>
  );
}

export function Directory({
  items = projects,
  showFilters = true,
}: {
  items?: Project[];
  showFilters?: boolean;
}) {
  const [type, setType] = useState("All");
  const filters = ["All", "Modpack", "Mod", "Texture pack", "Client"];
  const visible = items.filter((project) => type === "All" || project.type === type);

  return (
    <>
      {showFilters && (
        <div className="project-filters" role="group" aria-label="Filter projects by type">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={type === filter}
              onClick={() => setType(filter)}
              className={`filter-button ${type === filter ? "is-selected" : ""}`}
            >
              {filter}
            </button>
          ))}
        </div>
      )}
      <motion.ul layout className="project-grid">
        {visible.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </motion.ul>
    </>
  );
}
