"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";

interface SplitPaneProps {
  left: React.ReactNode;
  right: React.ReactNode;
  defaultRatio?: number;
  minWidth?: number;
  className?: string;
}

export const SplitPane: React.FC<SplitPaneProps> = ({
  left,
  right,
  defaultRatio = 0.5,
  minWidth = 200,
  className = "",
}) => {
  const [ratio, setRatio] = useState<number>(defaultRatio);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Track responsive breakpoint reactively so layout updates on resize
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDoubleClick = useCallback(() => {
    setRatio(0.5);
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalWidth = rect.width;
      if (totalWidth <= 0) return;

      const offsetX = e.clientX - rect.left;
      const clampedX = Math.max(minWidth, Math.min(offsetX, totalWidth - minWidth));
      const newRatio = clampedX / totalWidth;
      setRatio(newRatio);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [isDragging, minWidth]);

  return (
    <div ref={containerRef} className={`split-container flex-col md:flex-row ${className}`}>
      {/* Left / Source Editor Pane */}
      <div
        className="editor-pane w-full md:h-full overflow-hidden flex flex-col border-b md:border-b-0 border-(--foundry-rule)"
        style={{
          width: isDesktop ? `${ratio * 100}%` : "100%",
          height: isDesktop ? "100%" : "50%",
        }}
      >
        <div className="h-7 px-3.5 shrink-0 border-b border-(--foundry-rule) bg-(--foundry-bg) flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-(--foundry-ink-subtle) select-none no-print">
          <span>
            <span className="text-(--foundry-accent)">01</span> / Source · Markdown
          </span>
          <span>UTF-8</span>
        </div>
        <div className="flex-1 min-h-0 overflow-hidden">{left}</div>
      </div>

      {/* Draggable Hairline Divider */}
      <div
        onMouseDown={handleMouseDown}
        onDoubleClick={handleDoubleClick}
        className={`split-divider hidden md:block ${isDragging ? "active" : ""}`}
        title="Drag to resize panes, or double click to reset 50/50"
      />

      {/* Right / Live Preview Pane */}
      <div
        className="preview-pane-shell flex-1 w-full md:h-full overflow-hidden flex flex-col"
        style={{
          width: isDesktop ? `${(1 - ratio) * 100}%` : "100%",
          height: isDesktop ? "100%" : "50%",
        }}
      >
        <div className="h-7 px-3.5 shrink-0 border-b border-(--foundry-rule) bg-(--foundry-bg) flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-(--foundry-ink-subtle) select-none no-print">
          <span>
            <span className="text-(--foundry-accent)">02</span> / Live Preview
          </span>
          <span>A4 Preview</span>
        </div>
        <div className="preview-pane-body flex-1 min-h-0 overflow-hidden">{right}</div>
      </div>
    </div>
  );
};
