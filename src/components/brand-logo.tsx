"use client";

import React from "react";
import Link from "next/link";

interface BrandIconProps {
  className?: string;
  size?: number;
  variant?: "default" | "foundry";
}

/**
 * BrandIcon Component
 * Crisp press-mark emblem for MDForge.
 */
export const BrandIcon: React.FC<BrandIconProps> = ({
  className = "w-6 h-6",
  size,
  variant = "default",
}) => {
  const baseClass =
    variant === "foundry"
      ? "shrink-0 rounded-xs bg-(--foundry-ink) text-(--foundry-bg) flex items-center justify-center font-mono font-medium text-[10px] tracking-wider select-none relative"
      : "shrink-0 rounded-[3px] bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 border border-zinc-700/50 dark:border-zinc-300/50 flex items-center justify-center font-mono font-bold text-[11px] select-none";

  return (
    <div
      style={size ? { width: size, height: size } : undefined}
      className={`${baseClass} ${className}`}
    >
      <span>MD</span>
      {variant === "foundry" && (
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-(--foundry-accent)"
        />
      )}
    </div>
  );
};

interface BrandLogoProps {
  href?: string;
  showVersion?: boolean;
  version?: string;
  className?: string;
  isDarkThemeContext?: boolean;
  variant?: "default" | "foundry";
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  href = "/",
  showVersion = false,
  version = "",
  className = "",
  isDarkThemeContext,
  variant = "default",
}) => {
  const isFoundry = variant === "foundry";

  const content = (
    <div
      className={`flex items-center gap-2.5 group transition-opacity hover:opacity-85 ${className}`}
    >
      <BrandIcon className={isFoundry ? "w-6 h-6" : "w-6.5 h-6.5"} variant={variant} />
      <div className="flex items-baseline gap-2">
        <span
          className={
            isFoundry
              ? "font-serif font-medium text-[19px] tracking-[-0.02em] leading-none text-(--foundry-ink)"
              : `font-semibold text-sm tracking-tight ${
                  isDarkThemeContext ? "text-white" : "text-zinc-900 dark:text-zinc-100"
                }`
          }
        >
          MDForge
        </span>
        {showVersion && (
          <span
            className={
              isFoundry
                ? "text-[10px] font-mono uppercase tracking-[0.12em] text-(--foundry-ink-subtle)"
                : `text-[10px] font-medium font-mono px-1.5 py-0.5 rounded-sm border ${
                    isDarkThemeContext
                      ? "bg-zinc-800/90 border-zinc-700 text-zinc-300"
                      : "bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                  }`
            }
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
