"use client";

import React from "react";

interface FeatureItem {
  index: string;
  tag: string;
  title: string;
  description: string;
}

const FEATURES: FeatureItem[] = [
  {
    index: "01",
    tag: "Workspace",
    title: "Synced Split Scrolling",
    description:
      "Scroll sync keeps your Markdown source lined up with the live preview as you write and edit.",
  },
  {
    index: "02",
    tag: "Math",
    title: "KaTeX Math & Formulas",
    description:
      "Render inline math and block LaTeX equations right away, sharp on screen and in A4 print.",
  },
  {
    index: "03",
    tag: "Diagrams",
    title: "Built In Mermaid Diagrams",
    description:
      "Create flowcharts, sequence diagrams, state machines, and Gantt charts right inside code blocks as crisp vector SVG.",
  },
  {
    index: "04",
    tag: "Editor",
    title: "CodeMirror 6 Editor",
    description:
      "Fast, clean editing with VS Code syntax colors, line numbers, active line highlighting, and keyboard friendly controls.",
  },
  {
    index: "05",
    tag: "Privacy",
    title: "100% Local & Private",
    description:
      "Your drafts, specs, and notes never leave your browser. Parsing, sanitization, and PDF export all run locally.",
  },
  {
    index: "06",
    tag: "Print",
    title: "Clean Print Layout",
    description:
      "Dedicated print styles force light paper output, keep headings with their content, and prevent broken diagrams.",
  },
];

export const DashboardFeatures: React.FC = () => {
  return (
    <section id="features" className="scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-22">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-(--foundry-rule)">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--foundry-ink-subtle)">
              <span className="text-(--foundry-accent)">03</span> / Key Features
            </p>
            <h2 className="mt-3 font-serif font-normal text-3xl sm:text-4xl leading-[1.06] tracking-tight text-(--foundry-ink)">
              Built for{" "}
              <em className="italic font-normal">focused</em> writing.
            </h2>
          </div>
          <p className="text-sm leading-[1.65] text-(--foundry-ink-muted) max-w-md">
            Everything in MDForge is built for speed, clean formatting, and
            local privacy.
          </p>
        </div>

        {/* Numbered 2-Column Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {FEATURES.map((feat, idx) => {
            const isRightCol = idx % 2 === 1;
            return (
              <div
                key={feat.index}
                className={`py-8 sm:py-9 border-b border-(--foundry-rule) ${
                  isRightCol
                    ? "md:pl-10 lg:pl-12 md:border-l md:border-(--foundry-rule)"
                    : "md:pr-10 lg:pr-12"
                }`}
              >
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em]">
                  <span className="text-(--foundry-accent)">{feat.index}</span>
                  <span className="text-(--foundry-ink-subtle)">· {feat.tag}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl leading-snug tracking-[-0.015em] text-(--foundry-ink)">
                  {feat.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.68] text-(--foundry-ink-muted) max-w-lg">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
