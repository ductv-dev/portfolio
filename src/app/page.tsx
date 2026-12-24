import ContactSection from "@/components/section/contact-section";
import HeroSection from "@/components/section/hero-section";
import ProjectsSection from "@/components/section/projects-section";
import ServicesSection from "@/components/section/services-section";
import SkillsSection from "@/components/section/skills-section";
import WorkSection from "@/components/section/work-section";

export default function Page() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <WorkSection />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}
