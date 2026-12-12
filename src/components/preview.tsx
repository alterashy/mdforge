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
    const scrollRafRef = useRef<number | null>(null);
    const mermaidTimerRef = useRef<NodeJS.Timeout | null>(null);

    // Stable ref so the scroll handler always calls the latest callback
    // without needing to re-attach the listener.
    const onScrollRatioRef = useRef(onScrollRatio);
    useEffect(() => { onScrollRatioRef.current = onScrollRatio; });

    const renderedHtml = useMemo(() => {
      return renderMarkdown(markdown);
    }, [markdown]);

    useImperativeHandle(ref, () => ({
      scrollToRatio: (ratio: number) => {
        const container = scrollContainerRef.current;
        if (!container) return;
        const maxScroll = container.scrollHeight - container.clientHeight;
        isProgrammaticScroll.current = true;
        container.scrollTop = maxScroll > 0 ? ratio * maxScroll : 0;
        // rAF clears the flag after the browser processes the scroll event,
        // preventing the programmatic scroll from echoing back as a user scroll.
        requestAnimationFrame(() => {
          isProgrammaticScroll.current = false;
        });
      },
    }));

    // Scroll listener — attached once, RAF-throttled to emit at most once per frame
    useEffect(() => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const handleScroll = () => {
        if (isProgrammaticScroll.current) return;
        // RAF-throttle: emit at most once per animation frame (≤60fps)
        if (scrollRafRef.current !== null) return;
        scrollRafRef.current = requestAnimationFrame(() => {
          scrollRafRef.current = null;
          if (!container) return;
          const maxScroll = container.scrollHeight - container.clientHeight;
          if (maxScroll <= 0) return;
          onScrollRatioRef.current?.(container.scrollTop / maxScroll);
        });
      };

      container.addEventListener("scroll", handleScroll, { passive: true });
      return () => {
        container.removeEventListener("scroll", handleScroll);
        if (scrollRafRef.current !== null) {
          cancelAnimationFrame(scrollRafRef.current);
          scrollRafRef.current = null;
        }
      };
    }, []);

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
        <div id="preview-wrapper" className="proof-sheet-stage">
          <div className="proof-sheet">
            <div
              ref={contentRef}
              id="output"
              className={`content markdown-body ${isDark ? "markdown-body-dark" : "markdown-body-light"}`}
              dangerouslySetInnerHTML={{ __html: renderedHtml }}
            />
          </div>
        </div>
      </div>
    );
  }
);

Preview.displayName = "Preview";
