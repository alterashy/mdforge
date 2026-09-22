"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  RiEditLine,
  RiTimeLine,
  RiAlignLeft,
  RiDeleteBinLine,
  RiArrowRightLine,
} from "@remixicon/react";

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
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
      <div className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Left: Document Info */}
          <div className="flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shrink-0 mt-0.5">
              <RiEditLine className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  Local Draft
                </span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
              <h2 className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5 line-clamp-1">
                {metrics.firstLine}
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-normal">
                <span className="flex items-center gap-1">
                  <RiAlignLeft className="w-3.5 h-3.5 text-zinc-400" />
                  {metrics.wordCount.toLocaleString()} words
                </span>
                <span className="flex items-center gap-1">
                  <RiTimeLine className="w-3.5 h-3.5 text-zinc-400" />
                  ~{metrics.readTimeMinutes} min read
                </span>
                <span>
                  {metrics.charCount.toLocaleString()} characters
                </span>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
            <button
              type="button"
              onClick={handleClearDraft}
              title="Discard draft"
              className="p-2 rounded-md text-zinc-400 hover:text-red-600 hover:bg-zinc-200/50 dark:hover:text-red-400 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <RiDeleteBinLine className="w-4 h-4" />
            </button>
            <Link
              href="/editor"
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-md bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-white dark:text-zinc-900 text-xs font-medium transition-colors"
            >
              <span>Resume</span>
              <RiArrowRightLine className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
