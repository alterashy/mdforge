"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback, Suspense } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { DEFAULT_MARKDOWN } from "@/lib/default-markdown";
import { TEMPLATES } from "@/lib/templates";
import { renderMarkdown } from "@/lib/markdown";
import { Header } from "@/components/header";
import { SplitPane } from "@/components/split-pane";
import { ExportModal } from "@/components/export-modal";
import { exportPDF } from "@/lib/exporter";
import type { EditorHandle } from "@/components/editor";
import type { PreviewHandle } from "@/components/preview";

const Editor = dynamic(
  () => import("@/components/editor").then((mod) => mod.Editor),
  { ssr: false }
);

const Preview = dynamic(
  () => import("@/components/preview").then((mod) => mod.Preview),
  { ssr: false }
);

function EditorWorkbench() {
  const searchParams = useSearchParams();
  const [content, setContent] = useState<string>(DEFAULT_MARKDOWN);
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [isDark, setIsDark] = useState<boolean>(false);
  const [syncScroll, setSyncScroll] = useState<boolean>(true);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);

  const editorRef = useRef<EditorHandle>(null);
  const previewRef = useRef<PreviewHandle>(null);

  // Initialize draft, template query, and settings from localStorage
  useEffect(() => {
    setIsMounted(true);

    const savedTheme =
      localStorage.getItem("mdforge_theme") ||
      localStorage.getItem("com.markdownlivepreview_theme");
    if (savedTheme !== null) {
      setIsDark(savedTheme === "dark");
    } else if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      setIsDark(true);
    }

    const savedSync = localStorage.getItem("mdforge_sync_scroll");
    if (savedSync !== null) {
      setSyncScroll(savedSync === "true");
    }

    const templateParam = searchParams.get("template");
    if (templateParam) {
      const matched = TEMPLATES.find((t) => t.id === templateParam);
      if (matched) {
        setContent(matched.content);
        localStorage.setItem("markdown_draft", matched.content);
        localStorage.setItem("mdforge_draft", matched.content);
        return;
      }
    }

    const savedDraft =
      localStorage.getItem("markdown_draft") ||
      localStorage.getItem("mdforge_draft") ||
      localStorage.getItem("com.markdownlivepreview_last_state");
    if (savedDraft) {
      setContent(savedDraft);
    }
  }, [searchParams]);

  // Update HTML data-theme attribute whenever isDark changes
  useEffect(() => {
    if (!isMounted) return;
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("mdforge_theme", isDark ? "dark" : "light");
  }, [isDark, isMounted]);

  // Handle content change & auto-save
  const handleChange = (val: string) => {
    setContent(val);
    localStorage.setItem("markdown_draft", val);
    localStorage.setItem("mdforge_draft", val);
  };

  // Open file from local filesystem
  const handleOpenFile = (newContent: string) => {
    setContent(newContent);
    localStorage.setItem("markdown_draft", newContent);
    localStorage.setItem("mdforge_draft", newContent);
    editorRef.current?.scrollToRatio(0);
    previewRef.current?.scrollToRatio(0);
  };

  // Copy raw markdown to clipboard
  const handleCopy = () => {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(content).catch(() => {
        const el = document.createElement("textarea");
        el.value = content;
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      });
    }
  };

  // Direct print-to-PDF export
  const handleExportPdf = () => {
    void exportPDF({ title: "Markdown-Export" });
  };

  // Reset content to default template
  const handleReset = () => {
    if (
      window.confirm(
        "Are you sure you want to reset? Your changes will be replaced with the default guide."
      )
    ) {
      setContent(DEFAULT_MARKDOWN);
      localStorage.setItem("markdown_draft", DEFAULT_MARKDOWN);
      localStorage.setItem("mdforge_draft", DEFAULT_MARKDOWN);
      editorRef.current?.scrollToRatio(0);
      previewRef.current?.scrollToRatio(0);
    }
  };

  // Toggle sync scroll setting
  const handleToggleSyncScroll = (checked: boolean) => {
    setSyncScroll(checked);
    localStorage.setItem("mdforge_sync_scroll", checked ? "true" : "false");
  };

  const handleEditorScrollRatio = useCallback(
    (ratio: number) => {
      if (!syncScroll) return;
      previewRef.current?.scrollToRatio(ratio);
    },
    [syncScroll]
  );

  const handlePreviewScrollRatio = useCallback(
    (ratio: number) => {
      if (!syncScroll) return;
      editorRef.current?.scrollToRatio(ratio);
    },
    [syncScroll]
  );

  const renderedHtml = useMemo(() => {
    return renderMarkdown(content);
  }, [content]);

  const metrics = useMemo(() => {
    const trimmed = content.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
    const chars = content.length;
    const lines = content ? content.split("\n").length : 0;
    const readMinutes = Math.max(1, Math.ceil(words / 200));
    return { words, chars, lines, readMinutes };
  }, [content]);

  if (!isMounted) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-(--foundry-bg) text-(--foundry-ink-subtle) font-mono text-[11px] uppercase tracking-[0.14em]">
        Opening MDForge Editor…
      </div>
    );
  }

  return (
    <div className="workbench-shell h-screen w-screen flex flex-col overflow-hidden bg-(--foundry-bg) text-(--foundry-ink)">
      {/* Foundry Masthead Toolbar */}
      <Header
        onOpenFile={handleOpenFile}
        onCopy={handleCopy}
        onExportPdf={handleExportPdf}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onReset={handleReset}
        syncScroll={syncScroll}
        onToggleSyncScroll={handleToggleSyncScroll}
        isDark={isDark}
        onToggleTheme={setIsDark}
      />

      {/* Main Resizable Split-Pane Area */}
      <main className="workbench-main flex-1 min-h-0 overflow-hidden relative">
        <SplitPane
          defaultRatio={0.5}
          left={
            <Editor
              ref={editorRef}
              value={content}
              onChange={handleChange}
              isDark={isDark}
              onScrollRatio={handleEditorScrollRatio}
            />
          }
          right={
            <Preview
              ref={previewRef}
              markdown={content}
              isDark={isDark}
              onScrollRatio={handlePreviewScrollRatio}
            />
          }
        />
      </main>

      {/* Compact Status Bar */}
      <footer className="h-7 px-3 sm:px-4 shrink-0 border-t border-(--foundry-rule) bg-(--foundry-bg) flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.12em] text-(--foundry-ink-subtle) select-none no-print">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <span>
            <strong className="font-medium text-(--foundry-ink)">
              {metrics.words.toLocaleString()}
            </strong>{" "}
            words
          </span>
          <span aria-hidden="true" className="text-(--foundry-rule)">
            /
          </span>
          <span className="hidden sm:inline">
            <strong className="font-medium text-(--foundry-ink)">
              {metrics.chars.toLocaleString()}
            </strong>{" "}
            chars
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-(--foundry-rule)">
            /
          </span>
          <span className="hidden md:inline">
            <strong className="font-medium text-(--foundry-ink)">
              {metrics.lines.toLocaleString()}
            </strong>{" "}
            lines
          </span>
          <span aria-hidden="true" className="hidden md:inline text-(--foundry-rule)">
            /
          </span>
          <span>~{metrics.readMinutes} min read</span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline">
            Sync:{" "}
            <span className={syncScroll ? "text-(--foundry-ink)" : ""}>
              {syncScroll ? "On" : "Off"}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-(--foundry-ink-muted)">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-(--foundry-accent)"
            />
            Local Autosave
          </span>
        </div>
      </footer>

      {/* Foundry Export Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        markdownContent={content}
        renderedHtml={renderedHtml}
      />
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen w-screen flex items-center justify-center bg-(--foundry-bg) text-(--foundry-ink-subtle) font-mono text-[11px] uppercase tracking-[0.14em]">
          Loading MDForge Editor…
        </div>
      }
    >
      <EditorWorkbench />
    </Suspense>
  );
}
