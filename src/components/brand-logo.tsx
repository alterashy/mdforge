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
 * 2D Press Clamp emblem for MDForge — unified ink press-clamp body with
 * a cantilevered vermilion proof fold that lifts gently on parent `.group:hover`.
 */
export const BrandIcon: React.FC<BrandIconProps> = ({
  className = "size-6",
  size,
  variant = "foundry",
}) => {
  const isFoundry = variant === "foundry";
  const inkClass = isFoundry
    ? "fill-(--foundry-ink)"
    : "fill-zinc-900 dark:fill-zinc-100";
  const accentClass = isFoundry
    ? "fill-(--foundry-accent)"
    : "fill-[#c44328] dark:fill-[#e25d40]";

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      overflow="visible"
      aria-hidden="true"
      width={size}
      height={size}
      className={`shrink-0 select-none ${size ? "" : className}`}
    >
      <path
        d="M 5 4 H 17.5 V 13.5 H 27 V 28 H 5 V 22 H 19 V 18.5 H 5 Z"
        className={`${inkClass} transition-colors duration-150`}
      />
      <path
        d="M 20.5 4 L 27 10.5 H 20.5 Z"
        className={`${accentClass} transition-[fill,transform] duration-200 ease-out group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0`}
      />
    </svg>
  );
};

interface BrandLogoProps {
  href?: string;
  showVersion?: boolean;
  version?: string;
  className?: string;
  isDarkThemeContext?: boolean;
  variant?: "default" | "foundry";
  size?: "sm" | "md";
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  href = "/",
  showVersion = false,
  version = "",
  className = "",
  isDarkThemeContext,
  variant = "foundry",
  size = "md",
}) => {
  const isFoundry = variant === "foundry";
  const isSmall = size === "sm";

  const content = (
    <div
      className={`inline-flex items-center ${isSmall ? "gap-2" : "gap-2.5"} group ${className}`}
    >
      <BrandIcon
        className={isSmall ? "size-4.5" : isFoundry ? "size-6" : "size-6.5"}
        variant={variant}
      />
      <div className="flex items-baseline gap-2">
        <span
          className={
            isFoundry
              ? `font-serif ${isSmall ? "text-[16px]" : "text-[19px]"} tracking-[-0.02em] leading-none text-(--foundry-ink)`
              : `${isSmall ? "text-xs" : "text-sm"} tracking-tight leading-none ${
                  isDarkThemeContext
                    ? "text-white"
                    : "text-zinc-900 dark:text-zinc-100"
                }`
          }
        >
          <span className="font-semibold">MD</span>
          <span className="font-normal">Forge</span>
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
