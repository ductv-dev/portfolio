"use client";

import { Logo } from "@/components/logo";
import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

// Phones only have room for the two links that matter most
const MOBILE_LINKS = ["#projects", "#contact"];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // The section crossing the middle of the screen is the active one
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) setActive(href);
          else setActive((current) => (current === href ? "" : current));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    DATA.navbar.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled ? "border-border bg-background/85 backdrop-blur-md" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-2.5 font-semibold">
          <Logo />
          ductv.dev
        </a>
        <nav aria-label="Main" className="flex items-center gap-1">
          {DATA.navbar.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "location" : undefined}
              className={cn(
                "relative px-3 py-2 text-sm font-medium transition-colors sm:px-4",
                active === href
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
                !MOBILE_LINKS.includes(href) && "hidden md:block",
              )}
            >
              {active === href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{label}</span>
            </a>
          ))}
          <ModeToggle className="ml-1 size-10 p-2.5 text-muted-foreground transition-colors hover:text-foreground" />
        </nav>
      </div>
    </header>
  );
}
