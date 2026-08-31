import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS } from "@/lib/projects";
import { ProjectFullView, projectTint } from "@/components/ProjectFullView";
import { SITE_URL } from "@/lib/site";

// standalone /work/[id] page for direct visits; modal route handles card clicks.

const OG_IMAGE = `${SITE_URL}/assets/images/site-preview.png`;

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.filter((p) => p.enabled).map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return { title: "Project not found · Naveen Lakkaram" };

  const title = `${project.name} · Naveen Lakkaram`;
  const url = `${SITE_URL}/work/${project.id}/`;

  // root layout's openGraph/twitter/alternates are otherwise inherited
  // verbatim (Next.js doesn't recompute them per-route), which left every
  // project page pointing back at the homepage in its canonical link and
  // social preview - the exact thing you'd share with a recruiter.
  return {
    title,
    description: project.tagline,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description: project.tagline,
      url,
      images: [{ url: OG_IMAGE, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.tagline,
      images: [{ url: OG_IMAGE, alt: title }],
    },
  };
}

// CreativeWork graph for each case study, linked back to the Person node
// from the root layout's JSON-LD so crawlers connect the two - the root
// graph only ever described the person/site, never the actual project work.
function projectJsonLd(project: (typeof PROJECTS)[number]) {
  const url = `${SITE_URL}/work/${project.id}/`;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    url,
    name: project.name,
    description: project.tagline,
    about: project.body,
    creator: { "@id": `${SITE_URL}/#person` },
    author: { "@id": `${SITE_URL}/#person` },
    keywords: project.stack,
    ...(project.githubHref && typeof project.githubHref === "string"
      ? { codeRepository: project.githubHref }
      : {}),
  };
}

export default async function ProjectStandalonePage({ params }: PageProps) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) notFound();

  return (
    <main className="min-h-[100svh] bg-[var(--color-bg)] p-4 sm:p-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd(project)),
        }}
      />
      <div
        data-stage="dark"
        className="stage relative h-[calc(100svh-32px)] w-full overflow-hidden"
        style={{ borderRadius: "28px", minHeight: "600px" }}
      >
        {/* back link to home */}
        <Link
          href="/"
          className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-[var(--color-line-invert-strong)] px-4 py-2 text-[13px] uppercase tracking-[0.28em] text-[var(--color-text-invert)] transition-colors hover:border-[var(--color-accent-soft)] hover:text-[var(--color-accent-soft)] sm:left-6 sm:top-6"
          style={{ fontFamily: "var(--font-mono)" }}
          data-hoverable
        >
          ← back
        </Link>

        <ProjectFullView project={project} tintColor={projectTint(project)} />
      </div>
    </main>
  );
}
