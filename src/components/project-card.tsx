/* eslint-disable @next/next/no-img-element */
"use client";

import { SpotlightCard } from "@/components/spotlight-card";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type Project = (typeof DATA.projects)[number];

/** Screenshot, or a muted video that loads and plays only while on screen. */
function ProjectMedia({ project, className }: { project: Project; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (inView && !reduceMotion) video.play().catch(() => {});
    else video.pause();
  }, [inView, reduceMotion]);

  const mediaClass = cn(
    "size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]",
    className,
  );

  return project.video ? (
    <video
      ref={ref}
      src={project.video}
      poster={project.image}
      preload="none"
      loop
      muted
      playsInline
      aria-label={`${project.title} demo`}
      className={mediaClass}
    />
  ) : (
    <img
      src={project.image}
      alt={`${project.title} screenshot`}
      loading="lazy"
      className={mediaClass}
    />
  );
}

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <SpotlightCard
      tilt={featured ? 4 : 0}
      className={cn("flex flex-col", featured && "lg:grid lg:grid-cols-[1fr_1.25fr]")}
    >
      <div
        className={cn(
          "overflow-hidden border-b bg-muted",
          featured
            ? "aspect-[9/5] lg:order-2 lg:flex lg:aspect-auto lg:items-center lg:border-b-0 lg:border-l lg:bg-accent lg:p-8"
            : "aspect-[16/9]",
        )}
      >
        <ProjectMedia project={project} className={featured ? "lg:h-auto" : undefined} />
      </div>
      <div className={cn("flex flex-1 flex-col p-6", featured && "sm:p-9")}>
        <h3 className={cn("font-bold tracking-tight", featured ? "text-3xl sm:text-4xl" : "text-2xl")}>
          {project.title}
        </h3>
        <p className="mt-1 font-medium text-accent-foreground">{project.tagline}</p>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        {"highlights" in project && (
          <ul className="mt-5 space-y-3">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 leading-relaxed">
                <span
                  className="mt-[0.4em] h-3.5 w-1.5 shrink-0 rotate-[26deg] rounded-full bg-pill"
                  aria-hidden
                />
                {highlight}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto pt-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.technologies.join(", ")}
          </p>
          <div className="relative z-10 mt-5 flex flex-wrap items-center gap-2">
            {project.links.map((link) => (
              <a
                key={link.type}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title}: ${link.type}`}
                className="inline-flex h-10 items-center gap-2 border border-input bg-background px-4 text-sm font-semibold transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                {link.icon}
                {link.type}
              </a>
            ))}
            <span className="ml-auto text-sm text-muted-foreground">{project.dates}</span>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
