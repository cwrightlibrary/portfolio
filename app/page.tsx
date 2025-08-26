"use client";

import { useRef, useState, useEffect } from "react";

export default function Home() {
	const aboutRef = useRef<HTMLDivElement | null>(null);
	const projectsRef = useRef<HTMLDivElement | null>(null);
	const contactRef = useRef<HTMLDivElement | null>(null);

	const [activeSection, setActiveSection] = useState<string>("about");

	const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
		ref.current?.scrollIntoView({ behavior: "smooth" });
	};

	useEffect(() => {
  if (!aboutRef.current && !projectsRef.current && !contactRef.current) return;

  const sections: React.RefObject<HTMLDivElement | null>[] = [
		aboutRef,
		projectsRef,
		contactRef,
	];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.id; // entry.target is Element, but id exists
        if (entry.isIntersecting && id) {
          setActiveSection(id);
        }
      });
    },
    { threshold: 0.5 }
  );

  sections.forEach((sectionRef) => {
    if (sectionRef.current) observer.observe(sectionRef.current);
  });

  return () => {
    sections.forEach((sectionRef) => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    });
  };
}, [aboutRef, projectsRef, contactRef]);


	return (
		<div className="flex min-h-screen">
			{/* Sidebar */}
			<nav className="w-48 fixed h-screen p-6 ml-12 flex flex-col items-center justify-center">
				<div className="flex flex-col w-48 h-60 p-6 space-y-8 items-center justify-center shadow-md">
					<button
						type="button"
						onClick={() => scrollToSection(aboutRef)}
						className={`cursor-pointer transition-colors duration-200 px-1 py-0.4 ${
							activeSection === "about"
								? "bg-[var(--highlight)] text-[var(--foreground)]"
								: "text-[var(--nav-inactive)]"
						}`}
					>
						About Me
					</button>

					<button
						type="button"
						onClick={() => scrollToSection(projectsRef)}
						className={`cursor-pointer transition-colors duration-200 px-1 py-0.4 ${
							activeSection === "projects"
								? "bg-[var(--highlight)] text-[var(--foreground)]"
								: "text-[var(--nav-inactive)]"
						}`}
					>
						My Projects
					</button>

					<button
						type="button"
						onClick={() => scrollToSection(contactRef)}
						className={`cursor-pointer transition-colors duration-200 px-2 py-0.4 ${
							activeSection === "contact"
								? "bg-[var(--highlight)] text-[var(--foreground)]"
								: "text-[var(--nav-inactive)]"
						}`}
					>
						Contact Me
					</button>
				</div>
			</nav>

			{/* Page Content */}
			<main className="ml-72 flex-1">
				<section
					id="about"
					ref={aboutRef}
					className="h-screen flex flex-col items-center justify-center text-center"
				>
					<h1 className="text-4xl">Christopher Wright</h1>
					<h2 className="text-2xl text-[var(--subhead)]">
						Applied AI Specialist
					</h2>
					<br />
					<p className="ml-10 mr-10 text-left">
						Building the skills to turn AI from algorithms into change in your
						community.
					</p>
				</section>

				<section
					id="projects"
					ref={projectsRef}
					className="h-screen flex flex-col items-center justify-center text-center"
				>
					<h1 className="text-4xl">Projects</h1>
					<br />
					<p>Updating soon...</p>
				</section>

				<section
					id="contact"
					ref={contactRef}
					className="h-screen flex flex-col items-center justify-center text-center"
				>
					<h1 className="text-4xl">Contact</h1>
					<br />
					<p>
						<a href="mailto:jpchriswright@icloud.com">Let&apos;s talk!</a>
					</p>
				</section>
			</main>
		</div>
	);
}
