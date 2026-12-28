"use client";

import React, { Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";

// Import real data from constants
import Link from "next/link";
import {
  profile,
  stats,
  experiences,
  education,
  services,
  projects,
  skillsData,
  categories,
} from "@/constants";

// Dynamically import heavy components for better performance
const InteractiveGrid = dynamic(
  () =>
    import("@/components/portfolio/interactive-grid").then((mod) => ({
      default: mod.InteractiveGrid,
    })),
  { ssr: false }
);

// Magic UI Components
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { ScrollVelocityRow } from "@/components/ui/scroll-based-velocity";
import { AnimatedList } from "@/components/ui/animated-list";
import { Meteors } from "@/components/ui/meteors";
import { Terminal } from "@/components/ui/terminal";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { Particles } from "@/components/ui/particles";
import { Button } from "@/components/ui/button";
import { DraggableCardContainer } from "@/components/ui/draggable-card";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { ProjectCard } from "@/components/portfolio/project-card";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { HyperText } from "@/components/ui/hyper-text";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

export default function PortfolioPage() {
  return (
    <>
      {/* Particles Background */}
      <Particles
        className="fixed inset-0 pointer-events-none"
        quantity={35}
        ease={80}
        color="#ffffff"
        refresh={false}
      />

      <main className="relative min-h-screen overflow-x-hidden">
        {/* Hero Section */}
        <section
          id="home"
          className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12 lg:pt-20 lg:pb-0"
        >
          {/* Custom Cursor - Only in Hero Section */}
          <div className="absolute inset-0 pointer-events-none z-50">
            <SmoothCursor />
          </div>

          {/* Background Grid Pattern */}
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-size-[50px_50px]" />

          {/* Interactive Grid - Only on desktop for performance */}
          <div className="hidden lg:block">
            <Suspense fallback={null}>
              <InteractiveGrid />
            </Suspense>
          </div>

          <div className="relative z-10 w-full px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[80vh] max-w-[1600px] mx-auto">
              {/* Left Side - Information */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="space-y-8 text-center lg:text-left"
              >
                {/* Greeting */}
                <BlurFade delay={0.2}>
                  <div className="space-y-2">
                    <p className="text-xs sm:text-sm uppercase tracking-widest text-primary font-semibold">
                      {profile.hero.eyebrow}
                    </p>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                      <AnimatedShinyText className="inline-block">
                        {profile.name}
                      </AnimatedShinyText>
                    </h1>
                  </div>
                </BlurFade>

                {/* Title */}
                <BlurFade delay={0.3}>
                  <div className="space-y-4">
                    <HyperText
                      duration={800}
                      delay={0}
                      startOnView={false}
                      animateOnHover={true}
                      characterSet={[
                        "A",
                        "B",
                        "C",
                        "D",
                        "E",
                        "F",
                        "G",
                        "H",
                        "I",
                        "J",
                        "K",
                        "L",
                        "M",
                        "N",
                        "O",
                        "P",
                        "Q",
                        "R",
                        "S",
                        "T",
                        "U",
                        "V",
                        "W",
                        "X",
                        "Y",
                        "Z",
                      ]}
                      as="h2"
                      className="text-2xl md:text-3xl lg:text-4xl font-semibold text-primary"
                    >
                      {profile.hero.title}
                    </HyperText>

                    <p className="text-sm sm:text-base font-medium text-foreground/85 max-w-2xl mx-auto lg:mx-0">
                      {profile.hero.subhead}
                    </p>

                    {/* Terminal Description */}
                    <div className="max-w-2xl mx-auto lg:mx-0">
                      <Terminal className="overflow-x-hidden">
                        <div className="font-mono text-sm space-y-2">
                          <div>
                            <span className="text-green-500">$</span>{" "}
                            <span className="text-blue-400">cat</span>{" "}
                            profile.txt
                          </div>
                          <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap wrap-break-word">
                            {profile.hero.description}
                          </div>
                          <div className="mt-2">
                            <span className="text-green-500">$</span>{" "}
                            <span className="animate-pulse">_</span>
                          </div>
                        </div>
                      </Terminal>
                    </div>
                  </div>
                </BlurFade>

                {/* Action Buttons */}
                <BlurFade delay={0.5}>
                  <div className="flex gap-4 justify-center lg:justify-start flex-wrap">
                    <ShimmerButton
                      className="shadow-2xl"
                      onClick={() => {
                        document
                          .getElementById("projects")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      <span className="flex items-center gap-2">
                        {profile.hero.primaryCta} <ArrowRight className="w-4 h-4" />
                      </span>
                    </ShimmerButton>

                    <Button
                      variant="outline"
                      size="lg"
                      asChild
                      className="border-2 border-primary/50 hover:border-primary"
                    >
                      <a
                        href={profile.publicLinks.resumePdf}
                        download="Zaid_Rafiq_Resume.pdf"
                        className="flex items-center gap-2"
                      >
                        <FileText className="w-4 h-4" />
                        {profile.hero.secondaryCta}
                      </a>
                    </Button>

                    <Button
                      variant="outline"
                      size="lg"
                      asChild
                      className="border-2"
                    >
                      <a
                        href={profile.publicLinks.portfolioPdf}
                        download="Zaid_Rafiq_Portfolio.pdf"
                        className="flex items-center gap-2"
                      >
                        <FileText className="w-4 h-4" />
                        Download Portfolio
                      </a>
                    </Button>

                    <Button
                      variant="ghost"
                      size="lg"
                      onClick={() => {
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      Get In Touch
                    </Button>
                  </div>
                </BlurFade>

                {/* Quick Stats */}
                <BlurFade delay={0.6}>
                  <div className="flex gap-6 justify-center lg:justify-start flex-wrap pt-4">
                    {stats.slice(0, 3).map((stat: any, idx: number) => (
                      <div key={idx} className="text-center lg:text-left">
                        <div className="flex items-center gap-2 justify-center lg:justify-start mb-1">
                          <stat.icon className="w-5 h-5 text-primary" />
                          <span className="text-2xl md:text-3xl font-bold">
                            {stat.value}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </BlurFade>
              </motion.div>

              {/* Right Side - Orbiting Circles */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                className="flex items-center justify-center overflow-hidden sm:overflow-visible"
              >
                <BlurFade delay={0.4} inView>
                  <div className="relative w-full max-w-[600px] h-[340px] sm:h-[460px] lg:h-[600px] flex items-center justify-center">
                    <div className="relative w-[600px] h-[600px] shrink-0 flex items-center justify-center scale-[0.56] sm:scale-[0.76] lg:scale-100 origin-center">
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-primary/20 blur-[150px] rounded-full" />

                    {/* First Orbit - Core Technologies */}
                    <OrbitingCircles
                      radius={140}
                      duration={30}
                      iconSize={70}
                      path={true}
                    >
                      {Array.from(
                        new Map(
                          skillsData.map((skill: any) => [skill.name, skill])
                        ).values()
                      )
                        .filter((skill: any) =>
                          [
                            "React Native",
                            "TypeScript",
                            "Node.js",
                            "NestJS",
                          ].includes(skill.name)
                        )
                        .map((skill: any, idx: number) => (
                          <div
                            key={`orbit1-${skill.name}-${idx}`}
                            className="w-16 h-16 rounded-full bg-background border-2 border-primary/20 shadow-lg flex items-center justify-center overflow-hidden hover:border-primary transition-colors"
                          >
                            <Image
                              src={skill.icon}
                              alt={skill.name}
                              width={40}
                              height={40}
                              style={{ width: "auto", height: "auto" }}
                              className="max-w-[40px] max-h-[40px] object-contain"
                            />
                          </div>
                        ))}
                    </OrbitingCircles>

                    {/* Second Orbit - Supporting Technologies */}
                    <OrbitingCircles
                      radius={220}
                      duration={40}
                      iconSize={65}
                      path={true}
                      reverse
                    >
                      {Array.from(
                        new Map(
                          skillsData.map((skill: any) => [skill.name, skill])
                        ).values()
                      )
                        .filter((skill: any) =>
                          [
                            "Next.js",
                            "PostgreSQL",
                            "Supabase",
                            "Expo",
                            "Redux Toolkit",
                            "GraphQL",
                          ].includes(skill.name)
                        )
                        .map((skill: any, idx: number) => (
                          <div
                            key={`orbit2-${skill.name}-${idx}`}
                            className="w-14 h-14 rounded-full bg-background border-2 border-accent/20 shadow-lg flex items-center justify-center overflow-hidden hover:border-accent transition-colors"
                          >
                            <Image
                              src={skill.icon}
                              alt={skill.name}
                              width={36}
                              height={36}
                              style={{ width: "auto", height: "auto" }}
                              className="max-w-[36px] max-h-[36px] object-contain"
                            />
                          </div>
                        ))}
                    </OrbitingCircles>

                    {/* Third Orbit - Tools */}
                    <OrbitingCircles
                      radius={290}
                      duration={50}
                      iconSize={60}
                      path={false}
                    >
                      {Array.from(
                        new Map(
                          skillsData.map((skill: any) => [skill.name, skill])
                        ).values()
                      )
                        .filter((skill: any) =>
                          [
                            "Docker",
                            "GitHub Actions",
                            "CI/CD",
                            "Vercel",
                            "Xcode",
                          ].includes(skill.name)
                        )
                        .map((skill: any, idx: number) => (
                          <div
                            key={`orbit3-${skill.name}-${idx}`}
                            className="w-12 h-12 rounded-full bg-background/80 border border-border shadow-md flex items-center justify-center overflow-hidden hover:scale-110 transition-transform"
                          >
                            <Image
                              src={skill.icon}
                              alt={skill.name}
                              width={32}
                              height={32}
                              style={{ width: "auto", height: "auto" }}
                              className="max-w-[32px] max-h-[32px] object-contain"
                            />
                          </div>
                        ))}
                    </OrbitingCircles>

                    {/* Decorative Elements */}
                    <div className="absolute -top-12 -right-12 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -z-10" />
                    <div className="absolute -bottom-12 -left-12 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl -z-10" />
                    </div>
                  </div>
                </BlurFade>
              </motion.div>
            </div>
          </div>

          {/* Scroll Indicator - Hidden on mobile */}
          <motion.div
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:block"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-foreground/50 rounded-full mt-2" />
            </div>
          </motion.div>
        </section>

        {/* Skills & Tech Stack Section */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="relative flex items-center justify-center py-20 lg:py-28 px-4 lg:px-8 overflow-hidden bg-secondary/10"
        >
          {/* Scroll-Based Velocity Text */}
          <div className="hidden lg:block" aria-hidden="true">
            <ScrollVelocityRow
              baseVelocity={-0.5}
              className="absolute top-0 left-0 right-0 mb-16"
            >
              <div className="text-9xl font-bold opacity-50 whitespace-nowrap px-4 pb-16">
                TECH STACK . TECH STACK . TECH STACK .
              </div>
            </ScrollVelocityRow>
          </div>

          <div className="w-full relative z-10 px-4 lg:px-8 pt-16">
            <h2
              id="skills-heading"
              className="text-center mb-8 block lg:sr-only"
            >
              <AnimatedShinyText className="text-4xl md:text-5xl font-bold text-center">
                Tech Stack
              </AnimatedShinyText>
            </h2>

            {/* AI-First Workflow Note */}
            <div className="max-w-3xl mx-auto mb-10 text-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs sm:text-sm text-foreground/90">
                <span className="font-semibold text-primary">AI-First Workflow:</span>
                <span>
                  Cursor-accelerated prototyping, multi-agent code review, and automated Fastlane / CI-CD release pipelines.
                </span>
              </div>
            </div>

            {/* Skills by Category - Bento Grid Style */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6 max-w-[1600px] mx-auto">
              {categories.map((category: string, categoryIdx: number) => {
                const categorySkills = skillsData.filter(
                  (skill: any) => skill.category === category
                );
                if (categorySkills.length === 0) return null;

                return (
                  <BlurFade
                    key={category}
                    delay={0.3 + categoryIdx * 0.1}
                    inView
                  >
                    <MagicCard className="p-5 sm:p-6 xl:p-7 rounded-2xl h-full">
                      {/* Category Title */}
                      <div className="mb-5 sm:mb-6">
                        <h3 className="text-lg sm:text-xl font-semibold mb-2">
                          {category}
                        </h3>
                        <div className="h-0.5 w-12 bg-primary rounded-full" />
                      </div>

                      {/* Skills Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                        {categorySkills.map((skill: any, idx: number) => (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, scale: 0.94 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{
                              delay: Math.min(idx * 0.02, 0.2),
                              duration: 0.25,
                              ease: "easeOut",
                            }}
                            whileHover={{ scale: 1.06, y: -2 }}
                            className="group"
                          >
                            <div className="bg-background/50 backdrop-blur-sm border border-border/50 rounded-xl p-3 flex flex-col items-center gap-2 hover:shadow-md hover:border-primary/50 hover:bg-background transition-all duration-200 cursor-pointer">
                              {/* Skill Icon */}
                              <div className="w-12 h-12 relative flex items-center justify-center">
                                <Image
                                  src={skill.icon}
                                  alt={skill.name}
                                  width={48}
                                  height={48}
                                  style={{ width: "auto", height: "auto" }}
                                  className="max-w-[44px] max-h-[44px] object-contain group-hover:scale-110 transition-transform duration-200"
                                />
                              </div>

                              {/* Skill Name */}
                              <span className="text-xs font-medium text-center text-muted-foreground group-hover:text-foreground transition-colors line-clamp-2 leading-tight">
                                {skill.name}
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </MagicCard>
                  </BlurFade>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="relative flex items-center justify-center py-20 lg:py-28 px-4 lg:px-8 bg-secondary/20"
        >
          <div className="hidden lg:block" aria-hidden="true">
            <ScrollVelocityRow
              baseVelocity={-0.5}
              className="absolute top-0 left-0 right-0 mb-16"
            >
              <div className="text-9xl font-bold opacity-50 whitespace-nowrap px-4 pb-16">
                FEATURED PROJECTS . FEATURED PROJECTS . FEATURED PROJECTS .
              </div>
            </ScrollVelocityRow>
          </div>

          <div className="w-full relative z-10 pt-16">
            <h2
              id="projects-heading"
              className="text-center mb-16 block lg:sr-only"
            >
              <AnimatedShinyText className="text-4xl md:text-5xl font-bold text-center">
                Featured Projects
              </AnimatedShinyText>
            </h2>

            <DraggableCardContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 max-w-[1600px] mx-auto px-4">
              {projects
                .filter((p) => p.featured)
                .sort((a, b) => a.priority - b.priority)
                .slice(0, 9)
                .map((project, idx) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    index={idx}
                    delay={0.1 + idx * 0.08}
                  />
                ))}
            </DraggableCardContainer>

            {/* View All Projects Button */}
            <BlurFade delay={0.5} inView>
              <div className="flex justify-center mt-12">
                <Link href="/projects">
                  <InteractiveHoverButton className="text-base">
                    View All Projects ({projects.length})
                  </InteractiveHoverButton>
                </Link>
              </div>
            </BlurFade>
          </div>
        </section>

        {/* Experience & Education Section */}
        <section
          id="experience"
          className="relative flex items-center justify-center py-20 lg:py-28 px-4 lg:px-8 overflow-hidden"
        >
          <Meteors number={20} />

          <div className="w-full relative z-10">
            <BlurFade delay={0.2} inView>
              <div className="text-center mb-16">
                <AnimatedShinyText className="text-4xl md:text-5xl font-bold text-center mb-16">
                  Professional Journey
                </AnimatedShinyText>
              </div>
            </BlurFade>

            <div className="max-w-[1600px] mx-auto px-1 sm:px-4 space-y-8">
              <VerticalTimeline>
                {experiences.map((exp: any, index: number) => (
                  <VerticalTimelineElement
                    key={`${exp.company}-${exp.duration}`}
                    className="vertical-timeline-element--work"
                    position={index % 2 === 0 ? "left" : "right"}
                    contentStyle={{
                      background: "var(--card)",
                      color: "var(--card-foreground)",
                      border: "2px solid var(--primary)",
                      borderRadius: "12px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    contentArrowStyle={{
                      borderRight: "7px solid var(--primary)",
                    }}
                    iconStyle={{
                      background: "var(--primary)",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    icon={
                      <Image
                        src={exp.icon}
                        alt={exp.title}
                        width={40}
                        height={40}
                        style={{ width: "auto", height: "auto" }}
                        className="max-w-[32px] max-h-[32px] object-contain rounded-full"
                      />
                    }
                  >
                    <ExperienceItem
                      title={exp.title}
                      company={exp.company}
                      period={exp.duration}
                      description={exp.description}
                      achievements={exp.achievements}
                      technologies={exp.technologies}
                    />
                  </VerticalTimelineElement>
                ))}
              </VerticalTimeline>
            </div>

            {/* Education & Services */}
            <div className="max-w-[1600px] mx-auto mt-16 grid lg:grid-cols-2 gap-6 sm:gap-8 px-1 sm:px-4">
              <div className="rounded-2xl border border-border/60 bg-card/70 p-6 md:p-8 space-y-6 shadow-sm">
                <div>
                  <h3 className="text-2xl font-bold mb-1">Education</h3>
                  <p className="text-sm text-muted-foreground">
                    Academic foundation in computer science.
                  </p>
                </div>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="p-4 rounded-xl border border-border/50 bg-background/60 hover:border-primary/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <h4 className="font-semibold">{edu.degree}</h4>
                        <p className="text-sm text-muted-foreground">
                          {edu.institution}
                        </p>
                      </div>
                      <span className="text-xs font-mono font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full shrink-0 self-start sm:self-center">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-border/60 bg-card/70 p-6 md:p-8 space-y-6 shadow-sm">
                <div>
                  <h3 className="text-2xl font-bold mb-1">How I Can Contribute</h3>
                  <p className="text-sm text-muted-foreground">
                    Core engineering services from architecture to store release.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {services.map((service) => (
                    <div
                      key={service.title}
                      className="p-4 rounded-xl border border-border/50 bg-background/60 hover:border-primary/40 transition-colors space-y-1.5"
                    >
                      <h4 className="font-semibold text-sm">{service.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <Contact />

        {/* Footer */}
        <Footer />
      </main>
    </>
  );
}
// Experience Item Component
function ExperienceItem({
  title,
  company,
  period,
  description,
  achievements,
  technologies,
}: {
  title: string;
  company: string;
  period: string;
  description: string;
  achievements?: string[];
  technologies?: string[];
}) {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <motion.div
      className="bg-card border border-border rounded-lg p-6 cursor-pointer "
      onClick={() => setExpanded(!expanded)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="text-primary">{company}</p>
        </div>
        <span className="text-sm text-muted-foreground">{period}</span>
      </div>
      <p className="text-muted-foreground mb-4">{description}</p>

      {achievements && achievements.length > 0 && (
        <ul className="list-disc list-inside space-y-1 mb-4 text-sm text-muted-foreground">
          {achievements.slice(0, 3).map((achievement: string, idx: number) => (
            <li key={idx}>{achievement}</li>
          ))}
        </ul>
      )}

      {technologies && technologies.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.slice(0, 8).map((tech: string, idx: number) => (
            <span key={idx} className="px-2 py-1 bg-primary/10 rounded text-xs">
              {tech}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
