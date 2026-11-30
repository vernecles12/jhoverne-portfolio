"use client";

import { useEffect, useState, type FormEvent } from "react";
import { caseStudyProjects } from "./case-studies/projects";
import { useThemePreference, type ThemePreference } from "./theme-preference";

const skillGroups = [
	{
		number: "01",
		title: "Web development",
		description: "Core front-end technologies for building and styling web experiences.",
		tags: ["HTML", "CSS", "JavaScript"],
	},
	{
		number: "02",
		title: "Programming & databases",
		description: "Programming languages and database fundamentals used in coursework and projects.",
		tags: ["PHP", "MySQL", "Python"],
	},
	{
		number: "03",
		title: "Design & content tools",
		description: "Interface design and content management tools used in personal projects.",
		tags: ["Figma", "WordPress"],
	},
	{
		number: "04",
		title: "Computer & productivity tools",
		description: "Productivity software for documents, spreadsheets, and presentations.",
		tags: ["Word", "Excel", "PowerPoint"],
	},
	{
		number: "05",
		title: "Tools & platforms",
		description: "Tools I use to build, collaborate, manage packages, and deploy web projects.",
		tags: ["Git", "Visual Studio Code", "GitHub", "npm", "Vercel"],
	},
	{
		number: "06",
		title: "AI workflows & tools",
		description: "AI coding tools that support research, implementation, and everyday development workflows.",
		tags: ["Codex", "GitHub Copilot", "Claude Code"],
	},
];

