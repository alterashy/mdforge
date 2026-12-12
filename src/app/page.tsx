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
  const [isDark, setIsDark] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
    const savedTheme =
      localStorage.getItem("mdforge_theme") ||
      localStorage.getItem("com.markdownlivepreview_theme");
    if (savedTheme !== null) {
      setIsDark(savedTheme === "dark");
    } else if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      setIsDark(true);
    } else {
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

  return (
    <div className="min-h-screen w-full flex flex-col bg-(--foundry-bg) text-(--foundry-ink) transition-colors duration-150 selection:bg-(--foundry-accent) selection:text-[#FCFBF8]">
      <DashboardHeader
        isDark={isDark}
        isMounted={isMounted}
        onToggleTheme={setIsDark}
      />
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
