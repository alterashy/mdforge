"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  FileText,
  Cpu,
  GraduationCap,
  Briefcase,
  CheckSquare,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import { TEMPLATES, Template } from "@/lib/templates";

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  FileText,
  Cpu,
  GraduationCap,
  Briefcase,
  CheckSquare,
};

export const DashboardTemplates: React.FC = () => {
  const router = useRouter();

  const handleSelectTemplate = (template: Template) => {
    localStorage.setItem("markdown_draft", template.content);
    localStorage.setItem("mdforge_draft", template.content);
    router.push("/editor");
  };

  return (
    <section id="templates" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
            <Layers className="w-3.5 h-3.5" />
            <span>Curated Starters</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Quick-Start Templates
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Choose a pre-configured template optimized for print layout, math equations, and diagrams.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {TEMPLATES.map((tpl) => {
          const IconComponent = ICON_MAP[tpl.icon] || FileText;

          return (
            <div
              key={tpl.id}
              onClick={() => handleSelectTemplate(tpl)}
              className="group relative flex flex-col justify-between p-5 rounded-2xl border transition-all duration-200 cursor-pointer bg-white hover:border-blue-500 hover:shadow-lg dark:bg-slate-900/90 dark:border-slate-800 dark:hover:border-blue-500 border-slate-200"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white dark:bg-slate-800 dark:text-blue-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white transition-colors">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  {tpl.badge && (
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/60">
                      {tpl.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {tpl.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                  {tpl.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-blue-400">
                <span>Use Template</span>
                <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
