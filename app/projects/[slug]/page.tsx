import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Layers, CheckCircle2 } from "lucide-react";
import { portfolioProjects } from "@/src/constants/portfolioProjects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Footer from "@/components/Footer";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return portfolioProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioProjects.find((p) => p.slug === slug);
  if (!project) {
    return {
      title: "Project Not Found | Zaid Rafiq",
    };
  }

  return {
    title: project.seo.title,
    description: project.seo.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.seo.title,
      description: project.seo.description,
      images: [
        {
          url: project.cover.src,
          width: project.cover.width,
          height: project.cover.height,
          alt: project.cover.alt,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = portfolioProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = portfolioProjects
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) => {
      const sameCategoryA = a.domainCategory === project.domainCategory ? 0 : 1;
      const sameCategoryB = b.domainCategory === project.domainCategory ? 0 : 1;
      if (sameCategoryA !== sameCategoryB) return sameCategoryA - sameCategoryB;
      return a.priority - b.priority;
    })
    .slice(0, 3);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <main className="pt-28 pb-20 px-4 lg:px-8">
        <article className="max-w-5xl mx-auto space-y-12">
          {/* Navigation */}
          <div>
            <Button variant="ghost" asChild className="group -ml-3">
              <Link href="/projects">
                <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Projects
              </Link>
            </Button>
          </div>

          {/* Hero */}
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{project.domainCategory}</Badge>
              {project.platforms.map((platform) => (
                <Badge key={platform} variant="outline">
                  {platform}
                </Badge>
              ))}
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                {project.title}
              </h1>
              <p className="text-lg md:text-xl text-primary font-medium">
                {project.tagline}
              </p>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-3xl">
                {project.shortDescription}
              </p>
            </div>

            {/* Verified External Links */}
            {project.links.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-1">
                {project.links.map((link) => (
                  <Button key={link.url} variant="outline" size="sm" asChild>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2"
                    >
                      {link.label}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </Button>
                ))}
              </div>
            )}

            {/* Cover Visual */}
            <figure className="rounded-2xl overflow-hidden border border-border/60 bg-muted/20">
              <div className="relative aspect-video w-full">
                <Image
                  src={project.cover.src}
                  alt={project.cover.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-contain p-2"
                />
              </div>
              {project.cover.caption && (
                <figcaption className="px-4 py-2.5 text-xs text-muted-foreground border-t border-border/40 bg-card/50">
                  {project.cover.caption}
                </figcaption>
              )}
            </figure>
          </header>

          {/* Context & Solution */}
          <section aria-labelledby="context-heading" className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 border-border/60 bg-card/70 space-y-2">
              <h2 id="context-heading" className="text-lg font-semibold">
                Product Context
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {project.caseStudy.problem}
              </p>
            </Card>
            <Card className="p-6 border-border/60 bg-card/70 space-y-2">
              <h2 className="text-lg font-semibold">Solution</h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {project.caseStudy.solution}
              </p>
            </Card>
          </section>

          {/* Engineering Contribution (if resume-supported) OR Engineering Focus */}
          <section aria-labelledby="engineering-heading">
            <Card className="p-6 md:p-8 border-primary/30 bg-primary/5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="engineering-heading" className="text-xl font-semibold">
                  {project.contribution.description
                    ? "Engineering Contribution"
                    : "Engineering Focus"}
                </h2>
                <Badge variant="outline">{project.contribution.role}</Badge>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {project.contribution.description ??
                  project.caseStudy.engineeringFocus}
              </p>
            </Card>
          </section>

          {/* Ecosystem Modules (GloBar, NeighborHold, Sajam GAST, Restaurant POS) */}
          {project.applications.length > 0 && (
            <section aria-labelledby="modules-heading" className="space-y-4">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-primary" aria-hidden="true" />
                <h2 id="modules-heading" className="text-2xl font-bold">
                  Ecosystem Modules
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {project.applications.map((app) => (
                  <Card
                    key={app.name}
                    className="p-5 border-border/60 bg-card/70 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <h3 className="font-semibold text-base">{app.name}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {app.description}
                      </p>
                    </div>
                    {app.links.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-border/40">
                        {app.links.map((link) => (
                          <Button
                            key={link.url}
                            variant="outline"
                            size="sm"
                            asChild
                          >
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs"
                            >
                              {link.label}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </Button>
                        ))}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Key Features */}
          {project.featureDetails.length > 0 && (
            <section aria-labelledby="features-heading" className="space-y-4">
              <h2 id="features-heading" className="text-2xl font-bold">
                Key Features
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.featureDetails.map((feature) => (
                  <Card
                    key={feature.title}
                    className="p-5 border-border/60 bg-card/60 space-y-1.5"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-primary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <h3 className="font-semibold text-sm">{feature.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed pl-6">
                      {feature.description}
                    </p>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* User Journey (Accessible Ordered Workflow) */}
          {project.userJourney.length > 0 && (
            <section aria-labelledby="journey-heading" className="space-y-4">
              <h2 id="journey-heading" className="text-2xl font-bold">
                Workflow &amp; User Journey
              </h2>
              <ol className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 list-none p-0">
                {project.userJourney.map((step, index) => (
                  <li
                    key={step}
                    className="p-4 rounded-xl border border-border/60 bg-card/60 flex flex-col gap-2"
                  >
                    <span className="text-xs font-mono font-semibold text-primary">
                      Step {index + 1}
                    </span>
                    <span className="text-sm font-medium leading-snug">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Verified Technologies (only shown if confirmed for this project) */}
          {project.confirmedTechnologies.length > 0 && (
            <section aria-labelledby="tech-heading" className="space-y-3">
              <h2 id="tech-heading" className="text-2xl font-bold">
                Verified Technologies
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.confirmedTechnologies.map((tech) => (
                  <Badge key={tech} variant="secondary" className="px-3 py-1">
                    {tech}
                  </Badge>
                ))}
              </div>
            </section>
          )}

          {/* Screens & Architecture Media */}
          {project.gallery.length > 0 && (
            <section aria-labelledby="media-heading" className="space-y-4">
              <h2 id="media-heading" className="text-2xl font-bold">
                Screens &amp; Visuals
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {project.gallery.map((item) => (
                  <figure
                    key={item.src}
                    className="rounded-xl overflow-hidden border border-border/60 bg-card/60"
                  >
                    <div className="relative aspect-video w-full bg-muted/20">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain p-2"
                      />
                    </div>
                    {item.caption && (
                      <figcaption className="px-4 py-2.5 text-xs text-muted-foreground border-t border-border/40">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Engineering Considerations */}
          {project.caseStudy.engineeringConsiderations.length > 0 && (
            <section aria-labelledby="considerations-heading" className="space-y-3">
              <h2 id="considerations-heading" className="text-2xl font-bold">
                Engineering Considerations
              </h2>
              <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                {project.caseStudy.engineeringConsiderations.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Related Case Studies */}
          {relatedProjects.length > 0 && (
            <section aria-labelledby="related-heading" className="pt-8 border-t border-border/50 space-y-6">
              <div className="flex items-center justify-between">
                <h2 id="related-heading" className="text-2xl font-bold">
                  Related Case Studies
                </h2>
                <Link
                  href="/projects"
                  className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
                >
                  All projects <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedProjects.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/projects/${rel.slug}`}
                    className="group p-4 rounded-xl border border-border/60 bg-card/60 hover:border-primary/50 transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <span className="text-xs text-muted-foreground">
                        {rel.domainCategory}
                      </span>
                      <h3 className="font-semibold group-hover:text-primary transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {rel.tagline}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-primary inline-flex items-center gap-1">
                      View case study <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}
