"use client";

import React, { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import {
  portfolioProjects,
  projectDomainCategories,
} from "@/src/constants/portfolioProjects";
import { ProjectCard } from "@/components/portfolio/project-card";
import { DraggableCardContainer } from "@/components/ui/draggable-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ProjectsBrowser() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const availableCategories = useMemo(() => {
    const present = new Set(portfolioProjects.map((p) => p.domainCategory));
    return ["All", ...projectDomainCategories.filter((c) => present.has(c))];
  }, []);

  const filteredProjects = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return [...portfolioProjects]
      .filter((project) => {
        const matchesCategory =
          selectedCategory === "All" ||
          project.domainCategory === selectedCategory;
        if (!matchesCategory) return false;
        if (terms.length === 0) return true;
        const haystack = [
          project.title,
          project.tagline,
          project.shortDescription,
          project.domainCategory,
          ...project.tags,
          ...project.aliases,
          ...project.platforms,
        ]
          .join(" ")
          .toLowerCase();
        return terms.every((term) => haystack.includes(term));
      })
      .sort((a, b) => a.priority - b.priority);
  }, [selectedCategory, query]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setQuery("");
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Filter & Search Bar */}
      <div className="mb-10 space-y-5">
        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects by name, domain, or tag..."
              aria-label="Search projects"
              className="pl-10 pr-9 glass"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {filteredProjects.length}
            </span>{" "}
            of {portfolioProjects.length} projects
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {availableCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <Button
                key={category}
                type="button"
                size="sm"
                variant={isActive ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className="rounded-full text-xs"
              >
                {category}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Results or Empty State */}
      {filteredProjects.length > 0 ? (
        <DraggableCardContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={idx}
              delay={0.05 * Math.min(idx, 6)}
            />
          ))}
        </DraggableCardContainer>
      ) : (
        <div className="text-center py-16 px-6 rounded-2xl border border-border/60 bg-card/50">
          <h2 className="text-xl font-semibold mb-2">No matching projects</h2>
          <p className="text-muted-foreground text-sm mb-6">
            Try clearing your search terms or switching back to all categories.
          </p>
          <Button type="button" onClick={resetFilters} variant="outline">
            Reset filters
          </Button>
        </div>
      )}
    </div>
  );
}
