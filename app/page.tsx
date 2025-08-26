"use client";
import { useRef, useState, useEffect, type RefObject } from "react";

export default function Home() {
  const aboutRef = useRef<HTMLDivElement | null>(null);
  const projectsRef = useRef<HTMLDivElement | null>(null);
  const contactRef = useRef<HTMLDivElement | null>(null);

  const [activeSection, setActiveSection] = useState<string>("about");

  const sections: {id: string; ref: RefObject<HTMLDivElement> }[] = [
    { id: "about", ref: aboutRef },
    { id: "projects", ref: projectsRef },
    { id: "contact", ref: contactRef },
  ];

  const scrollToSection = (ref: RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((section) => {
      if (section.ref.current) observer.observe(section.ref.current);
    });

    return () => {
      sections.forEach((section) => {
        if (section.ref.current) observer.unobserve(section.ref.current);
      });
    };
  }, [sections]);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <nav className="w-48 fixed h-screen p-6 ml-12 flex flex-col items-center justify-center">
        <div className="flex flex-col w-48 h-60 p-6 space-y-8 items-center justify-center shadow-md">
          {/* <button onClick={() => scrollToSection(aboutRef)} className="cursor-pointer">About Me</button>
          <button onClick={() => scrollToSection(projectsRef)} className="cursor-pointer">My Projects</button>
          <button onClick={() => scrollToSection(contactRef)} className="cursor-pointer">Contact Me</button> */}
          <button
            type="button"
            onClick={() => scrollToSection(aboutRef)}
            className={`cursor-pointer transition-colors duration-200 ${
              activeSection === "about" ? "text-yellow-400 font-bold" : "text-white"
            }`}>About Me</button>
          <button
            type="button"
            onClick={() => scrollToSection(projectsRef)}
            className={`cursor-pointer transition-colors duration-200 ${
              activeSection === "projects" ? "text-yellow-400 font-bold" : "text-white"
            }`}>My Projects</button>
          <button
            type="button"
            onClick={() => scrollToSection(contactRef)}
            className={`cursor-pointer transition-colors duration-200 ${
              activeSection === "contact" ? "text-yellow-400 font-bold" : "text-white"
            }`}>Contact Me</button>
        </div>
      </nav>

      {/* Page Content */}
      <main className="ml-72 flex-1">
        <section ref={aboutRef} className="h-screen flex items-center justify-center">
          <h1 className="text-4xl">About Me</h1>
        </section>

        <section ref={projectsRef} className="h-screen flex items-center justify-center">
          <h1 className="text-4xl">Projects</h1>
        </section>

        <section ref={contactRef} className="h-screen flex items-center justify-center">
          <h1 className="text-4xl">Contact</h1>
        </section>
      </main>
    </div>
  );
}