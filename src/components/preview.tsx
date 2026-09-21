"use client";

import React, {
  useEffect,
  useRef,
  useMemo,
  forwardRef,
  useImperativeHandle,
} from "react";
import { renderMarkdown } from "@/lib/markdown";
import "katex/dist/katex.min.css";
import "highlight.js/styles/github.css";

export interface PreviewHandle {
  scrollToRatio: (ratio: number) => void;
}

interface PreviewProps {
  markdown: string;
  isDark?: boolean;
  onScrollRatio?: (ratio: number) => void;
}

export const Preview = forwardRef<PreviewHandle, PreviewProps>(
  ({ markdown, isDark = true, onScrollRatio }, ref) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const isProgrammaticScroll = useRef(false);
    const mermaidTimerRef = useRef<NodeJS.Timeout | null>(null);

    const renderedHtml = useMemo(() => {
      return renderMarkdown(markdown);
    }, [markdown]);

    useImperativeHandle(ref, () => ({
      scrollToRatio: (ratio: number) => {
        const container = scrollContainerRef.current;
        if (!container) return;
        const maxScroll = container.scrollHeight - container.clientHeight;
        if (maxScroll > 0) {
          isProgrammaticScroll.current = true;
          container.scrollTop = ratio * maxScroll;
          setTimeout(() => {
            isProgrammaticScroll.current = false;
          }, 50);
        }
      },
    }));

    // Scroll listener for synchronization
    useEffect(() => {
      const container = scrollContainerRef.current;
      if (!container || !onScrollRatio) return;

      const handleScroll = () => {
        if (isProgrammaticScroll.current) return;
        const maxScroll = container.scrollHeight - container.clientHeight;
        if (maxScroll <= 0) return;
        const ratio = container.scrollTop / maxScroll;
        onScrollRatio(ratio);
      };

      container.addEventListener("scroll", handleScroll, { passive: true });
      return () => {
        container.removeEventListener("scroll", handleScroll);
      };
    }, [onScrollRatio]);

    // Mermaid rendering with individual node error boundary and debounce
    useEffect(() => {
      if (mermaidTimerRef.current) {
        clearTimeout(mermaidTimerRef.current);
      }

      mermaidTimerRef.current = setTimeout(async () => {
        if (!contentRef.current) return;
        const nodes = contentRef.current.querySelectorAll<HTMLElement>(".mermaid");
        if (nodes.length === 0) return;

        try {
          const mermaidModule = await import("mermaid");
          const mermaid = mermaidModule.default;
          mermaid.initialize({
            startOnLoad: false,
            securityLevel: "loose",
            theme: isDark ? "dark" : "default",
          });

          for (let i = 0; i < nodes.length; i++) {
            const node = nodes[i];
            const rawAttr = node.getAttribute("data-mermaid-source");
            const source = rawAttr ? decodeURIComponent(rawAttr) : node.textContent || "";
            if (!source.trim()) continue;

            const renderId = `mermaid-${Date.now()}-${i}`;
            try {
              const { svg } = await mermaid.render(renderId, source);
              node.innerHTML = svg;
              node.classList.remove("mermaid-error");
            } catch (err: any) {
              node.classList.add("mermaid-error");
              node.textContent = `Mermaid render error: ${err?.message || "Invalid diagram syntax"}`;
            }
          }
        } catch (error) {
          console.warn("Mermaid module error:", error);
        }
      }, 40);

      return () => {
        if (mermaidTimerRef.current) {
          clearTimeout(mermaidTimerRef.current);
        }
      };
    }, [renderedHtml, isDark]);

    return (
      <div
        ref={scrollContainerRef}
        id="preview"
        data-theme={isDark ? "dark" : "light"}
        className="preview-pane h-full w-full overflow-y-auto"
      >
        <div id="preview-wrapper" className="min-h-full">
          <div
            ref={contentRef}
            id="output"
            className={`content markdown-body ${isDark ? "markdown-body-dark" : "markdown-body-light"}`}
            dangerouslySetInnerHTML={{ __html: renderedHtml }}
          />
        </div>
      </div>
    );
  }
);

Preview.displayName = "Preview";
