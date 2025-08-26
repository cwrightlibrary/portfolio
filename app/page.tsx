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
					const id = entry.target.id;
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
		<div className="flex flex-col md:flex-row min-h-screen">
			{/* Sidebar (desktop) / Top Nav (mobile) */}
			<nav className="w-full md:w-48 fixed md:fixed md:h-screen p-4 md:p-6 md:ml-12 flex md:flex-col items-center justify-center bg-[var(--background)]">
				<div className="flex flex-row md:flex-col w-full py-5 md:w-48 md:h-60 space-x-4 md:space-x-0 md:space-y-8 items-center justify-center shadow-md">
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
			<main className="flex-1 md:ml-72 mt-16 md:mt-0">
				<section
					id="about"
					ref={aboutRef}
					className="h-screen flex flex-col items-center justify-center text-center px-4"
				>
					<h1 className="text-4xl">Christopher Wright</h1>
					<h2 className="text-2xl text-[var(--subhead)]">
						Applied AI Specialist
					</h2>
					<br />
					<p className="text-left max-w-xl">
						Building the skills to turn AI from algorithms into change in your
						community.
					</p>
				</section>

				<section
					id="projects"
					ref={projectsRef}
					className="h-screen flex flex-col items-center justify-center text-center px-4"
				>
					<h1 className="text-4xl">Projects</h1>
					<br />
					<p>Updating soon...</p>
				</section>

				<section
					id="contact"
					ref={contactRef}
					className="h-screen flex flex-col items-center justify-center text-center px-4"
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
