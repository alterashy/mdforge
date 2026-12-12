"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { RiArrowRightUpLine } from "@remixicon/react";
import { TEMPLATES, Template } from "@/lib/templates";

export const DashboardTemplates: React.FC = () => {
  const router = useRouter();

  const handleSelectTemplate = (template: Template) => {
    localStorage.setItem("markdown_draft", template.content);
    localStorage.setItem("mdforge_draft", template.content);
    router.push("/editor");
  };

  return (
    <section
      id="templates"
      className="scroll-mt-16 border-b border-(--foundry-rule)"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--foundry-ink-subtle)">
              <span className="text-(--foundry-accent)">01</span> / Starter Templates
            </p>
            <h2 className="mt-3 font-serif font-normal text-3xl sm:text-4xl leading-[1.06] tracking-tight text-(--foundry-ink)">
              Start from a{" "}
              <em className="italic font-normal">ready</em> template.
            </h2>
            <p className="mt-4 text-sm leading-[1.65] text-(--foundry-ink-muted) max-w-sm">
              Ready to use templates set up for clean print margins, KaTeX math,
              and Mermaid diagrams. Pick any template to open it in the editor.
            </p>

            <div className="mt-8 pt-4 border-t border-(--foundry-rule) flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-(--foundry-ink-subtle) max-w-sm">
              <span>Available</span>
              <span className="text-(--foundry-ink)">
                {String(TEMPLATES.length).padStart(2, "0")} Templates
              </span>
            </div>
          </div>

          {/* Right Template List */}
          <div className="lg:col-span-8 border-t border-(--foundry-rule)">
            {TEMPLATES.map((tpl, index) => {
              const serial = String(index + 1).padStart(2, "0");

              return (
                <div
                  key={tpl.id}
                  onClick={() => handleSelectTemplate(tpl)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelectTemplate(tpl);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="group border-b border-(--foundry-rule) py-6 sm:py-7 px-2 sm:px-4 -mx-2 sm:-mx-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 hover:bg-(--foundry-surface)/75 transition-colors duration-150 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-(--foundry-accent)"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                    {/* Index Number */}
                    <span className="font-mono text-xs text-(--foundry-ink-subtle) group-hover:text-(--foundry-accent) transition-colors shrink-0">
                      {serial}
                    </span>

                    {/* Title, Category & Description */}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-serif text-xl sm:text-2xl leading-tight tracking-[-0.015em] text-(--foundry-ink) group-hover:text-(--foundry-accent) transition-colors">
                          {tpl.title}
                        </h3>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-(--foundry-ink-subtle)">
                          · {tpl.category}
                        </span>
                        {tpl.badge && (
                          <span className="font-mono text-[10px] uppercase tracking-widest px-1.5 py-0.5 border border-(--foundry-accent)/40 bg-(--foundry-accent-soft) text-(--foundry-accent)">
                            {tpl.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-(--foundry-ink-muted) max-w-xl">
                        {tpl.description}
                      </p>
                    </div>
                  </div>

                  {/* Action Indicator */}
                  <div className="pl-8 sm:pl-4 shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-(--foundry-ink-subtle) group-hover:text-(--foundry-ink) transition-colors">
                    <span>Load</span>
                    <RiArrowRightUpLine className="w-3.5 h-3.5 text-(--foundry-accent) transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
