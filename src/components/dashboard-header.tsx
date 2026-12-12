"use client";

import React from "react";
import Link from "next/link";
import {
  RiSunLine,
  RiMoonLine,
  RiArrowRightLine,
  RiGithubFill,
} from "@remixicon/react";
import { BrandLogo } from "@/components/brand-logo";

interface DashboardHeaderProps {
  isDark: boolean;
  isMounted?: boolean;
  onToggleTheme: (isDark: boolean) => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  isDark,
  isMounted = true,
  onToggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-(--foundry-rule) bg-(--foundry-bg)/92 backdrop-blur-md transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Left: Editorial Masthead Lockup */}
        <div className="flex items-center gap-4">
          <BrandLogo variant="foundry" showVersion={false} />
          <span className="hidden lg:inline-flex items-center gap-2 pl-4 border-l border-(--foundry-rule) font-mono text-[10px] uppercase tracking-[0.16em] text-(--foundry-ink-subtle)">
            <span className="w-1.5 h-1.5 bg-(--foundry-accent) inline-block" />
            v0.2 · Local Editor
          </span>
        </div>

        {/* Center: Numbered Editorial Navigation */}
        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-7 font-mono text-[11px] uppercase tracking-[0.12em] text-(--foundry-ink-muted)"
        >
          <a
            href="#templates"
            className="group inline-flex items-baseline gap-1.5 hover:text-(--foundry-ink) transition-colors"
          >
            <span className="text-[10px] text-(--foundry-ink-subtle) group-hover:text-(--foundry-accent) transition-colors">
              01
            </span>
            <span>Templates</span>
          </a>
          <a
            href="#formats"
            className="group inline-flex items-baseline gap-1.5 hover:text-(--foundry-ink) transition-colors"
          >
            <span className="text-[10px] text-(--foundry-ink-subtle) group-hover:text-(--foundry-accent) transition-colors">
              02
            </span>
            <span>Formats</span>
          </a>
          <a
            href="#features"
            className="group inline-flex items-baseline gap-1.5 hover:text-(--foundry-ink) transition-colors"
          >
            <span className="text-[10px] text-(--foundry-ink-subtle) group-hover:text-(--foundry-accent) transition-colors">
              03
            </span>
            <span>Features</span>
          </a>
        </nav>

        {/* Right: Utility Controls + Ink CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleTheme(!isDark)}
            aria-label="Toggle light and dark theme"
            className="h-9 px-2.5 inline-flex items-center gap-1.5 border border-(--foundry-rule) hover:border-(--foundry-ink) text-(--foundry-ink-muted) hover:text-(--foundry-ink) bg-transparent transition-colors cursor-pointer"
          >
            {isMounted ? (
              isDark ? (
                <>
                  <RiSunLine className="w-3.5 h-3.5 text-(--foundry-accent)" />
                  <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.12em]">
                    Light
                  </span>
                </>
              ) : (
                <>
                  <RiMoonLine className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.12em]">
                    Dark
                  </span>
                </>
              )
            ) : (
              <span className="w-3.5 h-3.5 inline-block" />
            )}
          </button>

          <a
            href="https://github.com/alterashy/markdown-to-pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 border border-(--foundry-rule) hover:border-(--foundry-ink) text-(--foundry-ink-muted) hover:text-(--foundry-ink) transition-colors"
            title="GitHub Repository"
            aria-label="GitHub Repository"
          >
            <RiGithubFill className="w-4 h-4" />
          </a>

          <Link
            href="/editor"
            className="inline-flex items-center gap-2 h-9 px-4 bg-(--foundry-ink) text-(--foundry-bg) hover:bg-(--foundry-accent) hover:text-[#FCFBF8] font-mono text-[11px] uppercase tracking-[0.12em] transition-colors"
          >
            <span>Open Editor</span>
            <RiArrowRightLine className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
};
