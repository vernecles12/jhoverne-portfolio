"use client";

import { useEffect } from "react";
import { useThemePreference } from "../theme-preference";

export default function CaseStudyThemeToggle() {
	const [preference, changePreference, theme] = useThemePreference();

	useEffect(() => {
		document.querySelector(".case-study-page")?.setAttribute("data-theme", theme);
	}, [theme]);

	return (
		<div className="case-study-theme-toggle theme-preference-switch" role="group" aria-label="Color theme">
			{(["light", "dark", "system"] as const).map((option) => (
				<button
					key={option}
					type="button"
					className={`theme-preference-option${preference === option ? " is-active" : ""}`}
					aria-pressed={preference === option}
					onClick={() => changePreference(option)}
				>
					{option[0].toUpperCase() + option.slice(1)}
				</button>
			))}
		</div>
	);
}
