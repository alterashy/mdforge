"use client";

import React from "react";
import {
  Code2,
  Sigma,
  GitFork,
  ArrowLeftRight,
  Shield,
  Eye,
  SlidersHorizontal,
} from "lucide-react";

export const DashboardFeatures: React.FC = () => {
  const features = [
    {
      icon: ArrowLeftRight,
      title: "Synchronized Scrolling",
      description:
        "Proportional dual-pane scrolling keeps your source markdown cursor perfectly aligned with the rendered document.",
    },
    {
      icon: Sigma,
      title: "KaTeX Math & Formula Support",
      description:
        "Render LaTeX equations inline ($E=mc^2$) and block-level ($$\\int_0^\\infty e^{-x^2} dx$$) with instant compilation.",
    },
    {
      icon: GitFork,
      title: "Mermaid Flowcharts & Diagrams",
      description:
        "Embed flowcharts, sequence diagrams, state machines, and Gantt charts directly in code fences.",
    },
    {
      icon: Code2,
      title: "Syntax Highlighting",
      description:
        "CodeMirror editor equipped with VS Code dark/light syntax coloring, line numbers, and active line highlighters.",
    },
    {
      icon: Shield,
      title: "100% Offline & Private",
      description:
        "Your notes and sensitive intellectual property never touch a remote server. Everything executes client-side.",
    },
    {
      icon: Eye,
      title: "Strict Print Parity",
      description:
        "What you preview is what you get. Optimized CSS avoids awkward page cuts through headers and diagrams.",
    },
  ];

  return (
    <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-12">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Core Capabilities</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Engineered for Developer Productivity
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
          Everything you need to write, preview, and format professional documentation without leaving your keyboard.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-slate-200 bg-white dark:bg-slate-900/90 dark:border-slate-800 transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 mb-2">
                {feat.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {feat.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
