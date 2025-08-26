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
					<button
						type="button"
						onClick={() => scrollToSection(aboutRef)}
						className={`cursor-pointer transition-colors duration-200 px-1 py-0.4 ${
							activeSection === "about" ? "bg-[var(--highlight)] text-[var(--foreground)]" : "text-[var(--nav-inactive)]"
						}`}
					>
						About Me
					</button>

					<button
						type="button"
						onClick={() => scrollToSection(projectsRef)}
						className={`cursor-pointer transition-colors duration-200 px-1 py-0.4 ${
							activeSection === "projects" ? "bg-[var(--highlight)] text-[var(--foreground)]" : "text-[var(--nav-inactive)]"
						}`}
					>
						My Projects
					</button>
						
					<button
						type="button"
						onClick={() => scrollToSection(contactRef)}
						className={`cursor-pointer transition-colors duration-200 px-2 py-0.4 ${
							activeSection === "contact" ? "bg-[var(--highlight)] text-[var(--foreground)]" : "text-[var(--nav-inactive)]"
						}`}
					>
						Contact Me
					</button>
				</div>
			</nav>

			{/* Page Content */}
			<main className="ml-72 flex-1">
				<section id="about" ref={aboutRef} className="h-screen flex flex-col items-center justify-center text-center">
					<h1 className="text-4xl">Christopher Wright</h1>
					<h2 className="text-2xl text-[var(--subhead)]">Applied AI Specialist</h2>
					<br></br>
					<p className="ml-10 mr-10 text-left">Building the skills to turn AI from algorithms into change in your community.</p>
				</section>

				<section id="projects" ref={projectsRef} className="h-screen flex flex-col items-center justify-center text-center">
					<h1 className="text-4xl">Projects</h1>
					<br></br>
					<p>Updating soon...</p>
				</section>

				<section id="contact" ref={contactRef} className="h-screen flex flex-col items-center justify-center text-center">
					<h1 className="text-4xl">Contact</h1>
					<br></br>
					<p><a href="mailto:jpchriswright@icloud.com">Let's talk!</a></p>
				</section>
			</main>
		</div>
	);
}