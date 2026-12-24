import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Art } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { projects } from "@/lib/data";
import { media } from "@/lib/media";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.status ? `${project.status}: ${project.name}` : project.name,
    description: project.description,
    openGraph: {
      title: `${project.name} — MoonPlay Team`,
      description: project.description,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

function PlatformLink({ label, href }: { label: string; href: string }) {
  return (
    <a className="button button-secondary" href={href} target="_blank" rel="noreferrer">
      Open on {label}<ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const gallery = project.slug === "light-craft" ? media("Light Craft")?.gallery ?? [] : [];

  return (
    <main className="grid-page project-page">
      <div className="grid-atmosphere grid-atmosphere-detail" aria-hidden="true" />
      <div className="wrap page-shell project-shell">
        <Link href="/projects/" className="back-link"><ArrowLeft size={15} aria-hidden="true" /> All projects</Link>
        <Reveal className="project-detail-hero">
          <div className="project-detail-copy">
            <p className="eyebrow">
              {project.category} <span>·</span> MoonPlay Team
              {project.status && <span className="project-detail-status">{project.status}</span>}
            </p>
            <h1>{project.status === "Discontinued" ? <s>{project.name}</s> : project.name}</h1>
            <p className="project-detail-description">{project.description}</p>
            {project.notice && <p className="project-notice">{project.notice}</p>}
            <div className="project-actions">
              {project.platforms.curseforge && <PlatformLink label="CurseForge" href={project.platforms.curseforge} />}
              {project.platforms.modrinth && <PlatformLink label="Modrinth" href={project.platforms.modrinth} />}
            </div>
          </div>
          <Art
            project={project}
            className={`project-detail-art project-art-${project.slug}`}
          />
        </Reveal>

        <div className="project-detail-grid">
          <Reveal className="detail-panel">
            <p className="eyebrow">Project details</p>
            <h2>Compatibility</h2>
            {project.minecraftVersions.length ? (
              <details className="version-details">
                <summary>View Minecraft versions listed on the official project pages</summary>
                <div className="version-tags">
                  {project.minecraftVersions.map((version) => <span key={version}>{version}</span>)}
                </div>
              </details>
            ) : (
              <p className="detail-muted">
                The currently accessible project metadata does not list Minecraft versions.
                Check the official page before using this project.
              </p>
            )}
            {project.loaders.length ? (
              <div className="loader-list">
                <span className="detail-label">Loaders</span>
                <div className="version-tags">
                  {project.loaders.map((loader) => <span key={loader}>{loader}</span>)}
                </div>
              </div>
            ) : (
              <p className="detail-muted">No loader information is available in the current listing.</p>
            )}
          </Reveal>
          <Reveal className="detail-panel" delay={0.08}>
            <p className="eyebrow">About the project</p>
            <h2>What it offers</h2>
            {project.highlights?.length ? (
              <ul className="detail-list">
                {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            ) : (
              <p className="detail-muted">{project.description}</p>
            )}
            {project.documentation && (
              <Link href={project.documentation} className="text-link">
                Read the project documentation <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            )}
          </Reveal>
        </div>

        {gallery.length > 0 && (
          <section className="project-gallery-section" aria-labelledby="gallery-title">
            <Reveal>
              <p className="eyebrow">Official project gallery</p>
              <h2 id="gallery-title">A closer look at Light Craft.</h2>
            </Reveal>
            <div className="project-gallery">
              {gallery.map((image, index) => (
                <Art
                  key={image}
                  src={image}
                  alt={`Light Craft project gallery image ${index + 1}`}
                  className="gallery-image"
                />
              ))}
            </div>
          </section>
        )}

        <p className="project-source-note">
          Version availability can change. Confirm the current release and its
          requirements on the linked CurseForge or Modrinth page.
        </p>
      </div>
    </main>
  );
}
