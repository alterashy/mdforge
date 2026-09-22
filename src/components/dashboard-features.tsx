"use client";

import React from "react";
import {
  RiCodeSSlashLine,
  RiFunctions,
  RiGitForkLine,
  RiArrowLeftRightLine,
  RiShieldLine,
  RiEyeLine,
  RiEqualizerLine,
  type RemixiconComponentType,
} from "@remixicon/react";

interface FeatureItem {
  icon: RemixiconComponentType;
  title: string;
  description: string;
}

export const DashboardFeatures: React.FC = () => {
  const features: FeatureItem[] = [
    {
      icon: RiArrowLeftRightLine,
      title: "Synchronized Scrolling",
      description:
        "Dual-pane scrolling keeps your source markdown editor aligned with the rendered preview.",
    },
    {
      icon: RiFunctions,
      title: "KaTeX Math & Formula Support",
      description:
        "Render LaTeX equations inline ($E=mc^2$) and block-level ($$\\int_0^\\infty e^{-x^2} dx$$) with instant compilation.",
    },
    {
      icon: RiGitForkLine,
      title: "Mermaid Flowcharts & Diagrams",
      description:
        "Embed flowcharts, sequence diagrams, state machines, and Gantt charts directly in code blocks.",
    },
    {
      icon: RiCodeSSlashLine,
      title: "Syntax Highlighting",
      description:
        "CodeMirror editor equipped with VS Code syntax coloring, line numbers, and active line highlighters.",
    },
    {
      icon: RiShieldLine,
      title: "100% Offline & Private",
      description:
        "Your notes and sensitive intellectual property never touch a remote server. Everything executes client-side.",
    },
    {
      icon: RiEyeLine,
      title: "Strict Print Parity",
      description:
        "What you preview is what you get. Optimized CSS avoids awkward page cuts through headers and diagrams.",
    },
  ];

  return (
    <section id="features" className="scroll-mt-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
            <RiEqualizerLine className="w-3.5 h-3.5" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Engineered for Developer Productivity
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
            Write, preview, and format professional documentation without leaving your keyboard.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-xl border border-zinc-200 bg-white hover:border-zinc-400 dark:bg-zinc-900/60 dark:border-zinc-800 dark:hover:border-zinc-700 transition-colors duration-150"
            >
              <div className="w-8 h-8 rounded-lg bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 flex items-center justify-center mb-3">
                <Icon className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                {feat.title}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                {feat.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
