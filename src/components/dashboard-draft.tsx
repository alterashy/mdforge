"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { RiDeleteBinLine, RiArrowRightLine } from "@remixicon/react";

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
      if (title.length > 68) title = title.substring(0, 68) + "…";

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
    <section
      aria-label="Saved local draft"
      className="border-b border-(--foundry-rule) bg-(--foundry-surface) transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5 min-w-0">
          <div className="inline-flex items-center gap-2 shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-(--foundry-accent)">
            <span className="w-1.5 h-1.5 rounded-full bg-(--foundry-accent)" />
            <span>Saved Draft</span>
          </div>

          <h2 className="font-serif text-lg sm:text-xl text-(--foundry-ink) truncate">
            {metrics.firstLine}
          </h2>

          <div className="flex items-center gap-3 font-mono text-[11px] text-(--foundry-ink-subtle) shrink-0">
            <span>{metrics.wordCount.toLocaleString()} words</span>
            <span aria-hidden="true">/</span>
            <span>~{metrics.readTimeMinutes} min</span>
            <span aria-hidden="true">/</span>
            <span>{metrics.charCount.toLocaleString()} chars</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
          <button
            type="button"
            onClick={handleClearDraft}
            title="Discard draft"
            aria-label="Discard local draft"
            className="w-9 h-9 inline-flex items-center justify-center border border-(--foundry-rule) hover:border-(--foundry-accent) text-(--foundry-ink-muted) hover:text-(--foundry-accent) transition-colors cursor-pointer"
          >
            <RiDeleteBinLine className="w-4 h-4" />
          </button>
          <Link
            href="/editor"
            className="inline-flex items-center gap-2 h-9 px-4 bg-(--foundry-ink) text-(--foundry-bg) hover:bg-(--foundry-accent) hover:text-[#FCFBF8] font-mono text-[11px] uppercase tracking-[0.12em] transition-colors"
          >
            <span>Resume</span>
            <RiArrowRightLine className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
