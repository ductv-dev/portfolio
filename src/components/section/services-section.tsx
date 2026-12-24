"use client";

import { Reveal } from "@/components/reveal";
import { SystemDiagram, type DiagramId } from "@/components/system-diagram";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useState } from "react";

export default function ServicesSection() {
  const [active, setActive] = useState<DiagramId>("landing");

  return (
    <section id="services" className="scroll-mt-16 border-t py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">What I build</h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            {DATA.summary}
          </p>
        </Reveal>
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <Reveal className="order-2 flex flex-col gap-2 lg:order-1">
            {DATA.services.map((service) => {
              const selected = service.id === active;
              return (
                <div key={service.id} className="relative">
                  {selected && (
                    <motion.div
                      layoutId="service-highlight"
                      className="absolute inset-0 border border-primary/50 bg-accent"
                      transition={{ type: "spring", stiffness: 300, damping: 32 }}
                    />
                  )}
                  <button
                    type="button"
                    aria-expanded={selected}
                    aria-controls={`service-${service.id}`}
                    onClick={() => setActive(service.id)}
                    className={cn(
                      "relative w-full px-6 py-4 text-left text-xl font-semibold transition-colors sm:text-2xl",
                      !selected && "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {service.title}
                  </button>
                  <div
                    id={`service-${service.id}`}
                    className={cn(
                      "relative grid transition-[grid-template-rows,opacity] duration-500 ease-out",
                      selected
                        ? "grid-rows-[1fr] opacity-100"
                        : "invisible grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-6">
                        <p className="text-pretty leading-relaxed text-foreground/85">
                          {service.description}
                        </p>
                        <p className="mt-4 text-sm font-medium">{service.stack.join(", ")}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{service.example}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
          <Reveal delay={0.1} className="order-1 border bg-card p-3 sm:p-6 lg:order-2">
            <SystemDiagram id={active} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
