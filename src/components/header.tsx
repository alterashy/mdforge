"use client";

import React, { useRef, useState } from "react";
import {
  RiFolderOpenLine,
  RiFileCopyLine,
  RiCheckLine,
  RiPrinterLine,
  RiEqualizerLine,
  RiRefreshLine,
  RiArrowUpDownLine,
  RiSunLine,
  RiMoonLine,
  RiGithubFill,
} from "@remixicon/react";
import { BrandLogo } from "@/components/brand-logo";

interface HeaderProps {
  onOpenFile: (content: string) => void;
  onCopy: () => void;
  onExportPdf: () => void;
  onOpenExportModal: () => void;
  onReset: () => void;
  syncScroll: boolean;
  onToggleSyncScroll: (checked: boolean) => void;
  isDark: boolean;
  onToggleTheme: (checked: boolean) => void;
}

const Rule = () => (
  <span
    aria-hidden="true"
    className="h-4 w-px bg-(--foundry-rule) mx-1 shrink-0"
  />
);

export const Header: React.FC<HeaderProps> = ({
  onOpenFile,
  onCopy,
  onExportPdf,
  onOpenExportModal,
  onReset,
  syncScroll,
  onToggleSyncScroll,
  isDark,
  onToggleTheme,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const handleOpenClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      onOpenFile(text);
    } catch {
      alert("Unable to read this file. Please try again.");
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleCopyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onCopy();
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 1200);
  };

  return (
    <header className="app-header h-11 px-3 sm:px-4 flex items-center justify-between gap-2 z-20 shrink-0 border-b border-(--foundry-rule) select-none no-print">
      {/* Left: Foundry Brand & File Actions */}
      <div className="flex items-center gap-1 min-w-0">
        <BrandLogo
          href="/"
          variant="foundry"
          showVersion={false}
          className="mr-1.5"
        />

        <Rule />

        {/* Open .md */}
        <button
          type="button"
          onClick={handleOpenClick}
          className="h-7 px-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-(--foundry-ink-muted) hover:text-(--foundry-ink) hover:bg-(--foundry-surface) transition-colors cursor-pointer"
          title="Open a local .md file"
        >
          <RiFolderOpenLine className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">Open</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".md,.markdown,text/markdown,text/plain"
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Copy Markdown */}
        <button
          type="button"
          onClick={handleCopyClick}
          className="h-7 px-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-(--foundry-ink-muted) hover:text-(--foundry-ink) hover:bg-(--foundry-surface) transition-colors cursor-pointer"
          title="Copy Markdown source to clipboard"
        >
          {copied ? (
            <RiCheckLine className="w-3.5 h-3.5 shrink-0 text-(--foundry-accent)" />
          ) : (
            <RiFileCopyLine className="w-3.5 h-3.5 shrink-0" />
          )}
          <span className={`hidden sm:inline ${copied ? "text-(--foundry-accent)" : ""}`}>
            {copied ? "Copied" : "Copy"}
          </span>
        </button>

        {/* Reset */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onReset();
          }}
          className="h-7 px-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-(--foundry-ink-muted) hover:text-(--foundry-ink) hover:bg-(--foundry-surface) transition-colors cursor-pointer"
          title="Reset editor to default guide"
        >
          <RiRefreshLine className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden md:inline">Reset</span>
        </button>

        <Rule />

        {/* Sync Scroll Toggle */}
        <button
          type="button"
          role="switch"
          aria-checked={syncScroll}
          onClick={() => onToggleSyncScroll(!syncScroll)}
          className={`hidden sm:inline-flex items-center gap-1.5 h-7 px-2.5 border font-mono text-[10px] uppercase tracking-widest transition-colors cursor-pointer ${
            syncScroll
              ? "border-(--foundry-rule) bg-(--foundry-surface) text-(--foundry-ink)"
              : "border-transparent text-(--foundry-ink-subtle) hover:text-(--foundry-ink) hover:bg-(--foundry-surface)"
          }`}
          title="Toggle synced scrolling between editor and preview"
        >
          <span
            aria-hidden="true"
            className={`w-1.5 h-1.5 rounded-full ${
              syncScroll ? "bg-(--foundry-accent)" : "bg-(--foundry-rule)"
            }`}
          />
          <RiArrowUpDownLine className="w-3 h-3 shrink-0 opacity-75" />
          <span>Sync</span>
        </button>
      </div>

      {/* Right: Theme, Options, GitHub, Export PDF */}
      <div className="flex items-center gap-1.5 shrink-0">
        {/* Light / Dark Theme Toggle */}
        <button
          type="button"
          onClick={() => onToggleTheme(!isDark)}
          aria-label="Toggle light and dark theme"
          className="h-7 px-2 inline-flex items-center gap-1.5 border border-(--foundry-rule) hover:border-(--foundry-ink) text-(--foundry-ink-muted) hover:text-(--foundry-ink) transition-colors cursor-pointer"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? (
            <>
              <RiSunLine className="w-3.5 h-3.5 text-(--foundry-accent)" />
              <span className="hidden lg:inline font-mono text-[10px] uppercase tracking-widest">
                Light
              </span>
            </>
          ) : (
            <>
              <RiMoonLine className="w-3.5 h-3.5" />
              <span className="hidden lg:inline font-mono text-[10px] uppercase tracking-widest">
                Dark
              </span>
            </>
          )}
        </button>

        {/* Export Options Modal */}
        <button
          type="button"
          onClick={onOpenExportModal}
          className="h-7 px-2.5 inline-flex items-center gap-1.5 border border-(--foundry-rule) hover:border-(--foundry-ink) font-mono text-[10px] uppercase tracking-widest text-(--foundry-ink-muted) hover:text-(--foundry-ink) transition-colors cursor-pointer"
          title="Export Options (PDF margins, Standalone HTML, Markdown)"
        >
          <RiEqualizerLine className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">Options</span>
        </button>

        {/* GitHub */}
        <a
          href="https://github.com/alterashy/markdown-to-pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center justify-center w-7 h-7 border border-(--foundry-rule) hover:border-(--foundry-ink) text-(--foundry-ink-muted) hover:text-(--foundry-ink) transition-colors"
          title="GitHub Repository"
          aria-label="GitHub Repository"
        >
          <RiGithubFill className="w-3.5 h-3.5" />
        </a>

        {/* Primary Export PDF CTA */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onExportPdf();
          }}
          className="h-7 px-3 inline-flex items-center gap-1.5 bg-(--foundry-ink) text-(--foundry-bg) hover:bg-(--foundry-accent) hover:text-[#FCFBF8] font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
          title="Print directly to PDF with clean page formatting"
        >
          <RiPrinterLine className="w-3.5 h-3.5 shrink-0" />
          <span>Export PDF</span>
        </button>
      </div>
    </header>
  );
};
