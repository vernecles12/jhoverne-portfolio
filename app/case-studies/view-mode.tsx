import type { ReactNode } from "react";

export default function CaseStudyViewMode({ children }: { children: ReactNode }) {
	return (
		<div className="case-study-view-frame">
			{children}
		</div>
	);
}
