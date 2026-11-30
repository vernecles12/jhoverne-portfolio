"use client";

import { useState, type ReactNode } from "react";

export default function CaseStudyViewMode({ children }: { children: ReactNode }) {
	const [view, setView] = useState<"desktop" | "mobile">("desktop");

	return (
		<div className={`case-study-view-frame is-${view}-view`}>
			<div className="case-study-view-controls" role="group" aria-label="Preview case study layout">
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
			{children}
		</div>
	);
}
