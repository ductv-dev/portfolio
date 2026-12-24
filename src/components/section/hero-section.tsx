import { PillField } from "@/components/pill-field";
import { DATA } from "@/data/resume";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="top" className="relative flex min-h-svh items-end overflow-hidden">
      <PillField className="[mask-image:linear-gradient(to_top,transparent_8%,rgba(0,0,0,0.25)_45%,black_85%)] lg:[mask-image:linear-gradient(to_right,rgba(0,0,0,0.12)_35%,black_80%)]" />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-32 sm:px-8 sm:pb-24">
        <p className="animate-fade-in text-lg font-medium text-accent-foreground">
          {DATA.name}, software engineer in Da Nang
        </p>
        <h1 className="mt-5 max-w-4xl text-[2.6rem] font-bold leading-[1.06] tracking-[-0.025em] sm:text-6xl lg:text-7xl">
          {DATA.hook.split(" ").map((word, index) => (
            <span key={index}>
              {/* The padding keeps descenders inside the clipping box */}
              <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
                <span
                  className="inline-block animate-rise-in"
                  style={{ animationDelay: `${0.1 + index * 0.06}s` }}
                >
                  {word}
                </span>
              </span>{" "}
            </span>
          ))}
        </h1>
        <p
          className="mt-7 max-w-xl animate-fade-in text-pretty text-lg leading-relaxed text-muted-foreground"
          style={{ animationDelay: "0.6s" }}
        >
          {DATA.description}
        </p>
        <div
          className="mt-9 flex animate-fade-in flex-wrap gap-3"
          style={{ animationDelay: "0.75s" }}
        >
          <a
            href={DATA.contact.social.Email.url}
            className="group inline-flex h-12 items-center gap-2 bg-primary px-6 font-semibold text-primary-foreground transition-transform active:scale-95"
          >
            Hire me
            <ArrowUpRight
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
          <a
            href="#projects"
            className="group inline-flex h-12 items-center gap-2 border border-input bg-background/70 px-6 font-semibold transition-colors hover:border-primary active:scale-95"
          >
            See my work
            <ArrowDown
              className="size-4 transition-transform group-hover:translate-y-0.5"
              aria-hidden
            />
          </a>
        </div>
      </div>
    </section>
  );
}
