import React, { useEffect, useState } from "react";
import { Header } from "./components/Header.jsx";
import { ProjectModal } from "./components/ProjectModal.jsx";
import {
  AboutSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  Footer,
  HeroSection,
  MarqueeDivider,
  ProjectsSection,
  SkillsSection,
} from "./components/Sections.jsx";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const sections = document.querySelectorAll("main section[id]");
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header activeSection={activeSection} />
      <main id="main-content">
        <HeroSection />
        <MarqueeDivider />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
