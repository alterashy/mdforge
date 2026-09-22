"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  RiFileTextLine,
  RiCpuLine,
  RiGraduationCapLine,
  RiBriefcaseLine,
  RiCheckboxLine,
  RiArrowRightUpLine,
  RiStackLine,
  type RemixiconComponentType,
} from "@remixicon/react";
import { TEMPLATES, Template } from "@/lib/templates";

const ICON_MAP: Record<string, RemixiconComponentType> = {
  FileText: RiFileTextLine,
  Cpu: RiCpuLine,
  GraduationCap: RiGraduationCapLine,
  Briefcase: RiBriefcaseLine,
  CheckSquare: RiCheckboxLine,
};

export const DashboardTemplates: React.FC = () => {
  const router = useRouter();

  const handleSelectTemplate = (template: Template) => {
    localStorage.setItem("markdown_draft", template.content);
    localStorage.setItem("mdforge_draft", template.content);
    router.push("/editor");
  };

  return (
    <section id="templates" className="scroll-mt-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
            <RiStackLine className="w-3.5 h-3.5" />
            <span>Curated Starters</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Quick-Start Templates
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
            Pre-configured templates optimized for print layout, math equations, and diagrams.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TEMPLATES.map((tpl) => {
          const IconComponent = ICON_MAP[tpl.icon] || RiFileTextLine;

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
              className="group relative flex flex-col justify-between p-5 rounded-xl border border-zinc-200 bg-white hover:border-zinc-400 dark:bg-zinc-900/60 dark:border-zinc-800 dark:hover:border-zinc-700 transition-colors duration-150 cursor-pointer outline-none focus-visible:border-blue-500"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 flex items-center justify-center">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  {tpl.badge && (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                      {tpl.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                  {tpl.title}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                  {tpl.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-medium text-blue-600 dark:text-blue-400">
                <span>Use Template</span>
                <RiArrowRightUpLine className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
