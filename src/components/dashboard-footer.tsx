"use client";

import React from "react";
import Link from "next/link";
import { RiGithubFill } from "@remixicon/react";

export const DashboardFooter: React.FC = () => {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-8 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
        <div className="flex items-center space-x-2">
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">MDForge</span>
          <span>•</span>
          <span>Markdown to PDF Publishing Workbench</span>
        </div>

        <div className="flex items-center space-x-5">
          <Link
            href="/editor"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 font-medium transition-colors"
          >
            Launch Workbench
          </Link>
          <a
            href="https://github.com/alterashy/markdown-to-pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 font-medium transition-colors flex items-center gap-1"
          >
            <RiGithubFill className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
