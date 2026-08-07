"use client";

import React, { useEffect, useRef } from "react";
import { mdParser } from "@/lib/markdown";
import "katex/dist/katex.min.css";
import "highlight.js/styles/github.css";

interface PreviewProps {
	markdown: string;
}

export const Preview: React.FC<PreviewProps> = ({ markdown }) => {
	const containerRef = useRef<HTMLDivElement>(null);

	const renderedHtml = mdParser.render(markdown);

	useEffect(() => {
		import("mermaid").then((mermaidModule) => {
			const mermaid = mermaidModule.default;
			mermaid.initialize({
				startOnLoad: false,
				theme: "neutral",
				securityLevel: "loose",
			});

			if (containerRef.current) {
				const mermaidNodes = containerRef.current.querySelectorAll(".mermaid");
				if (mermaidNodes.length > 0) {
					mermaid
						.run({
							nodes: Array.from(mermaidNodes) as HTMLElement[],
						})
						.catch((err) => {
							console.warn("Mermaid render warning:", err);
						});
				}
			}
		});
	}, [renderedHtml]);

	return (
		<div className="preview-wrapper h-full w-full flex flex-col bg-slate-100 overflow-hidden">
			{/* Pane Header */}
			<div className="px-4 py-2 bg-slate-200 border-b border-slate-300 text-xs font-semibold text-slate-700 tracking-wider uppercase flex justify-between items-center no-print shrink-0">
				<span>Live Preview (Document View)</span>
				<span className="text-slate-500 font-mono text-[10px]">Print Parity</span>
			</div>

			{/* Full Document Canvas Container */}
			<div className="preview-scroll-container flex-1 overflow-auto p-6 md:p-10 bg-slate-200">
				<div
					ref={containerRef}
					className="preview-paper markdown-body w-full max-w-200 mx-auto min-w-0 wrap-break-word bg-white text-slate-900 p-10 md:p-14 rounded-md shadow-lg border border-slate-300 min-h-full"
					dangerouslySetInnerHTML={{ __html: renderedHtml }}
				/>
			</div>
		</div>
	);
};
