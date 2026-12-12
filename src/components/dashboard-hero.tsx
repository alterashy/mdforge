"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RiArrowRightLine, RiFileUploadLine } from "@remixicon/react";

export const DashboardHero: React.FC = () => {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleOpenFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      localStorage.setItem("markdown_draft", text);
      localStorage.setItem("mdforge_draft", text);
      router.push("/editor");
    } catch {
      alert("Unable to read this file. Please try again.");
    }
  };

  return (
    <section className="relative border-b border-(--foundry-rule) overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 pb-16 lg:pt-18 lg:pb-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Typography & Actions */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Registration Kicker */}
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-(--foundry-ink-muted) mb-7">
              <span
                aria-hidden="true"
                className="w-2 h-2 bg-(--foundry-accent) shrink-0"
              />
              <span>Local Markdown Editor</span>
            </div>

            {/* Display Headline */}
            <h1 className="font-serif font-normal text-[3.1rem] sm:text-[4.25rem] xl:text-[5rem] leading-[0.96] tracking-[-0.03em] text-(--foundry-ink)">
              Markdown,
              <br />
              <em className="italic text-(--foundry-accent) font-normal">
                ready
              </em>{" "}
              for print.
            </h1>

            {/* Editorial Deck */}
            <p className="mt-7 text-base sm:text-[17px] leading-[1.65] text-(--foundry-ink-muted) max-w-xl font-normal">
              A fast Markdown editor that turns plain text into crisp PDFs and
              standalone HTML. Supports KaTeX math, Mermaid diagrams, and clean
              page breaks right in your browser.
            </p>

            {/* Action Pair */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/editor"
                className="inline-flex items-center justify-center gap-2.5 h-12 px-6 bg-(--foundry-ink) text-(--foundry-bg) hover:bg-(--foundry-accent) hover:text-[#FCFBF8] font-mono text-xs uppercase tracking-[0.12em] transition-colors"
              >
                <span>Open Editor</span>
                <RiArrowRightLine className="w-4 h-4" />
              </Link>

              <div className="inline-flex">
                <button
                  type="button"
                  onClick={handleOpenFileClick}
                  className="inline-flex items-center justify-center gap-2.5 h-12 px-6 bg-transparent border border-(--foundry-rule-strong) text-(--foundry-ink) hover:bg-(--foundry-surface) font-mono text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  <RiFileUploadLine className="w-4 h-4 text-(--foundry-ink-muted)" />
                  <span>Import .md File</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".md,.markdown,text/markdown,text/plain"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>
            </div>

            {/* Technical Specification Strip */}
            <dl className="mt-12 pt-6 border-t border-(--foundry-rule) grid grid-cols-2 sm:grid-cols-4 gap-y-5 gap-x-6">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-(--foundry-ink-subtle)">
                  Privacy
                </dt>
                <dd className="mt-1 font-mono text-xs text-(--foundry-ink)">
                  100% Local
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-(--foundry-ink-subtle)">
                  Math
                </dt>
                <dd className="mt-1 font-mono text-xs text-(--foundry-ink)">
                  KaTeX Formulas
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-(--foundry-ink-subtle)">
                  Diagrams
                </dt>
                <dd className="mt-1 font-mono text-xs text-(--foundry-ink)">
                  Mermaid SVG
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-(--foundry-ink-subtle)">
                  Page Sizes
                </dt>
                <dd className="mt-1 font-mono text-xs text-(--foundry-ink)">
                  A4 &amp; US Letter
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: A4 Print Preview Card */}
          <div className="lg:col-span-5 relative py-4 sm:px-4 lg:px-0">
            <div className="relative max-w-110 mx-auto lg:ml-auto lg:mr-0">
              {/* Peeking Raw Markdown Source Slip (Background Layer) */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 -left-6 w-[84%] border border-(--foundry-rule) bg-(--foundry-surface) px-4 py-3.5 font-mono text-[10px] leading-[1.65] text-(--foundry-ink-subtle) select-none"
              >
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-(--foundry-rule) text-[9px] uppercase tracking-[0.14em]">
                  <span>source.md</span>
                  <span>UTF-8</span>
                </div>
                <p className="text-(--foundry-ink-muted)"># Clean Document Layout</p>
                <p className="mt-1">$$\int_0^\infty e^{"{-x^2}"} dx = \frac{"{\\sqrt{\\pi}}"}{"{2}"}$$</p>
                <p className="mt-1 text-(--foundry-accent)">```mermaid</p>
                <p>graph LR; MD --&gt; AST --&gt; PDF;</p>
              </div>

              {/* Printer Crop Marks Container */}
              <div className="relative sm:mt-8 sm:ml-6">
                {/* Top-Left Crop Mark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 -left-3 w-3 h-3 border-r border-b border-(--foundry-ink-subtle)/70"
                />
                {/* Top-Right Crop Mark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 -right-3 w-3 h-3 border-l border-b border-(--foundry-ink-subtle)/70"
                />
                {/* Bottom-Left Crop Mark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -left-3 w-3 h-3 border-r border-t border-(--foundry-ink-subtle)/70"
                />
                {/* Bottom-Right Crop Mark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -right-3 w-3 h-3 border-l border-t border-(--foundry-ink-subtle)/70"
                />

                {/* Foreground A4 Print Preview Sheet */}
                <figure
                  aria-label="Preview of an A4 page showing clean typography, KaTeX math, and a vector diagram"
                  className="relative bg-(--foundry-sheet) border border-(--foundry-rule) p-6 sm:p-8 select-none"
                  style={{ boxShadow: "var(--foundry-sheet-shadow)" }}
                >
                  {/* Running Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-(--foundry-rule) font-mono text-[9px] uppercase tracking-[0.16em] text-(--foundry-ink-subtle)">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-(--foundry-accent)" />
                      MDForge · Page 01
                    </span>
                    <span>210 × 297 mm</span>
                  </div>

                  {/* Sheet Body */}
                  <div className="mt-5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-(--foundry-accent)">
                      01 / Print Preview
                    </p>
                    <h2 className="mt-1.5 font-serif text-[26px] leading-[1.1] tracking-[-0.02em] text-(--foundry-ink)">
                      Clean Document <em className="italic">Layout</em>
                    </h2>
                    <p className="mt-3 text-[12px] leading-[1.65] text-(--foundry-ink-muted)">
                      Documents written in plain text look just as crisp on
                      paper as on screen, keeping text, math equations, and
                      diagrams sharp with no cloud uploads.
                    </p>

                    {/* Equation Block */}
                    <div className="mt-5 py-3.5 px-4 border-y border-(--foundry-rule) bg-(--foundry-bg)/55 flex items-center justify-between gap-3">
                      <div className="font-serif italic text-[17px] sm:text-[18px] tracking-wide text-(--foundry-ink)">
                        <span className="not-italic mr-0.5">∫</span>
                        <sub className="text-[10px] not-italic">0</sub>
                        <sup className="text-[10px] not-italic -ml-1 mr-1">∞</sup>
                        e<sup className="text-[11px]">−x²</sup>
                        <span className="ml-1">dx</span>
                        <span className="mx-2 not-italic text-(--foundry-ink-subtle)">
                          =
                        </span>
                        <span className="not-italic">√π / 2</span>
                      </div>
                      <span className="font-mono text-[10px] text-(--foundry-ink-subtle)">
                        (1.1)
                      </span>
                    </div>

                    {/* Minimal Vector Diagram */}
                    <div className="mt-5">
                      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-(--foundry-ink-subtle) mb-2">
                        <span>Fig. 1: Flow</span>
                        <span>SVG Vector</span>
                      </div>
                      <svg
                        viewBox="0 0 320 56"
                        className="w-full h-auto"
                        role="img"
                        aria-label="Pipeline diagram from Markdown to AST to Print PDF"
                      >
                        {/* Connecting Hairlines */}
                        <line
                          x1="92"
                          y1="28"
                          x2="118"
                          y2="28"
                          stroke="var(--foundry-ink-subtle)"
                          strokeWidth="1"
                        />
                        <polygon
                          points="118,25 123,28 118,31"
                          fill="var(--foundry-ink-subtle)"
                        />
                        <line
                          x1="201"
                          y1="28"
                          x2="227"
                          y2="28"
                          stroke="var(--foundry-ink-subtle)"
                          strokeWidth="1"
                        />
                        <polygon
                          points="227,25 232,28 227,31"
                          fill="var(--foundry-accent)"
                        />

                        {/* Node 1: Markdown */}
                        <rect
                          x="2"
                          y="10"
                          width="90"
                          height="36"
                          fill="none"
                          stroke="var(--foundry-rule-strong)"
                          strokeWidth="1"
                        />
                        <text
                          x="47"
                          y="31"
                          textAnchor="middle"
                          fill="var(--foundry-ink)"
                          fontSize="9.5"
                          fontFamily="var(--font-jetbrains-mono), monospace"
                        >
                          MARKDOWN
                        </text>

                        {/* Node 2: AST */}
                        <rect
                          x="125"
                          y="10"
                          width="76"
                          height="36"
                          fill="none"
                          stroke="var(--foundry-rule-strong)"
                          strokeWidth="1"
                        />
                        <text
                          x="163"
                          y="31"
                          textAnchor="middle"
                          fill="var(--foundry-ink)"
                          fontSize="9.5"
                          fontFamily="var(--font-jetbrains-mono), monospace"
                        >
                          AST + MATH
                        </text>

                        {/* Node 3: Print PDF (Vermilion Accent) */}
                        <rect
                          x="234"
                          y="10"
                          width="84"
                          height="36"
                          fill="var(--foundry-accent-soft)"
                          stroke="var(--foundry-accent)"
                          strokeWidth="1.2"
                        />
                        <text
                          x="276"
                          y="31"
                          textAnchor="middle"
                          fill="var(--foundry-accent)"
                          fontSize="9.5"
                          fontFamily="var(--font-jetbrains-mono), monospace"
                          fontWeight="500"
                        >
                          PRINT PDF
                        </text>
                      </svg>
                    </div>
                  </div>

                  {/* Running Footer */}
                  <div className="mt-6 pt-3 border-t border-(--foundry-rule) flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-(--foundry-ink-subtle)">
                    <span>A4 · 15mm margins · Clean breaks</span>
                    <span className="text-(--foundry-ink)">01</span>
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
