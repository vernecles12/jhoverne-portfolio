"use client";

import { useEffect, useState } from "react";

type ThemeMode = "light" | "dark";

export default function CaseStudyThemeToggle() {
	const [theme, setTheme] = useState<ThemeMode>("light");

	useEffect(() => {
		const savedTheme = window.localStorage.getItem("portfolio-theme");
		if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
	}, []);

	useEffect(() => {
		document.querySelector(".case-study-page")?.setAttribute("data-theme", theme);
	}, [theme]);

	function toggleTheme() {
		const nextTheme = theme === "light" ? "dark" : "light";
		window.localStorage.setItem("portfolio-theme", nextTheme);
		setTheme(nextTheme);
	}

	return (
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
		</button>
	);
}
