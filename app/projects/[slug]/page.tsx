import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion";
import { projects } from "@/lib/data";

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
      Download on {label}<ArrowUpRight size={15} aria-hidden="true" />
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
  const latestVersion = project.minecraftVersions[project.minecraftVersions.length - 1];

  return (
    <main className="grid-page project-page">
      <div className="grid-atmosphere grid-atmosphere-detail" aria-hidden="true" />
      <div className="wrap page-shell project-shell">
        <Link href="/projects/" className="back-link"><ArrowLeft size={15} aria-hidden="true" /> All projects</Link>
        <Reveal className="project-detail-hero">
          <div className="project-detail-copy">
            <p className="eyebrow">
              {project.category}
              {project.status && <span className="project-detail-status">· {project.status}</span>}
            </p>
            <h1>{project.status === "Discontinued" ? <s>{project.name}</s> : project.name}</h1>
            <p className="project-detail-description">{project.description}</p>
            <div className="project-actions">
              {project.platforms.curseforge && <PlatformLink label="CurseForge" href={project.platforms.curseforge} />}
              {project.platforms.modrinth && <PlatformLink label="Modrinth" href={project.platforms.modrinth} />}
              <Link href={project.documentation} className="button button-primary">
                Documentation <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        {(latestVersion || project.loaders.length > 0) && (
          <Reveal className="project-metadata">
            {latestVersion && <span>Latest listed: Minecraft {latestVersion}</span>}
            {project.loaders.length > 0 && <span>Loaders: {project.loaders.join(" · ")}</span>}
          </Reveal>
        )}
      </div>
    </main>
  );
}
