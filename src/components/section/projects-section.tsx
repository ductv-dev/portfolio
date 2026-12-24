import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { DATA } from "@/data/resume";

export default function ProjectsSection() {
  const [featured, ...rest] = DATA.projects;

  return (
    <section id="projects" className="scroll-mt-16 border-t py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Selected projects</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Products I designed, built or helped ship, some of them in daily use by real businesses.
          </p>
        </Reveal>
        <Reveal className="mt-12">
          <ProjectCard project={featured} featured />
        </Reveal>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {rest.map((project, index) => (
            <Reveal
              key={project.title}
              delay={(index % 2) * 0.08}
              // An odd last card would leave a hole in the grid
              className={
                rest.length % 2 === 1 && index === rest.length - 1 ? "md:col-span-2" : undefined
              }
            >
              <ProjectCard
                project={project}
                featured={rest.length % 2 === 1 && index === rest.length - 1}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