function SkillGroupIcon({ number }: { number: string }) {
	return (
		<svg aria-hidden="true" viewBox="0 0 24 24" className="skill-category-icon">
			{number === "01" && <><path d="m8 6-5 6 5 6M16 6l5 6-5 6" /><path d="m14 4-4 16" /></>}
			{number === "02" && <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>}
			{number === "03" && <><path d="m14 4 6 6-9 10-7 1 1-7z" /><path d="m12 6 6 6M5 18l4 1" /></>}
			{number === "04" && <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>}
			{number === "05" && <><path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5" /></>}
			{number === "06" && <><path d="m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" /></>}
		</svg>
	);
}

function SkillLogo({ name }: { name: string }) {
	switch (name) {
		case "HTML":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><path fill="#e34f26" d="M7 3h26l-2.4 29L20 37 9.4 32z" /><path fill="#f06529" d="M20 6h10l-2 23-8 3z" /><path fill="#fff" d="M13 11h14l-.4 3.5H16.8l.4 3h9.1l-.9 9.2-5.4 1.8-5.4-1.8-.4-4.2h3.6l.2 1.8 2 .7 2-.7.3-3.3h-9z" /></svg>;
		case "CSS":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><path fill="#1572b6" d="M7 3h26l-2.4 29L20 37 9.4 32z" /><path fill="#33a9dc" d="M20 6h10l-2 23-8 3z" /><path fill="#fff" d="M13 11h14l-.4 3.5H16.8l.3 2.5h9.2l-1 9.7-5.3 1.8-5.4-1.8-.4-4.3h3.6l.2 2 2 .7 2-.7.3-3.8h-9z" /></svg>;
		case "JavaScript":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><rect x="4" y="4" width="32" height="32" rx="3" fill="#f7df1e" /><text x="10" y="29" fill="#161616" fontSize="17" fontWeight="800" fontFamily="Arial, sans-serif">JS</text></svg>;
		case "PHP":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><ellipse cx="20" cy="20" rx="18" ry="11" fill="#777bb3" /><text x="7" y="23" fill="#fff" fontSize="10" fontWeight="700" fontFamily="Arial, sans-serif">php</text></svg>;
		case "MySQL":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><path fill="#00758f" d="M4 25c4-7 10-11 17-9 4 1 4 5 8 5 3 0 5-3 7-7 1 6-1 12-6 14-4 2-8-1-12-1-5 0-9 2-14 5 3-4 4-6 0-7z" /><path fill="none" stroke="#f29111" strokeWidth="2" d="M18 18c2-5 6-7 11-7" /><circle cx="29" cy="12" r="1.3" fill="#f29111" /></svg>;
		case "Python":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><path fill="#3776ab" d="M19 4c-8 0-8 3-8 8v5h11v2H7c-4 0-5 4-5 8s2 7 6 7h4v-6c0-4 3-7 7-7h8c3 0 5-2 5-5v-5c0-5-4-7-13-7zm-4 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" /><path fill="#ffd43b" d="M21 36c8 0 8-3 8-8v-5H18v-2h15c4 0 5-4 5-8s-2-7-6-7h-4v6c0 4-3 7-7 7h-8c-3 0-5 2-5 5v5c0 5 4 7 13 7zm4-5a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" /></svg>;
		case "Figma":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><path fill="#f24e1e" d="M12 4h8v10h-8a5 5 0 0 1 0-10z" /><path fill="#ff7262" d="M20 4h8a5 5 0 0 1 0 10h-8z" /><path fill="#a259ff" d="M12 14h8v10h-8a5 5 0 0 1 0-10z" /><circle cx="25" cy="19" r="5" fill="#1abcfe" /><path fill="#0acf83" d="M12 24h8v6a5 5 0 1 1-8-4z" /></svg>;
		case "WordPress":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><circle cx="20" cy="20" r="18" fill="#21759b" /><text x="8" y="28" fill="#fff" fontSize="24" fontWeight="700" fontFamily="Georgia, serif">W</text></svg>;
		case "Word":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><path fill="#185abd" d="M7 5h23a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H7z" /><path fill="#2b7cd3" d="M6 10h13v20H6a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z" /><text x="6" y="25" fill="#fff" fontSize="15" fontWeight="700" fontFamily="Arial, sans-serif">W</text></svg>;
		case "Excel":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><path fill="#107c41" d="M7 5h23a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H7z" /><path fill="#21a366" d="M6 10h13v20H6a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z" /><text x="6" y="25" fill="#fff" fontSize="15" fontWeight="700" fontFamily="Arial, sans-serif">X</text></svg>;
		case "PowerPoint":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><path fill="#c43e1c" d="M7 5h23a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H7z" /><circle cx="19" cy="20" r="10" fill="#ed6c47" /><text x="15" y="25" fill="#fff" fontSize="14" fontWeight="700" fontFamily="Arial, sans-serif">P</text></svg>;
		case "Git":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo" fill="none" stroke="#f05032" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 10v20m0-10 16-10m-16 10 16 10" /><circle cx="12" cy="10" r="3.5" fill="#f05032" /><circle cx="28" cy="10" r="3.5" fill="#f05032" /><circle cx="12" cy="30" r="3.5" fill="#f05032" /><circle cx="28" cy="30" r="3.5" fill="#f05032" /></svg>;
		case "Visual Studio Code":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><path fill="#007acc" d="m29 4 7 3v26l-7 3-17-13-5 4-4-3v-4l9-7L4 9V6l4-3 4 4z" /><path fill="#29b6f6" d="m12 15 14-9v28l-14-9-5 4-4-3v-4l9-7-9-7V5l4-2z" /><path fill="#0065a9" d="m12 15 14 5-14 5-5 4-4-3v-4l9-7-9-7V5l4-2z" /></svg>;
		case "GitHub":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><circle cx="20" cy="20" r="17" fill="#f0f6fc" /><path fill="#161b22" d="M13 31c-5-2-7-6-7-11a14 14 0 0 1 28 0c0 6-3 10-8 12v-4c0-2-1-3-2-3 4 0 7-2 7-7 0-2-1-4-2-5 0-2 0-3-1-4-2 0-3 1-4 2-3-1-6-1-9 0-1-1-3-2-4-2-1 1-1 3-1 4-2 2-2 4-2 5 0 5 3 7 7 7-1 1-2 2-2 4v3z" /></svg>;
		case "npm":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><path fill="#cb3837" d="M3 9h34v22H20v-5h-5v5H3z" /><text x="7" y="23" fill="#fff" fontSize="12" fontWeight="700" fontFamily="Arial, sans-serif">npm</text></svg>;
		case "Vercel":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><path fill="#f6f7f3" d="M20 5 38 35H2z" /></svg>;
		case "Codex":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo" fill="none" stroke="#10a37f" strokeWidth="3" strokeLinecap="round"><circle cx="20" cy="20" r="14" /><path d="M26 12a10 10 0 1 0 0 16M20 7v6m0 14v6M7 20h6m14 0h6" /></svg>;
		case "GitHub Copilot":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo"><path fill="#d8dce8" d="M7 15a5 5 0 0 1 5-5h16a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5z" /><path fill="#242938" d="M12 18a4 4 0 0 1 8 0v3h-8zm10 0a4 4 0 0 1 8 0v3h-8z" /><path fill="#8f74ff" d="M6 12 10 5l5 4m19 3-4-7-5 4" /></svg>;
		case "Claude Code":
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo" fill="none" stroke="#d97757" strokeWidth="2.8" strokeLinecap="round"><path d="M20 4v9m0 14v9M4 20h9m14 0h9M8.7 8.7l6.4 6.4m9.8 9.8 6.4 6.4m0-22.6-6.4 6.4m-9.8 9.8-6.4 6.4" /><circle cx="20" cy="20" r="5" fill="#d97757" stroke="none" /></svg>;
		default:
			return <svg aria-hidden="true" viewBox="0 0 40 40" className="recruiter-skill-logo" fill="none" stroke="#d5d9e2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="20" cy="20" r="13" /><path d="M20 12v16m-8-8h16" /></svg>;
	}
}

const strengths = [
	"Willingness to learn",
	"Time management",
	"Communication skills",
	"Teamwork and collaboration",
	"Problem-solving",
	"Adaptability",
	"Responsible and hardworking",
];

const navItems = [
	{ label: "About", href: "#about" },
	{ label: "Skills", href: "#skills" },
	{ label: "Projects", href: "#projects" },
	{ label: "Education", href: "#education" },
	{ label: "Contact", href: "#contact" },
];

type ViewMode = "recruiter" | "portfolio";

function ArrowUpRight() {
	return (
		<svg aria-hidden="true" viewBox="0 0 20 20" className="arrow-icon">
			<path d="M5 15 15 5M6 5h9v9" />
		</svg>
	);
}

function BackToTopButton() {
	return (
		<button type="button" className="footer-back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
			<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M10 16V4m-5 5 5-5 5 5" /></svg>
			<span>Back to top</span>
		</button>
	);
}

type ProjectCategory = "All" | "Full Stack" | "UI Design" | "Thesis";

const projectCategories: ProjectCategory[] = ["All", "Full Stack", "UI Design", "Thesis"];

function getProjectCategory(kind: string): Exclude<ProjectCategory, "All"> {
	const normalizedKind = kind.toLowerCase();
	if (normalizedKind.includes("thesis")) return "Thesis";
	if (normalizedKind.includes("ui design")) return "UI Design";
	return "Full Stack";
}

function ProjectDirectory({ id, variant }: { id: string; variant: "portfolio" | "recruiter" }) {
	const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
	const projects = activeCategory === "All"
		? caseStudyProjects
		: caseStudyProjects.filter((project) => getProjectCategory(project.kind) === activeCategory);

	return (
		<section className={"project-directory project-directory-" + variant} id={id} aria-labelledby={id + "-title"}>
			<div className="project-directory-heading">
				<div>
					<p className="eyebrow">SELECT A PROJECT TYPE TO FILTER</p>
					<h2 id={id + "-title"}>All projects.</h2>
				</div>
				<p>Browse full-stack websites, interface design drafts, and thesis work together. Each project includes details, tools, and project images.</p>
			</div>
			<div className="project-filters" role="group" aria-label="Filter projects by type">
				{projectCategories.map((category) => (
					<button
						key={category}
						type="button"
						className={"project-filter" + (activeCategory === category ? " is-active" : "")}
						aria-pressed={activeCategory === category}
						onClick={() => setActiveCategory(category)}
					>
						{category === "All" ? "All projects" : category}
					</button>
				))}
			</div>
			<div className="project-directory-grid" aria-live="polite">
				{projects.map((project) => (
					<article className="project-directory-card" key={project.slug}>
						<div className="project-directory-image-wrap">
							<img
								src={project.screenshots?.[0]?.src ?? "/profile.jpg"}
								alt={project.screenshots?.[0]?.alt ?? project.title + " project preview"}
								width="1600"
								height="1200"
								loading="lazy"
							/>
						</div>
						<div className="project-directory-copy">
							<span className="project-directory-kind">{project.kind}</span>
							<h3>{project.title}</h3>
							<p>{project.intro}</p>
							<div className="project-directory-tech" aria-label="Technologies">
								{project.technologies.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}
							</div>
							<div className="project-directory-actions">
								<a href={"/case-studies/" + project.slug} className="project-directory-case-study">View Case Study <ArrowUpRight /></a>
								<a href={project.liveHref} target="_blank" rel="noreferrer" className="project-directory-live">{project.liveLabel} <ArrowUpRight /></a>
							</div>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}

function RecruiterViewIcon() {
	return (
		<svg aria-hidden="true" viewBox="0 0 20 20" className="view-mode-icon">
			<circle cx="10" cy="6.2" r="3.1" />
			<path d="M3.8 17c.45-3.2 2.7-5 6.2-5s5.75 1.8 6.2 5" />
		</svg>
	);
}

function PortfolioViewIcon() {
	return (
		<svg aria-hidden="true" viewBox="0 0 20 20" className="view-mode-icon">
			<rect x="2.8" y="2.8" width="6" height="6" rx="1" />
			<rect x="11.2" y="2.8" width="6" height="6" rx="1" />
			<rect x="2.8" y="11.2" width="6" height="6" rx="1" />
			<rect x="11.2" y="11.2" width="6" height="6" rx="1" />
		</svg>
	);
}

function ThemeToggle({ preference, onChange }: { preference: ThemePreference; onChange: (nextPreference: ThemePreference) => void }) {
	return (
		<div className="theme-toggle theme-preference-switch" role="group" aria-label="Color theme">
			{(["light", "dark", "system"] as const).map((option) => (
				<button
					key={option}
					type="button"
					className={`theme-preference-option${preference === option ? " is-active" : ""}`}
					aria-pressed={preference === option}
					onClick={() => onChange(option)}
				>
					{option[0].toUpperCase() + option.slice(1)}
				</button>
			))}
		</div>
	);
}

const socialProfiles = [
	{ name: "LinkedIn", href: "https://www.linkedin.com/in/jhoverne-morcilla-8b4588452/" },
	{ name: "Facebook", href: "https://www.facebook.com/profile.php?id=100091918256307" },
	{ name: "GitHub", href: "https://github.com/vernecles12" },
	{ name: "Instagram", href: "https://www.instagram.com/define.verne/?hl=en" },
];

function SocialIcon({ name }: { name: string }) {
	switch (name) {
		case "LinkedIn":
			return <svg aria-hidden="true" viewBox="0 0 24 24" className="social-icon"><path d="M5 9v10M5 5v.01M10 19v-6a4 4 0 0 1 8 0v6M10 10v9" /></svg>;
		case "Facebook":
			return <svg aria-hidden="true" viewBox="0 0 24 24" className="social-icon"><path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.5A22 22 0 0 0 15 1c-3 0-5 1.8-5 5v3H7v4h3v8" /></svg>;
		case "GitHub":
			return <svg aria-hidden="true" viewBox="0 0 24 24" className="social-icon"><path d="M9 19c-4 1-4-2-6-2m12 4v-3.1a2.7 2.7 0 0 0-.8-2.1c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.5 6.5 4.4 4.4 0 0 0 18.4 3S17.4 2.7 15 4.3a12 12 0 0 0-6 0C6.6 2.7 5.6 3 5.6 3a4.4 4.4 0 0 0-.1 3.5A4.7 4.7 0 0 0 4.2 9.8c0 4.7 2.8 5.7 5.5 6A2.7 2.7 0 0 0 9 18v3" /><path d="M9 21c-4 0-6-2-6-5" /></svg>;
		default:
			return <svg aria-hidden="true" viewBox="0 0 24 24" className="social-icon"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>;
	}
}

function SocialLinks({ variant }: { variant: "portfolio" | "recruiter" }) {
	return (
		<nav className={`social-links social-links-${variant}`} aria-label="Social profiles">
			{socialProfiles.map((profile) => (
				<a key={profile.name} href={profile.href} target="_blank" rel="noreferrer" aria-label={`Visit my ${profile.name} profile`}>
					<SocialIcon name={profile.name} />
					<span>{profile.name}</span>
					<ArrowUpRight />
				</a>
			))}
		</nav>
	);
}

function ContactForm({ variant }: { variant: "portfolio" | "recruiter" }) {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string; emailFallback?: boolean } | null>(null);

	async function sendMessage(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = event.currentTarget;
		const formData = new FormData(form);

		setIsSubmitting(true);
		setFeedback(null);

		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name: String(formData.get("name") ?? ""),
					email: String(formData.get("email") ?? ""),
					message: String(formData.get("message") ?? ""),
					website: String(formData.get("website") ?? ""),
				}),
			});
			const result = await response.json().catch(() => null) as { message?: string; error?: string } | null;

			if (!response.ok) {
				if (response.status === 503) {
					setFeedback({
						type: "error",
						message: "The contact form is temporarily unavailable.",
						emailFallback: true,
					});
					return;
				}
				throw new Error(result?.error ?? "Your message could not be sent. Please try again.");
			}

			setFeedback({ type: "success", message: result?.message ?? "Your message has been sent successfully." });
			form.reset();
		} catch (error) {
			setFeedback({
				type: "error",
				message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
			});
		} finally {
			setIsSubmitting(false);
		}
	}

	return (
		<form className={`contact-form contact-form-${variant}`} onSubmit={sendMessage}>
			<div className="contact-form-fields">
				<label>
					<span>Name</span>
					<input name="name" type="text" autoComplete="name" placeholder="Your name" maxLength={100} required />
				</label>
				<label>
					<span>Email</span>
					<input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required />
				</label>
			</div>
			<label className="contact-form-message">
				<span>Message</span>
				<textarea name="message" placeholder="Tell me about your project or idea" rows={6} maxLength={5000} required />
			</label>
			<input className="contact-form-honeypot" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
			<div className="contact-form-actions">
				<button type="submit" className="contact-form-submit" disabled={isSubmitting}>
					{isSubmitting ? "Sending..." : "Send message"}
				</button>
				{feedback && (
					<p className={`contact-form-feedback is-${feedback.type}`} role={feedback.type === "error" ? "alert" : "status"} aria-live="polite">
						{feedback.message}{feedback.emailFallback && <> <a href="mailto:vhaniemorcilla4785@gmail.com">Email me directly</a>.</>}
					</p>
				)}
			</div>
		</form>
	);
}
function ViewModeSwitcher({ view, onChange }: { view: ViewMode; onChange: (nextView: ViewMode) => void }) {
	return (
		<div className="view-mode-switch" role="group" aria-label="Choose a portfolio view">
			<button
				type="button"
				className={`view-mode-button ${view === "recruiter" ? "is-active" : ""}`}
				aria-pressed={view === "recruiter"}
				onClick={() => onChange("recruiter")}
			>
				<RecruiterViewIcon />
				Recruiter View
			</button>
			<button
				type="button"
				className={`view-mode-button ${view === "portfolio" ? "is-active" : ""}`}
				aria-pressed={view === "portfolio"}
				onClick={() => onChange("portfolio")}
			>
				<PortfolioViewIcon />
				Portfolio View
			</button>
		</div>
	);
}

