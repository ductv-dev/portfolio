/* eslint-disable @next/next/no-img-element */
"use client";

import { Reveal } from "@/components/reveal";
import { DATA } from "@/data/resume";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

function CompanyLogo({ src, name }: { src: string; name: string }) {
  return (
    <div className="absolute left-0 top-0 flex size-12 items-center justify-center overflow-hidden border bg-white p-1.5 text-lg font-bold text-[#0c1512]">
      {src ? <img src={src} alt="" className="size-full object-contain" /> : name.charAt(0)}
    </div>
  );
}

export default function WorkSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <section id="work" className="scroll-mt-16 border-t py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl lg:sticky lg:top-28">
            Experience
          </h2>
        </Reveal>
        <div ref={ref} className="relative">
          <div className="absolute bottom-0 left-[23px] top-0 w-0.5 bg-border" aria-hidden />
          <motion.div
            className="absolute bottom-0 left-[23px] top-0 w-0.5 origin-top bg-primary"
            style={{ scaleY }}
            aria-hidden
          />
          <ol className="space-y-12">
            {DATA.work.map((work) => (
              <li key={work.company}>
                <Reveal className="relative pl-[4.5rem]">
                  <CompanyLogo src={work.logoUrl} name={work.company} />
                  <h3 className="text-xl font-bold">
                    {work.href ? (
                      <a
                        href={work.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline-offset-4 hover:underline"
                      >
                        {work.company}
                      </a>
                    ) : (
                      work.company
                    )}
                  </h3>
                  <p className="mt-1 text-muted-foreground">
                    {work.title}, {work.start} to {work.end ?? "present"}
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-4 leading-relaxed marker:text-accent-foreground">
                    {work.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
            {DATA.education.map((education) => (
              <li key={education.school}>
                <Reveal className="relative pl-[4.5rem]">
                  <CompanyLogo src={education.logoUrl} name={education.school} />
                  <h3 className="text-xl font-bold">
                    <a
                      href={education.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:underline"
                    >
                      {education.school}
                    </a>
                  </h3>
                  <p className="mt-1 text-muted-foreground">
                    {education.degree}, {education.start} to {education.end}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
