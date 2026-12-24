"use client";

import { motion, MotionConfig } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { projects, projectHref, type Project, type ProjectCategory } from "@/lib/data";

export function Motion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function Art({
  project,
  src,
  alt,
  className = "",
  loading = "lazy",
}: {
  project?: Project;
  src?: string;
  alt?: string;
  className?: string;
  loading?: "eager" | "lazy";
}) {
  const [unavailable, setUnavailable] = useState(false);
  const image = src ?? project?.bannerImage ?? project?.image;
  const imageDescription =
    alt ??
    (project?.bannerImage
      ? `${project.name} official project artwork`
      : project?.imageAlt ?? "");

  if (!image || unavailable) {
    return (
      <div className={`project-visual-fallback ${className}`} role="img" aria-label={imageDescription || project?.name}>
        <span>{project?.name ?? alt ?? "MoonPlay Team"}</span>
      </div>
    );
  }

  return (
    <div className={`project-visual ${className}`}>
      <img
        src={image}
        alt={imageDescription}
        loading={loading}
        decoding="async"
        fetchPriority={loading === "eager" ? "high" : "auto"}
        onError={() => setUnavailable(true)}
      />
      <span className="project-visual-shade" aria-hidden="true" />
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
      <div className="grid-atmosphere grid-atmosphere-hero" aria-hidden="true" />
      <div className="wrap hero-content">{children}</div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.li layout whileHover={{ y: -3 }} transition={{ duration: 0.22 }}>
      <article className="project-card">
        <Link
          href={projectHref(project)}
          className="project-card-image-link"
          aria-label={`View ${project.name} details`}
        >
          <Art
            project={project}
            src={project.image}
            alt={`${project.name} project icon`}
            className="project-card-art"
          />
        </Link>
        <div className="project-card-copy">
          <div className="project-card-meta">
            <span>{project.category}</span>
            {(project.status || project.notice) && (
              <span className="project-status">{project.status ?? "Project note"}</span>
            )}
          </div>
          <h3>
            <Link href={projectHref(project)}>
              {project.status === "Discontinued" ? <s>{project.name}</s> : project.name}
            </Link>
          </h3>
          <p className="project-card-description">{project.description}</p>
          <div className="project-platforms" aria-label="Official project pages">
            {project.platforms.curseforge && (
              <a href={project.platforms.curseforge} target="_blank" rel="noreferrer">
                CurseForge <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
            {project.platforms.modrinth && (
              <a href={project.platforms.modrinth} target="_blank" rel="noreferrer">
                Modrinth <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    </motion.li>
  );
}

const filters: Array<"All" | ProjectCategory> = [
  "All",
  "Modpacks",
  "Mods",
  "Resource Packs",
];

export function Directory({
  items = projects,
  showFilters = true,
  searchable = true,
  className = "project-grid",
}: {
  items?: Project[];
  showFilters?: boolean;
  searchable?: boolean;
  className?: string;
}) {
  const [category, setCategory] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return items.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      const haystack = [
        project.name,
        project.listingName,
        project.category,
        project.description,
        project.loaders.join(" "),
        Object.keys(project.platforms).join(" "),
      ].join(" ").toLocaleLowerCase();
      return matchesCategory && (!term || haystack.includes(term));
    });
  }, [category, items, query]);

  return (
    <>
      {(showFilters || searchable) && (
        <div className="directory-controls">
          {searchable && (
            <label className="project-search">
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects by name or category"
                aria-label="Search projects by name or category"
              />
            </label>
          )}
          {showFilters && (
            <div className="project-filters" role="group" aria-label="Filter by project category">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={category === filter}
                  onClick={() => setCategory(filter)}
                  className={`filter-button ${category === filter ? "is-selected" : ""}`}
                >
                  {filter}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      {visible.length > 0 ? (
        <motion.ul layout className={className}>
          {visible.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </motion.ul>
      ) : (
        <p className="directory-empty" role="status">No projects match that search. Try another name or category.</p>
      )}
    </>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="text-link">
      {children}<ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}
