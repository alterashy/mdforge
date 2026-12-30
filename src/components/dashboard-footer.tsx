"use client";

import React from "react";
import Link from "next/link";
import { RiArrowRightLine, RiGithubFill } from "@remixicon/react";
import { BrandLogo } from "@/components/brand-logo";

export const DashboardFooter: React.FC = () => {
  return (
    <footer className="border-t-2 border-(--foundry-rule-strong) bg-(--foundry-surface)/55 transition-colors duration-150">
      <div className="border-t border-(--foundry-rule) mt-0.75">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-18">
          {/* Closing Callout */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-(--foundry-rule)">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-(--foundry-accent)">
                MDForge
              </p>
              <p className="mt-3 font-serif text-3xl sm:text-4xl leading-[1.08] tracking-tight text-(--foundry-ink)">
                Write in plain text.{" "}
                <em className="italic font-normal">Export with ease.</em>
              </p>
            </div>

            <Link
              href="/editor"
              className="inline-flex items-center justify-center gap-2.5 h-12 px-6 bg-(--foundry-ink) text-(--foundry-bg) hover:bg-(--foundry-accent) hover:text-[#FCFBF8] font-mono text-xs uppercase tracking-[0.12em] transition-colors shrink-0 self-start lg:self-end"
            >
              <span>Open Editor</span>
              <RiArrowRightLine className="w-4 h-4" />
            </Link>
          </div>

          {/* Bottom Metadata Bar */}
          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[11px] text-(--foundry-ink-subtle)">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <BrandLogo href="/" variant="foundry" size="sm" />
              <span aria-hidden="true">·</span>
              <span>Works 100% locally in your browser</span>
            </div>

            <div className="flex items-center gap-6 uppercase tracking-[0.12em]">
              <Link
                href="/editor"
                className="hover:text-(--foundry-ink) transition-colors"
              >
                Editor
              </Link>
              <a
                href="https://github.com/alterashy/markdown-to-pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-(--foundry-ink) transition-colors inline-flex items-center gap-1.5"
              >
                <RiGithubFill className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
