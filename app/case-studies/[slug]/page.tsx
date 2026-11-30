import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import CaseStudyViewMode from "../view-mode";
import CaseStudyThemeToggle from "../theme-toggle";
import { caseStudyProjects, getCaseStudyProject } from "../projects";

export function generateStaticParams() {
	return caseStudyProjects.map(({ slug }) => ({ slug }));
}

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
	const { slug } = await params;
	const project = getCaseStudyProject(slug);

	if (!project) notFound();

	return (
		<main className="case-study-page">
			<header className="case-study-header">
				<a className="case-study-home" href={project.portfolioHref}>← All projects</a>
				<div className="case-study-header-meta">
					<Link className="case-study-brand" href="/">JM <span>Jhoverne Morcilla</span></Link>
					<CaseStudyThemeToggle />
				</div>
			</header>

			<CaseStudyViewMode>
			<article className="case-study-content">
				<p className="case-study-eyebrow">{project.kind}</p>
				<h1>{project.title}</h1>
				<p className="case-study-intro">{project.intro}</p>

				<div className="case-study-actions">
					<a className="case-study-primary" href={project.liveHref} target="_blank" rel="noreferrer">
						{project.liveLabel} <span aria-hidden="true">↗</span>
					</a>
					<a className="case-study-secondary" href={project.portfolioHref}>Back to all projects</a>
				</div>

				<div className="case-study-facts">
					<div><span>PROJECT TYPE</span><strong>{project.kind}</strong></div>
					<div><span>ROLE</span><strong>{project.role}</strong></div>
				</div>

				<div className="case-study-narrative">
					<section>
						<p className="case-study-eyebrow">THE CHALLENGE</p>
						<p>{project.challenge}</p>
					</section>
					<section>
						<p className="case-study-eyebrow">THE APPROACH</p>
						<p>{project.approach}</p>
					</section>
				</div>

				<section className="case-study-highlights">
						<h2>Project Details</h2>
					<ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
				</section>

				<section className="case-study-stack">
					<div>
						<p className="case-study-eyebrow">TECHNOLOGY</p>
						<h2>Tools and stack</h2>
					</div>
					<div className="case-study-tags">
						{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
					</div>
					<p className="case-study-data-note">{project.dataNote}</p>
				</section>

				{project.screenshots && (
					<section className="case-study-screenshots">
						<div>
							<p className="case-study-eyebrow">PROJECT IMAGES</p>
							<h2>Inside the project</h2>
						</div>
						<div className="case-study-screenshot-grid">
							{project.screenshots.map((screenshot) => (
								<figure key={screenshot.src}>
								<Image src={screenshot.src} alt={screenshot.alt} width={1600} height={1200} sizes="(max-width: 760px) 100vw, 33vw" />
									<figcaption>{screenshot.label}</figcaption>
								</figure>
							))}
						</div>
						{project.slug === "flowers-and-bloom" && (
							<p className="case-study-data-note">The Studio dashboard is staff-only. This capture shows the sign-in gate; dashboard data was not accessed.</p>
						)}
					</section>
				)}
			</article>
			</CaseStudyViewMode>
		</main>
	);
}
