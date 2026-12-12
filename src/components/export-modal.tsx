"use client";

import React, { useState } from "react";
import {
  RiCloseLine,
  RiDownloadLine,
  RiPrinterLine,
} from "@remixicon/react";
import { exportPDF, exportHTML, exportMarkdown, ExportOptions } from "@/lib/exporter";

export type ExportFormat = "pdf" | "html" | "markdown";

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  markdownContent: string;
  renderedHtml: string;
  defaultTitle?: string;
}

const FORMAT_OPTIONS: Array<{
  id: ExportFormat;
  code: string;
  label: string;
  detail: string;
}> = [
  { id: "pdf", code: "PDF", label: "Print Ready", detail: "A4 / Letter" },
  { id: "html", code: "HTML", label: "Single File", detail: "Standalone" },
  { id: "markdown", code: ".MD", label: "Raw Source", detail: "GFM text" },
];

export function ExportModal({
  isOpen,
  onClose,
  markdownContent,
  renderedHtml,
  defaultTitle = "document",
}: ExportModalProps) {
  const [format, setFormat] = useState<ExportFormat>("pdf");
  const [title, setTitle] = useState<string>(defaultTitle);
  const [pageSize, setPageSize] = useState<"A4" | "Letter">("A4");
  const [margins, setMargins] = useState<"normal" | "compact" | "wide">("normal");

  if (!isOpen) return null;

  const handleExport = () => {
    const options: ExportOptions = {
      title: title.trim() || "document",
      pageSize,
      margins,
    };

    if (format === "pdf") {
      void exportPDF(options);
      onClose();
    } else if (format === "html") {
      exportHTML(renderedHtml, options);
      onClose();
    } else if (format === "markdown") {
      exportMarkdown(markdownContent, options);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px] no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
    >
      <div
        className="w-full max-w-lg border border-(--foundry-rule) bg-(--foundry-sheet) text-(--foundry-ink) overflow-hidden"
        style={{ boxShadow: "var(--foundry-sheet-shadow)" }}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-(--foundry-rule) bg-(--foundry-bg) flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-(--foundry-accent)">
              Export
            </p>
            <h2
              id="export-modal-title"
              className="mt-1 font-serif text-2xl leading-tight tracking-[-0.02em] text-(--foundry-ink)"
            >
              Export Document
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close export dialog"
            className="w-8 h-8 inline-flex items-center justify-center border border-(--foundry-rule) hover:border-(--foundry-ink) text-(--foundry-ink-muted) hover:text-(--foundry-ink) transition-colors cursor-pointer"
          >
            <RiCloseLine className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
          {/* Format Selector Matrix */}
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-(--foundry-ink-subtle) mb-2.5">
              01 / Output Format
            </label>
            <div className="grid grid-cols-3 border border-(--foundry-rule) divide-x divide-(--foundry-rule)">
              {FORMAT_OPTIONS.map((opt) => {
                const isActive = format === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFormat(opt.id)}
                    className={`relative p-3.5 text-left transition-colors cursor-pointer ${
                      isActive
                        ? "bg-(--foundry-accent-soft) text-(--foundry-ink)"
                        : "bg-transparent hover:bg-(--foundry-surface)/70 text-(--foundry-ink-muted)"
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute top-0 left-0 right-0 h-0.5 bg-(--foundry-accent)"
                      />
                    )}
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-base font-medium tracking-[-0.03em] text-(--foundry-ink)">
                        {opt.code}
                      </span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-(--foundry-accent)"
                        />
                      )}
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-(--foundry-ink)">
                      {opt.label}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-(--foundry-ink-subtle)">
                      {opt.detail}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Configuration Controls */}
          <div className="space-y-4 pt-4 border-t border-(--foundry-rule)">
            <div>
              <label
                htmlFor="export-title-input"
                className="block font-mono text-[10px] uppercase tracking-[0.15em] text-(--foundry-ink-subtle) mb-1.5"
              >
                02 / Document Title &amp; Filename
              </label>
              <input
                id="export-title-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="document name"
                className="w-full h-9 px-3 bg-(--foundry-bg) border border-(--foundry-rule) focus:border-(--foundry-ink) text-xs font-mono text-(--foundry-ink) focus:outline-none transition-colors"
              />
            </div>

            {format === "pdf" && (
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="export-paper-select"
                    className="block font-mono text-[10px] uppercase tracking-[0.15em] text-(--foundry-ink-subtle) mb-1.5"
                  >
                    Paper Size
                  </label>
                  <select
                    id="export-paper-select"
                    value={pageSize}
                    onChange={(e) => setPageSize(e.target.value as "A4" | "Letter")}
                    className="w-full h-9 px-2.5 bg-(--foundry-bg) border border-(--foundry-rule) focus:border-(--foundry-ink) text-xs font-mono text-(--foundry-ink) focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="A4">A4 (210 × 297 mm)</option>
                    <option value="Letter">US Letter</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="export-margin-select"
                    className="block font-mono text-[10px] uppercase tracking-[0.15em] text-(--foundry-ink-subtle) mb-1.5"
                  >
                    Page Margins
                  </label>
                  <select
                    id="export-margin-select"
                    value={margins}
                    onChange={(e) =>
                      setMargins(e.target.value as "normal" | "compact" | "wide")
                    }
                    className="w-full h-9 px-2.5 bg-(--foundry-bg) border border-(--foundry-rule) focus:border-(--foundry-ink) text-xs font-mono text-(--foundry-ink) focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="normal">Normal (15mm)</option>
                    <option value="compact">Compact (8mm)</option>
                    <option value="wide">Wide (25mm)</option>
                  </select>
                </div>
              </div>
            )}

            {format === "pdf" && (
              <div className="p-3.5 bg-(--foundry-bg) border-l-2 border-(--foundry-accent) text-xs leading-relaxed text-(--foundry-ink-muted)">
                Paper size and margins are applied automatically. In your
                browser print dialog, choose{" "}
                <strong className="text-(--foundry-ink) font-medium">
                  Save as PDF
                </strong>{" "}
                and disable{" "}
                <strong className="text-(--foundry-ink) font-medium">
                  Headers and footers
                </strong>{" "}
                for clean print output.
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-(--foundry-bg) border-t border-(--foundry-rule) flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-(--foundry-ink-muted) hover:text-(--foundry-ink) transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 h-9 px-5 bg-(--foundry-ink) text-(--foundry-bg) hover:bg-(--foundry-accent) hover:text-[#FCFBF8] font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
          >
            {format === "pdf" ? (
              <RiPrinterLine className="w-3.5 h-3.5" />
            ) : (
              <RiDownloadLine className="w-3.5 h-3.5" />
            )}
            <span>Export {format.toUpperCase()}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
