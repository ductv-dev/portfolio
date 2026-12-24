"use client";

import { Reveal } from "@/components/reveal";
import { DATA } from "@/data/resume";
import { motion } from "motion/react";

export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-16 border-t py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Tools I work with</h2>
        </Reveal>
        <div className="mt-12 space-y-8">
          {DATA.skills.map((skill) => (
            <div key={skill.group} className="grid gap-4 lg:grid-cols-[1fr_2fr] lg:gap-12">
              <h3 className="pt-2 text-lg font-semibold text-muted-foreground">{skill.group}</h3>
              <motion.ul
                className="flex flex-wrap gap-2.5"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                transition={{ staggerChildren: 0.04 }}
              >
                {skill.items.map((item) => (
                  <motion.li
                    key={item.name}
                    // Chips slide in along the slant of the logo
                    variants={{
                      hidden: { opacity: 0, x: -14, y: 28 },
                      visible: { opacity: 1, x: 0, y: 0 },
                    }}
                    whileHover={{ x: 3, y: -6 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    className="flex h-12 items-center gap-2.5 border bg-card px-5 font-medium transition-colors hover:border-primary"
                  >
                    {"icon" in item && <item.icon className="size-5 object-contain" />}
                    {item.name}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
