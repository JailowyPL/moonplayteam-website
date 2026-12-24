import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Art } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { featuredProjects } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () => featuredProjects.map(({ slug }) => ({ slug }));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.description,
    openGraph: { title: `${project.name} — MoonPlay Team`, description: project.description },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="wrap page-shell project-page">
      <Link href="/projects/" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
      <Reveal className="project-detail-hero">
        <div className="project-detail-copy">
          <p className="eyebrow">{project.type} <span>·</span> MoonPlay Team</p>
          <h1>{project.name}</h1>
          <p className="project-detail-description">{project.description}</p>
          {project.status && <p className="project-status"><span className="signal-dot" /> Currently in {project.status.toLowerCase()} — back up your world before updating.</p>}
          <div className="project-actions">
            <Link href={project.doc} className="button button-primary">Read the documentation <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <Art name={project.name} className="project-detail-art" />
      </Reveal>

      <div className="project-detail-grid">
        <Reveal className="detail-panel">
          <p className="eyebrow">At a glance</p>
          <h2>What it brings</h2>
          <ul className="detail-list">
            {project.highlights?.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
          {project.specification && <p className="specification">{project.specification}</p>}
        </Reveal>
        <Reveal className="detail-panel" delay={0.08}>
          <p className="eyebrow">Official links</p>
          <h2>Find the project</h2>
          <div className="official-links">
            {project.links?.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                {link.label}<ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
            <Link href={project.doc}>MoonPlay Team documentation<ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </Reveal>
      </div>
      <p className="project-source-note">
        Project details are based on the MoonPlay Team documentation. Check the linked project page for its current availability.
      </p>
    </main>
  );
}
