import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectsBrowser } from "@/components/portfolio/projects-browser";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Projects & Case Studies | Zaid Rafiq",
  description:
    "Selected mobile and web product work across mobility, marketplaces, POS, digital signage and AI-assisted applications.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <main className="relative pt-28 pb-20 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <Button variant="ghost" asChild className="group">
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Home
              </Link>
            </Button>
          </div>

          <header className="text-center mb-12 max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              Selected Product Work
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Projects &amp; Case Studies
            </h1>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Explore mobile and web products across mobility, marketplaces,
              business operations, digital signage, AI-assisted creativity and
              event technology.
            </p>
          </header>

          <ProjectsBrowser />
        </div>
      </main>
      <Footer />
    </div>
  );
}
