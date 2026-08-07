"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { DEFAULT_MARKDOWN } from "@/lib/default-markdown";
import { Printer, RotateCcw, FileText } from "lucide-react";

// Dynamically import client-only components to prevent SSR hydration mismatches
const Editor = dynamic(
  () => import("@/components/editor").then((mod) => mod.Editor),
  { ssr: false }
);

const Preview = dynamic(
  () => import("@/components/preview").then((mod) => mod.Preview),
  { ssr: false }
);

export default function Home() {
  const [content, setContent] = useState<string>(DEFAULT_MARKDOWN);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem("markdown_draft");
    if (saved) {
      setContent(saved);
    }
  }, []);

  const handleChange = (val: string) => {
    setContent(val);
    localStorage.setItem("markdown_draft", val);
  };

  const handleReset = () => {
    if (confirm("Reset editor to default sample content?")) {
      setContent(DEFAULT_MARKDOWN);
      localStorage.setItem("markdown_draft", DEFAULT_MARKDOWN);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (!isMounted) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-900 text-slate-400">
        Loading Markdown Editor...
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-slate-900 print:h-auto print:w-auto print:overflow-visible">
      {/* Navbar Header (hidden when printing) */}
      <header className="no-print h-14 bg-slate-950 border-b border-slate-800 px-6 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 text-white p-1.5 rounded-md shadow-md">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-sm text-slate-100 tracking-tight">
              Markdown to PDF
            </h1>
            <p className="text-[11px] text-slate-400">Live Editor & Export</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleReset}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-md border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 text-xs font-medium transition-colors"
            title="Reset Sample Markdown"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center space-x-2 px-4 py-1.5 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg hover:shadow-indigo-500/25 transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
        </div>
      </header>

      {/* Main Dual-Pane Split Area */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative print:block print:h-auto print:overflow-visible">
        <div className="w-full md:w-1/2 h-1/2 md:h-full no-print">
          <Editor value={content} onChange={handleChange} />
        </div>
        <div className="w-full md:w-1/2 h-1/2 md:h-full flex-1 print:w-full print:h-auto print:overflow-visible">
          <Preview markdown={content} />
        </div>
      </main>
    </div>
  );
}
