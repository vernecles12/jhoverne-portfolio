"use client";

import { useEffect, useState, type ReactNode } from "react";

export default function CaseStudyViewMode({ children }: { children: ReactNode }) {
	const [view, setView] = useState<"desktop" | "mobile">("desktop");
	const [theme, setTheme] = useState<"light" | "dark">("light");

	useEffect(() => {
		const savedTheme = window.localStorage.getItem("portfolio-theme");
		if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
	}, []);

	useEffect(() => {
		document.querySelector(".case-study-page")?.setAttribute("data-theme", theme);
	}, [theme]);

	function toggleTheme() {
		const nextTheme = theme === "light" ? "dark" : "light";
		setTheme(nextTheme);
		window.localStorage.setItem("portfolio-theme", nextTheme);
	}

	return (
		<div className={`case-study-view-frame is-${view}-view`}>
			<div className="case-study-view-controls">
				<div role="group" aria-label="Preview case study layout" className="case-study-device-controls">
						<button
							type="button"
							className={view === "desktop" ? "is-active" : ""}
							aria-pressed={view === "desktop"}
							onClick={() => setView("desktop")}
						>
							<svg aria-hidden="true" viewBox="0 0 20 20"><rect x="2" y="3" width="16" height="11" rx="1.5" /><path d="M7 17h6m-3-3v3" /></svg>
							Desktop view
						</button>
						<button
							type="button"
							className={view === "mobile" ? "is-active" : ""}
							aria-pressed={view === "mobile"}
							onClick={() => setView("mobile")}
						>
							<svg aria-hidden="true" viewBox="0 0 20 20"><rect x="5" y="2" width="10" height="16" rx="2" /><path d="M8 5h4m-3 10h2" /></svg>
							Mobile view
						</button>
				</div>
				<button
						type="button"
						className="case-study-theme-toggle"
						aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
						aria-pressed={theme === "dark"}
						title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
						onClick={toggleTheme}
					>
						{theme === "light" ? (
							<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M16.4 12.6A7 7 0 0 1 7.4 3.6 7 7 0 1 0 16.4 12.6Z" /></svg>
						) : (
							<svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="10" cy="10" r="3.5" /><path d="M10 1.8v2m0 12.4v2M1.8 10h2m12.4 0h2m-14-5.8 1.4 1.4m8.8 8.8 1.4 1.4m0-11.6-1.4 1.4m-8.8 8.8-1.4 1.4" /></svg>
						)}
						<span>{theme === "light" ? "Dark mode" : "Light mode"}</span>
				</button>
			</div>
			{children}
		</div>
	);
}
