"use client";

import React from "react";
import {
  RiFileTextLine,
  RiGlobalLine,
  RiFileCodeLine,
  RiCheckboxCircleLine,
  RiPrinterLine,
} from "@remixicon/react";

export const DashboardFormats: React.FC = () => {
  return (
    <section id="formats" className="scroll-mt-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
            <RiPrinterLine className="w-3.5 h-3.5" />
            <span>Export Options</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Document Formats
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
            Publish your markdown documents in multiple standard formats with exact typography control.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* PDF Card */}
        <div className="flex flex-col justify-between p-5 rounded-xl border border-zinc-200 bg-white hover:border-zinc-400 dark:bg-zinc-900/60 dark:border-zinc-800 dark:hover:border-zinc-700 transition-colors duration-150">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 rounded-lg bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 flex items-center justify-center">
                <RiFileTextLine className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                Vector Print
              </span>
            </div>
            <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
              Print-Ready PDF
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
              Export pixel-perfect PDF documents using browser vector rendering with automated page-breaks and typography preservation.
            </p>

            <ul className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              <li className="flex items-center gap-2">
                <RiCheckboxCircleLine className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
                <span>Configurable A4 & US Letter sizes</span>
              </li>
              <li className="flex items-center gap-2">
                <RiCheckboxCircleLine className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
                <span>Custom margins (Normal, Compact, Wide)</span>
              </li>
              <li className="flex items-center gap-2">
                <RiCheckboxCircleLine className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
                <span>Orphan/widow prevention on headings</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Standalone HTML Card */}
        <div className="flex flex-col justify-between p-5 rounded-xl border border-zinc-200 bg-white hover:border-zinc-400 dark:bg-zinc-900/60 dark:border-zinc-800 dark:hover:border-zinc-700 transition-colors duration-150">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 rounded-lg bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 flex items-center justify-center">
                <RiGlobalLine className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                Self-Contained
              </span>
            </div>
            <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
              Standalone HTML
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
              Generate single-file web pages with all stylesheets and assets embedded for instant sharing and offline viewing.
            </p>

            <ul className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              <li className="flex items-center gap-2">
                <RiCheckboxCircleLine className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
                <span>Bundled GitHub Markdown CSS</span>
              </li>
              <li className="flex items-center gap-2">
                <RiCheckboxCircleLine className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
                <span>Zero external server dependencies</span>
              </li>
              <li className="flex items-center gap-2">
                <RiCheckboxCircleLine className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
                <span>Sanitized with DOMPurify</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Raw Markdown Card */}
        <div className="flex flex-col justify-between p-5 rounded-xl border border-zinc-200 bg-white hover:border-zinc-400 dark:bg-zinc-900/60 dark:border-zinc-800 dark:hover:border-zinc-700 transition-colors duration-150">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 rounded-lg bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 flex items-center justify-center">
                <RiFileCodeLine className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                Standard .md
              </span>
            </div>
            <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
              Raw Markdown
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
              Save and download clean Markdown source files compatible with Obsidian, GitHub, VS Code, and any standard editor.
            </p>

            <ul className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              <li className="flex items-center gap-2">
                <RiCheckboxCircleLine className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
                <span>Universal GFM compatibility</span>
              </li>
              <li className="flex items-center gap-2">
                <RiCheckboxCircleLine className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
                <span>Preserved KaTeX and Mermaid syntax</span>
              </li>
              <li className="flex items-center gap-2">
                <RiCheckboxCircleLine className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
                <span>Instant 1-click clipboard copy</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
