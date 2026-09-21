"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, FilePlus, Upload, ShieldCheck, Zap, Sparkles } from "lucide-react";

export const DashboardHero: React.FC = () => {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleOpenFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      localStorage.setItem("markdown_draft", text);
      localStorage.setItem("mdforge_draft", text);
      router.push("/editor");
    } catch (err) {
      alert("Unable to read this file. Please try again.");
    }
  };

  const handleStartBlank = () => {
    const blankContent = "# Untitled Document\n\nStart writing your markdown here...\n";
    localStorage.setItem("markdown_draft", blankContent);
    localStorage.setItem("mdforge_draft", blankContent);
    router.push("/editor");
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24">
      {/* Background Decorative Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-87.5 bg-blue-500/10 dark:bg-blue-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Subtle Announcement Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-300 mb-6 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span>High-Fidelity PDF & Document Publishing</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.15]">
          Forge Print-Ready <span className="text-blue-600 dark:text-blue-400">PDFs</span> from Markdown
        </h1>

        {/* Hero Description */}
        <p className="mt-5 text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
          The developer-first workbench for converting Markdown into immaculate, vector-sharp PDFs with live synchronized preview, KaTeX math formulas, and Mermaid diagrams.
        </p>

        {/* Quick Action Button Group */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          {/* Primary CTA */}
          <Link
            href="/editor"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all active:scale-95"
          >
            <span>Open Workbench</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {/* Start Blank */}
          <button
            type="button"
            onClick={handleStartBlank}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-200 dark:border-slate-700 font-semibold text-sm sm:text-base shadow-xs transition-all active:scale-95 cursor-pointer"
          >
            <FilePlus className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Blank Document</span>
          </button>

          {/* Import Markdown File */}
          <div>
            <button
              type="button"
              onClick={handleOpenFileClick}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-200 dark:border-slate-700 font-semibold text-sm sm:text-base shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              <Upload className="w-4 h-4 text-slate-600 dark:text-slate-400" />
              <span>Import .md File</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".md,.markdown,text/markdown,text/plain"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
        </div>

        {/* Feature Badges */}
        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-medium text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>100% Client-Side Privacy</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Instant KaTeX & Mermaid Engine</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span>Print-Parity Vector Typography</span>
          </div>
        </div>
      </div>
    </section>
  );
};
