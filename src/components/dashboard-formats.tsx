"use client";

import React from "react";

interface FormatSpec {
  code: string;
  tag: string;
  title: string;
  description: string;
  specs: Array<{ label: string; value: string }>;
}

const FORMATS: FormatSpec[] = [
  {
    code: "PDF",
    tag: "Print Ready",
    title: "PDF Document",
    description:
      "Save crisp vector PDFs through browser print with clean page breaks and readable layout.",
    specs: [
      { label: "Paper Sizes", value: "A4 & US Letter" },
      { label: "Margins", value: "Compact, Normal, Wide" },
      { label: "Page Breaks", value: "Keeps headings together" },
    ],
  },
  {
    code: "HTML",
    tag: "Single File",
    title: "Standalone HTML",
    description:
      "Save a single portable web page with built in Markdown styling for offline reading or easy sharing.",
    specs: [
      { label: "Styles", value: "Bundled inline CSS" },
      { label: "Dependencies", value: "No external requests" },
      { label: "Security", value: "DOMPurify sanitized" },
    ],
  },
  {
    code: ".MD",
    tag: "Plain Text",
    title: "Markdown Source",
    description:
      "Keep clean source files that work with GitHub, Obsidian, VS Code, and any plain text workflow.",
    specs: [
      { label: "Format", value: "GitHub Flavored (GFM)" },
      { label: "Extras", value: "KaTeX & Mermaid blocks" },
      { label: "Transfer", value: "One click copy & save" },
    ],
  },
];

export const DashboardFormats: React.FC = () => {
  return (
    <section
      id="formats"
      className="scroll-mt-16 border-b border-(--foundry-rule)"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-22">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--foundry-ink-subtle)">
              <span className="text-(--foundry-accent)">02</span> / Export Formats
            </p>
            <h2 className="mt-3 font-serif font-normal text-3xl sm:text-4xl leading-[1.06] tracking-tight text-(--foundry-ink)">
              One document, three{" "}
              <em className="italic font-normal">export</em> formats.
            </h2>
          </div>
          <p className="text-sm leading-[1.65] text-(--foundry-ink-muted) max-w-md">
            Export with clean formatting whether you are sharing a report,
            saving an offline page, or keeping plain source files.
          </p>
        </div>

        {/* Full-Width Spec Matrix */}
        <div className="border border-(--foundry-rule) bg-(--foundry-sheet) grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-(--foundry-rule)">
          {FORMATS.map((fmt) => (
            <article
              key={fmt.code}
              className="p-7 lg:p-9 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between pb-5 border-b border-(--foundry-rule)">
                  <span className="font-mono text-3xl lg:text-4xl font-medium tracking-[-0.04em] text-(--foundry-ink)">
                    {fmt.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-(--foundry-accent)">
                    {fmt.tag}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl tracking-[-0.015em] text-(--foundry-ink)">
                  {fmt.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-(--foundry-ink-muted)">
                  {fmt.description}
                </p>
              </div>

              <dl className="mt-8 pt-4 border-t border-(--foundry-rule) divide-y divide-(--foundry-rule)/70">
                {fmt.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 flex items-baseline justify-between gap-3 text-xs"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-(--foundry-ink-subtle)">
                      {spec.label}
                    </dt>
                    <dd className="text-(--foundry-ink) font-medium text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
