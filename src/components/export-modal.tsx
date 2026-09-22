"use client";

import React, { useState } from "react";
import {
  RiFileTextLine,
  RiGlobalLine,
  RiFileCodeLine,
  RiCloseLine,
  RiCheckLine,
  RiDownloadLine,
  RiPrinterLine,
  RiInformationLine,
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 no-print">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-lg w-full max-w-lg overflow-hidden text-zinc-800 dark:text-zinc-100">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50 dark:bg-zinc-950">
          <div className="flex items-center space-x-2.5">
            <div className="bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 p-1.5 rounded-md">
              <RiFileTextLine className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Export Document
              </h2>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Select format and print options
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300 p-1 rounded-md hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <RiCloseLine className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Format Selector Grid */}
          <div>
            <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 block mb-2 uppercase tracking-wider">
              Output Format
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {/* PDF Option */}
              <button
                type="button"
                onClick={() => setFormat("pdf")}
                className={`flex flex-col items-start p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                  format === "pdf"
                    ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 text-blue-950 dark:text-blue-200"
                    : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1.5">
                  <RiFileTextLine className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  {format === "pdf" && <RiCheckLine className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                </div>
                <div className="font-semibold text-xs text-zinc-900 dark:text-zinc-100">PDF</div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Print-ready vector
                </div>
              </button>

              {/* Standalone HTML Option */}
              <button
                type="button"
                onClick={() => setFormat("html")}
                className={`flex flex-col items-start p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                  format === "html"
                    ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 text-blue-950 dark:text-blue-200"
                    : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1.5">
                  <RiGlobalLine className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  {format === "html" && <RiCheckLine className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                </div>
                <div className="font-semibold text-xs text-zinc-900 dark:text-zinc-100">HTML</div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Self-contained
                </div>
              </button>

              {/* Raw Markdown */}
              <button
                type="button"
                onClick={() => setFormat("markdown")}
                className={`flex flex-col items-start p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                  format === "markdown"
                    ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 text-blue-950 dark:text-blue-200"
                    : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1.5">
                  <RiFileCodeLine className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  {format === "markdown" && <RiCheckLine className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                </div>
                <div className="font-semibold text-xs text-zinc-900 dark:text-zinc-100">Markdown</div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Raw .md file
                </div>
              </button>
            </div>
          </div>

          {/* Configuration Form */}
          <div className="space-y-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <div>
              <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block mb-1">
                Document Title / Filename
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="document-name"
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:border-zinc-500"
              />
            </div>

            {format === "pdf" && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block mb-1">
                    Paper Size
                  </label>
                  <select
                    value={pageSize}
                    onChange={(e) => setPageSize(e.target.value as "A4" | "Letter")}
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 rounded-lg px-2.5 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:border-zinc-500"
                  >
                    <option value="A4">A4</option>
                    <option value="Letter">US Letter</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block mb-1">
                    Margins
                  </label>
                  <select
                    value={margins}
                    onChange={(e) => setMargins(e.target.value as "normal" | "compact" | "wide")}
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 rounded-lg px-2.5 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:border-zinc-500"
                  >
                    <option value="normal">Normal (15mm)</option>
                    <option value="compact">Compact (8mm)</option>
                    <option value="wide">Wide (25mm)</option>
                  </select>
                </div>
              </div>
            )}

            {format === "pdf" && (
              <div className="p-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg flex items-start space-x-2 text-[11px] text-zinc-600 dark:text-zinc-400">
                <RiInformationLine className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 shrink-0 mt-0.5" />
                <span>
                  Paper size and margins are applied automatically. In the print dialog, set <em>&quot;Destination&quot;</em> to <em>&quot;Save as PDF&quot;</em> and disable <em>&quot;Headers and footers&quot;</em> for a clean export.
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 font-medium transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleExport}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 font-medium text-xs rounded-lg transition-colors cursor-pointer"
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
