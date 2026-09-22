"use client";

import React from "react";
import Link from "next/link";
import { RiSunLine, RiMoonLine, RiArrowRightLine, RiGithubFill } from "@remixicon/react";
import { BrandLogo } from "@/components/brand-logo";

interface DashboardHeaderProps {
  isDark: boolean;
  onToggleTheme: (isDark: boolean) => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  isDark,
  onToggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors duration-150 border-zinc-200/80 bg-white/90 dark:border-zinc-800/80 dark:bg-zinc-950/90">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Brand Logo */}
        <BrandLogo showVersion={false} />

        {/* Center / Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <a
            href="#templates"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Templates
          </a>
          <a
            href="#formats"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Formats
          </a>
          <a
            href="#features"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Features
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-2">
          {/* Dark / Light Toggle */}
          <button
            type="button"
            onClick={() => onToggleTheme(!isDark)}
            aria-label="Toggle theme"
            className="p-1.5 rounded-md text-zinc-600 hover:text-zinc-900 bg-transparent hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer border border-zinc-200 dark:border-zinc-800"
          >
            {isDark ? (
              <RiSunLine className="w-4 h-4 text-amber-400" />
            ) : (
              <RiMoonLine className="w-4 h-4 text-zinc-700" />
            )}
          </button>

          {/* GitHub Link */}
          <a
            href="https://github.com/alterashy/markdown-to-pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-md text-zinc-600 hover:text-zinc-900 bg-transparent hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 transition-colors border border-zinc-200 dark:border-zinc-800 hidden sm:flex items-center"
            title="GitHub Repository"
          >
            <RiGithubFill className="w-4 h-4" />
          </a>

          {/* Launch Editor CTA */}
          <Link
            href="/editor"
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-md bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-white dark:text-zinc-900 font-medium text-xs transition-colors"
          >
            <span>Workbench</span>
            <RiArrowRightLine className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
};
