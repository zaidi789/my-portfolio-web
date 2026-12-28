"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { DraggableCardBody } from "@/components/ui/draggable-card";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { BorderBeam } from "@/components/ui/border-beam";
import type { PortfolioProject } from "@/src/constants/portfolioProjects";

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
  delay?: number;
}

export function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  const primaryLink = project.links?.[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ delay: Math.min(delay, 0.25), duration: 0.32, ease: "easeOut" }}
      className="w-full h-full"
    >
      <DraggableCardBody className="relative group w-full h-full rounded-2xl overflow-hidden border border-border/50 bg-card/80 flex flex-col">
        <BorderBeam size={250} duration={12} delay={9} />

        {/* Project Visual - 16:9 stable aspect ratio */}
        <Link
          href={`/projects/${project.slug}`}
          className="relative aspect-video w-full overflow-hidden bg-muted/30 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label={`View case study for ${project.title}`}
        >
          <Image
            src={project.cover?.src || project.image}
            alt={project.cover?.alt || project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-contain p-1 group-hover:scale-[1.03] transition-transform duration-500"
          />
          {project.cover?.kind === "approved-concept" && (
            <span className="absolute bottom-2 right-2 rounded bg-background/85 backdrop-blur-sm px-2 py-0.5 text-[10px] font-medium text-muted-foreground border border-border/60">
              Concept visual
            </span>
          )}
        </Link>

        {/* Project Content */}
        <div className="p-6 flex flex-col grow">
          {/* Category & Platforms */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 min-w-0">
              <project.icon className="w-4 h-4 text-primary shrink-0" />
              <span className="text-xs text-muted-foreground font-medium truncate">
                {project.domainCategory}
              </span>
            </div>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground shrink-0">
              {project.platforms.slice(0, 2).join(" · ")}
            </span>
          </div>

          {/* Project Title */}
          <div className="mb-2">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:underline decoration-primary underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              <AnimatedGradientText className="text-xl font-bold">
                <span>{project.title}</span>
              </AnimatedGradientText>
            </Link>
          </div>

          {/* Tagline / Short Description */}
          <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
            {project.shortDescription || project.description}
          </p>

          {/* Product Tags (2-3) */}
          <div className="flex flex-wrap gap-2 mb-5">
            {(project.tags?.length ? project.tags : project.technologies)
              .slice(0, 3)
              .map((tag: string) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-primary/10 rounded-full text-xs font-medium text-foreground/90"
                >
                  {tag}
                </span>
              ))}
          </div>

          {/* Actions */}
          <div className="mt-auto pt-4 border-t border-border/40 flex items-center justify-between gap-3">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              View case study
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            {primaryLink && (
              <a
                href={primaryLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1.5 py-1"
                aria-label={`${project.title} – ${primaryLink.label} (opens in new tab)`}
              >
                {primaryLink.label}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </DraggableCardBody>
    </motion.div>
  );
}
