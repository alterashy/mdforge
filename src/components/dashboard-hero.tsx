"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  RiArrowRightLine,
  RiFileUploadLine,
  RiShieldCheckLine,
  RiFlashlightLine,
} from "@remixicon/react";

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

  return (
    <section className="pt-12 pb-14 md:pt-16 md:pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Subtle Announcement Pill */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 mb-6">
          <span>Markdown to PDF Publishing Workbench</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.15]">
          Forge Print-Ready <span className="text-blue-600 dark:text-blue-400">PDFs</span> from Markdown
        </h1>

        {/* Hero Description */}
        <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Convert Markdown into vector-sharp PDFs with synchronized preview, KaTeX math formulas, and Mermaid diagrams. 100% client-side and private.
        </p>

        {/* Quick Action Button Group */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {/* Primary CTA */}
          <Link
            href="/editor"
            className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-white dark:text-zinc-900 font-medium text-xs sm:text-sm transition-colors"
          >
            <span>Open Workbench</span>
            <RiArrowRightLine className="w-4 h-4" />
          </Link>

          {/* Import Markdown File */}
          <div className="inline-flex">
            <button
              type="button"
              onClick={handleOpenFileClick}
              className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-300 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-700 font-medium text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <RiFileUploadLine className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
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
        <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <div className="flex items-center gap-1.5">
            <RiShieldCheckLine className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>100% Client-Side Privacy</span>
          </div>
          <div className="flex items-center gap-1.5">
            <RiFlashlightLine className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Instant KaTeX & Mermaid</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            <span>Print-Parity Vector Typography</span>
          </div>
        </div>
      </div>
    </section>
  );
};
