"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FileEdit, Clock, AlignLeft, Sparkles, ArrowRight, Trash2 } from "lucide-react";

export const DashboardDraft: React.FC = () => {
  const [draftContent, setDraftContent] = useState<string | null>(null);
  const [metrics, setMetrics] = useState({
    wordCount: 0,
    charCount: 0,
    readTimeMinutes: 0,
    firstLine: "",
  });

  useEffect(() => {
    const savedDraft =
      localStorage.getItem("markdown_draft") ||
      localStorage.getItem("mdforge_draft") ||
      localStorage.getItem("com.markdownlivepreview_last_state");

    if (savedDraft && savedDraft.trim().length > 0) {
      setDraftContent(savedDraft);
      const text = savedDraft.trim();
      const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
      const chars = text.length;
      const readTime = Math.max(1, Math.ceil(words / 200));

      const lines = text.split("\n").filter((l) => l.trim().length > 0);
      let title = lines[0] ? lines[0].replace(/^#+\s*/, "") : "Untitled Draft";
      if (title.length > 60) title = title.substring(0, 60) + "...";

      setMetrics({
        wordCount: words,
        charCount: chars,
        readTimeMinutes: readTime,
        firstLine: title,
      });
    }
  }, []);

  if (!draftContent) {
    return null;
  }

  const handleClearDraft = () => {
    if (window.confirm("Are you sure you want to clear your current local draft?")) {
      localStorage.removeItem("markdown_draft");
      localStorage.removeItem("mdforge_draft");
      setDraftContent(null);
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
      <div className="rounded-2xl border border-blue-200/80 bg-linear-to-r from-blue-50/70 to-indigo-50/70 p-5 sm:p-6 dark:border-blue-900/40 dark:from-slate-900/90 dark:to-blue-950/40 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Left: Document Info */}
          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-blue-600 text-white shadow-sm shrink-0">
              <FileEdit className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Active Local Draft
                </span>
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              </div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5 line-clamp-1">
                {metrics.firstLine}
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400 mt-1.5 font-medium">
                <span className="flex items-center gap-1">
                  <AlignLeft className="w-3.5 h-3.5 text-slate-500" />
                  {metrics.wordCount.toLocaleString()} words
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  ~{metrics.readTimeMinutes} min read
                </span>
                <span className="text-slate-400 dark:text-slate-500">
                  {metrics.charCount.toLocaleString()} characters
                </span>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center space-x-2.5 shrink-0 self-end sm:self-center">
            <button
              type="button"
              onClick={handleClearDraft}
              title="Discard draft"
              className="p-2.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 dark:text-slate-400 dark:hover:text-red-400 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <Link
              href="/editor"
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all active:scale-95"
            >
              <span>Resume Editing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
