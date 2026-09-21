"use client";

import React, { useState, useEffect } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { DashboardHero } from "@/components/dashboard-hero";
import { DashboardDraft } from "@/components/dashboard-draft";
import { DashboardTemplates } from "@/components/dashboard-templates";
import { DashboardFormats } from "@/components/dashboard-formats";
import { DashboardFeatures } from "@/components/dashboard-features";
import { DashboardFooter } from "@/components/dashboard-footer";

export default function Home() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
    const savedTheme = localStorage.getItem("mdforge_theme");
    if (savedTheme !== null) {
      setIsDark(savedTheme === "dark");
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      setIsDark(false);
    }
  }, []);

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

  if (!isMounted) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-900 text-slate-400 font-mono text-xs">
        Loading MDForge Workbench...
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-150">
      <DashboardHeader isDark={isDark} onToggleTheme={setIsDark} />
      <main className="flex-1">
        <DashboardHero />
        <DashboardDraft />
        <DashboardTemplates />
        <DashboardFormats />
        <DashboardFeatures />
      </main>
      <DashboardFooter />
    </div>
  );
}