export default function Home() {
	const [view, setView] = useState<ViewMode>("portfolio");
	const [themePreference, changeThemePreference, theme] = useThemePreference();
	const [showBackToTop, setShowBackToTop] = useState(false);
	useEffect(() => {
		const updateBackToTopVisibility = () => {
			const { scrollHeight } = document.documentElement;
			setShowBackToTop(window.scrollY + window.innerHeight >= scrollHeight - 56);
		};
		updateBackToTopVisibility();
		window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
		window.addEventListener("resize", updateBackToTopVisibility);
		return () => {
			window.removeEventListener("scroll", updateBackToTopVisibility);
			window.removeEventListener("resize", updateBackToTopVisibility);
		};
	}, []);

	const changeView = (nextView: ViewMode) => {
		setView(nextView);
		window.scrollTo(0, 0);
	};

	return (
		<main className="site-shell" data-theme={theme}>


			<div key={view} className={`view-stage view-stage-${view}`}>
				{view === "recruiter" ? (
					<RecruiterView view={view} onChangeView={changeView} onShowPortfolio={() => changeView("portfolio")} themePreference={themePreference} onChangeTheme={changeThemePreference} showBackToTop={showBackToTop} />
				) : (
					<PortfolioView view={view} onChangeView={changeView} themePreference={themePreference} onChangeTheme={changeThemePreference} showBackToTop={showBackToTop} />
				)}
			</div>
		</main>
	);
}

