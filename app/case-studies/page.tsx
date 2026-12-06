import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { portfolioProjects } from "@/src/constants/portfolioProjects";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Case Studies | Zaid Rafiq",
  description:
    "How I approach product problems, multi-app architecture choices, and production delivery in mobile-first environments.",
  alternates: {
    canonical: "/case-studies",
  },
};

export default function CaseStudiesPage() {
  const featuredStudies = portfolioProjects
    .filter((p) => p.featured || p.contribution.evidence === "resume-supported")
    .sort((a, b) => a.priority - b.priority);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <main className="pb-16 pt-28 px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Badge variant="secondary" className="glass mb-4">
            Detailed Work
          </Badge>
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">Case Studies</h1>
          <p className="mb-10 max-w-3xl leading-relaxed text-muted-foreground">
            How I approach product problems, multi-app architecture choices, and
            production delivery in mobile-first environments.
          </p>

          <div className="space-y-6">
            {featuredStudies.map((item) => (
              <Card
                key={item.slug}
                className="glass border-border/60 p-6 md:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <Badge variant="outline">{item.domainCategory}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {item.platforms.join(" · ")}
                  </span>
                </div>
                <h2 className="mb-4 text-2xl font-semibold">{item.title}</h2>
                <div className="space-y-4 leading-relaxed text-muted-foreground">
                  <div>
                    <h3 className="mb-1 text-sm font-semibold text-foreground">
                      Context
                    </h3>
                    <p>{item.caseStudy.problem}</p>
                  </div>
                  <div>
                    <h3 className="mb-1 text-sm font-semibold text-foreground">
                      {item.contribution.description
                        ? "Engineering Contribution"
                        : "Engineering Focus"}
                    </h3>
                    <p>
                      {item.contribution.description ??
                        item.caseStudy.engineeringFocus}
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-1 text-sm font-semibold text-foreground">
                      Solution
                    </h3>
                    <p>{item.caseStudy.solution}</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/40">
                  <div className="flex flex-wrap gap-2">
                    {(item.confirmedTechnologies.length > 0
                      ? item.confirmedTechnologies
                      : item.tags
                    ).map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
                  >
                    Read full case study
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
