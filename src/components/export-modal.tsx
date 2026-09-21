"use client";

import React, { useState } from "react";
import {
  FileText,
  Globe,
  FileCode,
  X,
  Check,
  Download,
  Printer,
  Info,
} from "lucide-react";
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
      exportPDF(options);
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs no-print">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden text-slate-800 dark:text-slate-100">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950">
          <div className="flex items-center space-x-2.5">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg shadow-xs">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Export Document
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Select format and print options
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Format Selector Grid */}
          <div>
            <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-2 uppercase tracking-wider">
              Output Format
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {/* PDF Option */}
              <button
                type="button"
                onClick={() => setFormat("pdf")}
                className={`flex flex-col items-start p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  format === "pdf"
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-950 dark:text-blue-200 ring-2 ring-blue-500/20"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1.5">
                  <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  {format === "pdf" && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                </div>
                <div className="font-bold text-xs text-slate-900 dark:text-slate-100">PDF</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Print-ready vector
                </div>
              </button>

              {/* Standalone HTML Option */}
              <button
                type="button"
                onClick={() => setFormat("html")}
                className={`flex flex-col items-start p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  format === "html"
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-950 dark:text-blue-200 ring-2 ring-blue-500/20"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1.5">
                  <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  {format === "html" && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                </div>
                <div className="font-bold text-xs text-slate-900 dark:text-slate-100">HTML</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Self-contained
                </div>
              </button>

              {/* Raw Markdown */}
              <button
                type="button"
                onClick={() => setFormat("markdown")}
                className={`flex flex-col items-start p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  format === "markdown"
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-950 dark:text-blue-200 ring-2 ring-blue-500/20"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1.5">
                  <FileCode className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  {format === "markdown" && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                </div>
                <div className="font-bold text-xs text-slate-900 dark:text-slate-100">Markdown</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Raw .md file
                </div>
              </button>
            </div>
          </div>

          {/* Configuration Form */}
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Document Title / Filename
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="document-name"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {format === "pdf" && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    Paper Size
                  </label>
                  <select
                    value={pageSize}
                    onChange={(e) => setPageSize(e.target.value as "A4" | "Letter")}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-hidden focus:border-blue-500"
                  >
                    <option value="A4">A4</option>
                    <option value="Letter">US Letter</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    Margins
                  </label>
                  <select
                    value={margins}
                    onChange={(e) => setMargins(e.target.value as "normal" | "compact" | "wide")}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-hidden focus:border-blue-500"
                  >
                    <option value="normal">Normal (15mm)</option>
                    <option value="compact">Compact (8mm)</option>
                    <option value="wide">Wide (25mm)</option>
                  </select>
                </div>
              </div>
            )}

            {format === "pdf" && (
              <div className="p-3 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/40 rounded-lg flex items-start space-x-2 text-[11px] text-blue-900 dark:text-blue-200">
                <Info className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <span>
                  Tip: In the print dialog under <em>More settings</em>, uncheck <em>&quot;Headers and footers&quot;</em> and ensure <em>&quot;Background graphics&quot;</em> is enabled.
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-medium transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleExport}
            className="flex items-center space-x-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-lg shadow-sm transition-all active:scale-95 cursor-pointer"
          >
            {format === "pdf" ? (
              <Printer className="w-3.5 h-3.5" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>Export {format.toUpperCase()}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