function RecruiterView({ view, onChangeView, onShowPortfolio, themePreference, onChangeTheme, showBackToTop }: { view: ViewMode; onChangeView: (nextView: ViewMode) => void; onShowPortfolio: () => void; themePreference: ThemePreference; onChangeTheme: (nextPreference: ThemePreference) => void; showBackToTop: boolean }) {
	return (
		<div className="recruiter-view">
			<header className="recruiter-header">
				<a className="brand" href="#recruiter-about" aria-label="Jhoverne Morcilla home">
					<span className="brand-mark">JM</span>
					<span className="brand-name">Jhoverne Morcilla</span>
				</a>
				<nav className="recruiter-nav" aria-label="Recruiter navigation">
					<a href="#recruiter-about">About</a>
					<a href="#recruiter-skills">Skills</a>
					<a href="#recruiter-projects">All Projects</a>
					<a href="#recruiter-education">Education</a>
					<a href="#recruiter-contact">Contact</a>
				</nav>
				<details className="recruiter-mobile-menu">
					<summary aria-label="Open recruiter navigation"><span /><span /></summary>
					<nav aria-label="Recruiter mobile navigation">
						<a href="#recruiter-about">About</a>
						<a href="#recruiter-skills">Skills</a>
						<a href="#recruiter-projects">All Projects</a>
						<a href="#recruiter-education">Education</a>
						<a href="#recruiter-contact">Contact</a>
						<ThemeToggle preference={themePreference} onChange={onChangeTheme} />
						<div className="mobile-menu-actions">
							<a className="header-cta" href="#recruiter-contact">Let&apos;s talk <ArrowUpRight /></a>
							<ViewModeSwitcher view={view} onChange={onChangeView} />
						</div>
					</nav>
				</details>
				<div className="header-actions">
					<ViewModeSwitcher view={view} onChange={onChangeView} />
					<a className="header-cta" href="#recruiter-contact">Let&apos;s talk <ArrowUpRight /></a>
					<ThemeToggle preference={themePreference} onChange={onChangeTheme} />
				</div>
			</header>


			<section className="recruiter-body section-wrap" aria-label="Recruiter information">
				<div className="recruiter-section-heading">
					<span className="section-index">PROFESSIONAL SUMMARY</span>
					<span className="section-rule" />
				</div>
				<div className="recruiter-summary-grid" id="recruiter-about">
					<div className="recruiter-summary-copy">
						<h2>Motivated to learn.<br /><em>Ready to contribute.</em></h2>
						<p>
							I am a Bachelor of Science in Information Technology student at
							the National College of Science and Technology. I am eager to apply
							what I have learned in programming, computer systems, and web
							development while gaining real-world industry experience.
						</p>
						<p>
							I value collaboration, take responsibility for my work, and approach
							new challenges with adaptability and a willingness to keep learning.
						</p>
					</div>
					<aside className="recruiter-quick-facts">
						<span>QUICK DETAILS</span>
						<div><small>PROGRAM</small><strong>BS Information Technology</strong></div>
						<div><small>SCHOOL</small><strong>National College of Science and Technology</strong></div>
						<div><small>STUDY PERIOD</small><strong>September 2023 – 2027</strong></div>
						<div><small>LOCATION</small><strong>Cavite, Philippines</strong></div>
					</aside>
				</div>

				<section className="recruiter-skills-panel recruiter-heading-spaced" id="recruiter-skills" aria-labelledby="recruiter-skills-title">
					<div className="recruiter-skills-inner">
						<div className="recruiter-skills-heading">
							<span className="recruiter-skills-eyebrow">TECHNICAL SKILLS</span>
							<h2 id="recruiter-skills-title">Technical range.</h2>
							<p>Tools and skills I have practiced through coursework and personal projects.</p>
						</div>
						<div className="recruiter-skill-rows">
							{skillGroups.map((group) => (
								<article className="recruiter-skill-row" key={group.number}>
									<div className="recruiter-skill-row-copy">
										<h3>{group.title}</h3>
										<p>{group.description}</p>
									</div>
									<div className="recruiter-skill-tools">
										{group.tags.map((tag) => (
											<div className="recruiter-skill-tool" key={tag}>
												<SkillLogo name={tag} />
												<span className="recruiter-skill-name">{tag}</span>
											</div>
										))}
									</div>
								</article>
							))}
						</div>
					</div>
				</section>
				<div className="recruiter-strengths">
					<strong>PERSONAL STRENGTHS</strong>
					<div>{strengths.map((strength) => <span key={strength}>{strength}</span>)}</div>
				</div>

				<ProjectDirectory variant="recruiter" id="recruiter-projects" />

				<div className="recruiter-section-heading recruiter-heading-spaced" id="recruiter-education">
					<span className="section-index">EDUCATION &amp; CERTIFICATE</span>
					<span className="section-rule" />
				</div>
				<div className="recruiter-education-grid">
					<article className="recruiter-education-card">
						<span>COLLEGE / PHILIPPINES</span>
						<div className="recruiter-ncst-mark">NCST</div>
						<h3>National College of Science and Technology</h3>
						<p>Bachelor of Science in Information Technology</p>
						<strong>September 2023 – 2027</strong>
					</article>
					<article className="recruiter-certificate-card">
						<img src="/javascript%20cert.png" alt="Introduction to JavaScript course certificate" />
						<div><span>SOLOLEARN / 20 JUNE 2024</span><h3>Introduction to JavaScript</h3></div>
					</article>
				</div>
			</section>

			<section className="recruiter-contact" id="recruiter-contact">
				<div className="recruiter-contact-inner">
					<div>
						<span className="recruiter-project-label">READY FOR THE NEXT LEARNING OPPORTUNITY</span>
						<h2>Let&apos;s connect.</h2>
					</div>
					<div className="recruiter-contact-actions">
						<a className="button button-primary" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=vhaniemorcilla4785%40gmail.com" target="_blank" rel="noreferrer">Email Jhoverne <ArrowUpRight /></a>
						<a className="recruiter-contact-detail" href="tel:+639197750461">+63 919 775 0461</a>
						<span className="recruiter-contact-detail">Cavite, Philippines</span>
						<SocialLinks variant="recruiter" />
					</div>
					<ContactForm variant="recruiter" />
				</div>
			</section>

			<footer className="site-footer recruiter-footer">
				<div className="footer-meta">
					<a className="footer-brand" href="#recruiter-about">JM<span>.</span></a>
					<span>&copy; {new Date().getFullYear()} Jhoverne Morcilla</span>
				</div>
				<div className="recruiter-footer-actions">
					<button type="button" className="recruiter-footer-switch" onClick={onShowPortfolio}>Switch to Portfolio View <ArrowUpRight /></button>
					{showBackToTop && <BackToTopButton />}
				</div>
			</footer>
		</div>
	);
}

