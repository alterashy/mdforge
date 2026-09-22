"use client";

import React from "react";
import Link from "next/link";

interface BrandIconProps {
  className?: string;
  size?: number;
}

/**
 * BrandIcon Component
 * To replace with official icon in the future, simply replace the placeholder
 * inside with your official <svg> or <Image src="/logo.svg" />.
 */
export const BrandIcon: React.FC<BrandIconProps> = ({ className = "w-6 h-6", size }) => {
  return (
    <div
      style={size ? { width: size, height: size } : undefined}
      className={`shrink-0 rounded-[5px] bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 border border-zinc-700/50 dark:border-zinc-300/50 flex items-center justify-center font-mono font-bold text-[11px] select-none ${className}`}
    >
      {/* --- PLACEHOLDER ICON (Replace with official SVG / Image when ready) --- */}
      <span>MD</span>
      {/* ---------------------------------------------------------------------- */}
    </div>
  );
};

interface BrandLogoProps {
  href?: string;
  showVersion?: boolean;
  version?: string;
  className?: string;
  isDarkThemeContext?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  href = "/",
  showVersion = false,
  version = "",
  className = "",
  isDarkThemeContext,
}) => {
  const content = (
    <div className={`flex items-center space-x-2.5 group transition-opacity hover:opacity-90 ${className}`}>
      <BrandIcon className="w-6.5 h-6.5" />
      <div className="flex items-center gap-1.5">
        <span
          className={`font-semibold text-sm tracking-tight ${
            isDarkThemeContext ? "text-white" : "text-zinc-900 dark:text-zinc-100"
          }`}
        >
          MDForge
        </span>
        {showVersion && (
          <span
            className={`text-[10px] font-medium font-mono px-1.5 py-0.5 rounded-sm border ${
              isDarkThemeContext
                ? "bg-zinc-800/90 border-zinc-700 text-zinc-300"
                : "bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
            }`}
          >
            {version}
          </span>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} title="MDForge">
        {content}
      </Link>
    );
  }

  return content;
};
