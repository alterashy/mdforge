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
  minWidth = 180,
  className = "",
}) => {
  const [ratio, setRatio] = useState<number>(defaultRatio);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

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
    <div
      ref={containerRef}
      className={`split-container flex-col md:flex-row ${className}`}
    >
      {/* Left / Editor Pane */}
      <div
        className="editor-pane w-full md:h-full overflow-hidden"
        style={{
          width: typeof window !== "undefined" && window.innerWidth >= 768 ? `${ratio * 100}%` : "100%",
          height: typeof window !== "undefined" && window.innerWidth < 768 ? "50%" : "100%",
        }}
      >
        {left}
      </div>

      {/* Draggable Divider */}
      <div
        onMouseDown={handleMouseDown}
        onDoubleClick={handleDoubleClick}
        className={`split-divider hidden md:block ${isDragging ? "active" : ""}`}
        title="Drag to resize panes, double-click to reset 50/50"
      />

      {/* Right / Preview Pane */}
      <div
        className="preview-pane flex-1 w-full md:h-full overflow-auto"
        style={{
          width: typeof window !== "undefined" && window.innerWidth >= 768 ? `${(1 - ratio) * 100}%` : "100%",
          height: typeof window !== "undefined" && window.innerWidth < 768 ? "50%" : "100%",
        }}
      >
        {right}
      </div>
    </div>
  );
};