function PortfolioView({ view, onChangeView, themePreference, onChangeTheme, showBackToTop }: { view: ViewMode; onChangeView: (nextView: ViewMode) => void; themePreference: ThemePreference; onChangeTheme: (nextPreference: ThemePreference) => void; showBackToTop: boolean }) {
	return (
		<div className="portfolio-view">
			<header className="site-header">
				<a className="brand" href="#home" aria-label="Jhoverne Morcilla home">
					<span className="brand-mark">JM</span>
					<span className="brand-name">Jhoverne Morcilla</span>
				</a>

				<nav className="desktop-nav" aria-label="Main navigation">
					{navItems.map((item) => (
						<a key={item.href} href={item.href}>
							{item.label}
						</a>
					))}
				</nav>

				<div className="header-actions">
					<ViewModeSwitcher view={view} onChange={onChangeView} />
					<a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight /></a>
					<ThemeToggle preference={themePreference} onChange={onChangeTheme} />
				</div>

				<details className="mobile-menu">
					<summary aria-label="Open navigation menu">
						<span />
						<span />
					</summary>
					<nav aria-label="Mobile navigation">
						{navItems.map((item) => (
							<a key={item.href} href={item.href}>
								{item.label}
							</a>
						))}
						<ThemeToggle preference={themePreference} onChange={onChangeTheme} />
						<div className="mobile-menu-actions">
							<a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight /></a>
							<ViewModeSwitcher view={view} onChange={onChangeView} />
						</div>
					</nav>
				</details>
			</header>

			<section className="hero" id="home">
				<div className="hero-grid" aria-hidden="true" />
				<div className="hero-content">
					<div className="availability">
						<span className="status-dot" /> OPEN TO OJT OPPORTUNITIES
					</div>
					<p className="hero-kicker">BS INFORMATION TECHNOLOGY STUDENT</p>
					<h1>
						Hello, I&apos;m
						<span>Jhoverne</span>
						<span className="name-line">
							Morcilla<span className="period">.</span>
						</span>
					</h1>
					<p className="hero-description">
						An aspiring IT professional ready to turn classroom knowledge into
						practical experience through an On-the-Job Training opportunity.
					</p>
					<div className="hero-actions">
						<a className="button button-primary" href="#contact">
							Get in touch <ArrowUpRight />
						</a>
							<a className="button button-secondary" href="/resume.pdf" target="_blank" rel="noreferrer">
								View resume <ArrowUpRight />
							</a>
					</div>
					<div className="hero-meta">
						<span>
							<span className="meta-label">BASED IN</span> Cavite, Philippines
						</span>
						<span className="meta-divider" />
						<span>
							<span className="meta-label">FOCUS</span> Web &amp; IT
						</span>
					</div>
				</div>

				<div className="hero-art" aria-label="Decorative initials JM and technology-themed graphic">
					<div className="orbit orbit-one" />
					<div className="orbit orbit-two" />
					<div className="orbit orbit-three" />
					<div className="art-cross cross-one" aria-hidden="true">
						<svg viewBox="0 0 32 32" focusable="false">
							<path d="M16 2.5 19.1 12.9 29.5 16l-10.4 3.1L16 29.5l-3.1-10.4L2.5 16l10.4-3.1L16 2.5Z" />
							<path d="m24 20 1.3 3.7L29 25l-3.7 1.3L24 30l-1.3-3.7L19 25l3.7-1.3L24 20Z" />
						</svg>
					</div>
					<div className="art-cross cross-two">+</div>
					<div className="art-card">
						<div className="art-card-top">
							<span>PERSONAL PORTFOLIO</span>
							<span>2026</span>
						</div>
						<img
							className="portrait"
							src="/jhoverne-portrait.jpg"
							width="330"
							height="275"
							loading="eager"
							fetchPriority="high"
							draggable="false"
							alt="Jhoverne Morcilla"
						/>
						<div className="art-card-bottom">
							<span>IT STUDENT</span>
							<span className="art-card-motto">
								LEARN <span aria-hidden="true">·</span> BUILD <span aria-hidden="true">·</span> GROW
								<svg aria-hidden="true" viewBox="0 0 20 20" className="art-motto-arrow" focusable="false">
									<path d="M5 15 15 5M6 5h9v9" />
								</svg>
							</span>
						</div>
					</div>
					<div className="floating-chip chip-one">&lt;code /&gt;</div>
					<div className="floating-chip chip-two">UI · UX</div>
					<div className="art-caption">LEARN&nbsp; / &nbsp;BUILD&nbsp; / &nbsp;GROW</div>
				</div>
				<a className="scroll-cue" href="#about">
					<span /> SCROLL TO EXPLORE
				</a>
			</section>

			<section className="intro section-wrap" id="about">
				<div className="section-heading">
						<span className="section-index">ABOUT ME</span>
					<span className="section-rule" />
				</div>
				<div className="intro-layout">
					<h2>
						Motivated to learn.
						<br />
						<em>Ready to contribute.</em>
					</h2>
					<div className="intro-copy">
						<p>
							I&apos;m a Bachelor of Science in Information Technology student at
							the National College of Science and Technology. I&apos;m eager to
							apply what I&apos;ve learned in programming, computer systems, and
							web development while gaining real-world industry experience.
						</p>
						<p>
							I welcome new challenges, value collaboration, and approach each
							opportunity with responsibility and a willingness to keep learning.
						</p>
							<a
								className="text-link"
								href="/resume.pdf"
								target="_blank"
								rel="noreferrer"
							>
							View resume <ArrowUpRight />
						</a>
					</div>
				</div>
			</section>

			<section className="skills-section" id="skills">
				<div className="section-wrap">
					<div className="section-heading section-heading-light">
							<span className="section-index">TECHNICAL SKILLS</span>
						<span className="section-rule" />
					</div>
					<div className="skills-title-row">
						<h2>
							My technical
							<br />
							<em>toolkit.</em>
						</h2>
						<p>
							A growing set of skills and tools I&apos;m ready to bring into a
							professional environment.
						</p>
					</div>
					<div className="skill-grid">
						{skillGroups.map((group) => (
							<article className="skill-card" key={group.number}>
								<div className="skill-card-top">
									<span>{group.number}</span>
									<SkillGroupIcon number={group.number} />
								</div>
								<h3>{group.title}</h3>
								<p>{group.description}</p>
								<div className="tag-list">
									{group.tags.map((tag) => (
										<span className="tag skill-logo-tag" key={tag}>
											<SkillLogo name={tag} />
											<span>{tag}</span>
										</span>
									))}
								</div>
							</article>
						))}
					</div>
					<div className="strengths-row">
						<span className="strengths-label">PERSONAL STRENGTHS</span>
						<div className="strengths-list">
							{strengths.map((strength) => (
								<span key={strength}>{strength}</span>
							))}
						</div>
					</div>
				</div>
			</section>

			<ProjectDirectory variant="portfolio" id="projects" />

			<section className="education-section section-wrap" id="education">
				<div className="section-heading">
						<span className="section-index">EDUCATION</span>
					<span className="section-rule" />
				</div>
				<div className="education-layout">
					<div>
						<p className="eyebrow">ACADEMIC BACKGROUND</p>
						<h2>Building a strong<br /><em>foundation.</em></h2>
					</div>
					<article className="education-card">
						<div className="education-card-top"><span>COLLEGE</span><span>PHILIPPINES</span></div>
						<div className="education-monogram">NCST</div>
						<h3>National College of Science and Technology</h3>
						<p>Bachelor of Science in Information Technology</p>
						<p className="education-dates">Sept 2023 - 2027</p>
						<div className="education-location"><span className="location-dot" /> Cavite, Philippines</div>
					</article>
				</div>

				<div className="continuing-education">
					<div className="continuing-heading">
						<div>
							<p className="eyebrow">CONTINUING EDUCATION</p>
							<h2>Course<br /><em>Certificates.</em></h2>
						</div>
						<p>Professional learning and completed courses that strengthen my software-development foundation.</p>
					</div>
					<article className="certificate-card">
						<img src="/javascript%20cert.png" alt="JavaScript course certificate" />
						<div className="certificate-caption">
							<span>COURSE CERTIFICATE</span>
							<h3>Introduction to JavaScript</h3>
							<p>SoloLearn · Issued 20 June 2024</p>
						</div>
					</article>
				</div>
			</section>

			<section className="objective-section">
				<div className="objective-inner">
						<span className="section-index">MY OBJECTIVE</span>
					<p className="objective-quote">“I aim to contribute my knowledge, dedication, and willingness to learn while preparing myself for future career opportunities.”</p>
					<span className="objective-note">READY FOR THE NEXT LEARNING OPPORTUNITY</span>
				</div>
			</section>

			<section className="contact-section section-wrap" id="contact">
				<div className="section-heading">
						<span className="section-index">CONTACT</span>
					<span className="section-rule" />
				</div>
				<div className="contact-layout">
					<div>
						<p className="eyebrow">OPEN TO OJT OPPORTUNITIES</p>
						<h2>Let&apos;s make<br /><em>something matter.</em></h2>
						<a className="button button-dark" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=vhaniemorcilla4785%40gmail.com" target="_blank" rel="noreferrer">Send me an email <ArrowUpRight /></a>
					</div>
					<div className="contact-details">
						<a href="mailto:vhaniemorcilla4785@gmail.com" className="contact-item"><span className="contact-label">EMAIL</span><span>vhaniemorcilla4785@gmail.com</span><ArrowUpRight /></a>
						<a href="tel:+639197750461" className="contact-item"><span className="contact-label">PHONE</span><span>+63 919 775 0461</span><ArrowUpRight /></a>
						<div className="contact-item contact-static"><span className="contact-label">LOCATION</span><span>Cavite, Philippines</span><span className="location-pin">⌖</span></div>
						<SocialLinks variant="portfolio" />
					</div>
				</div>
				<ContactForm variant="portfolio" />
			</section>

			<footer className="site-footer">
				<div className="footer-meta">
					<a className="footer-brand" href="#home">JM<span>.</span></a>
					<span>&copy; {new Date().getFullYear()} Jhoverne Morcilla</span>
				</div>
				{showBackToTop && <BackToTopButton />}
			</footer>
		</div>
	);
}
