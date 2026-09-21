"use client";

import React from "react";
import { FileText, Globe, FileCode, CheckCircle2, Sliders, Printer } from "lucide-react";

export const DashboardFormats: React.FC = () => {
  return (
    <section id="formats" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
          <Printer className="w-3.5 h-3.5" />
          <span>Export Capabilities</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Supported Document Outputs
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
          Publish your markdown documents in multiple industry-standard formats with exact typography control.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* PDF Card */}
        <div className="flex flex-col justify-between p-6 rounded-2xl border border-blue-200 bg-white dark:bg-slate-900/90 dark:border-blue-900/40 shadow-xs">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-blue-600 text-white shadow-sm">
                <FileText className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                Print Parity
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Print-Ready PDF
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              Export pixel-perfect PDF documents using browser vector rendering with automated page-breaks and typography preservation.
            </p>

            <ul className="mt-5 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Configurable A4 & US Letter sizes</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Custom margins (Normal, Compact, Wide)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Orphan/widow prevention on headings</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Standalone HTML Card */}
        <div className="flex flex-col justify-between p-6 rounded-2xl border border-slate-200 bg-white dark:bg-slate-900/90 dark:border-slate-800 shadow-xs">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-indigo-600 text-white shadow-sm">
                <Globe className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                Self-Contained
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Standalone HTML
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              Generate single-file web pages with all stylesheets and assets embedded for instant sharing and offline viewing.
            </p>

            <ul className="mt-5 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Bundled GitHub Markdown CSS</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Zero external server dependencies</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Sanitized with DOMPurify</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Raw Markdown Card */}
        <div className="flex flex-col justify-between p-6 rounded-2xl border border-slate-200 bg-white dark:bg-slate-900/90 dark:border-slate-800 shadow-xs">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-slate-700 text-white shadow-sm">
                <FileCode className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300">
                Standard .md
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Raw Markdown
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              Save and download clean Markdown source files compatible with Obsidian, GitHub, VS Code, and any standard editor.
            </p>

            <ul className="mt-5 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Universal GFM compatibility</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Preserved KaTeX and Mermaid syntax</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Instant 1-click clipboard copy</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
