"use client";

import React, { useMemo, useRef, useEffect, forwardRef, useImperativeHandle } from "react";
import CodeMirror, { ReactCodeMirrorRef } from "@uiw/react-codemirror";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { languages } from "@codemirror/language-data";
import { vscodeDark, vscodeLight } from "@uiw/codemirror-theme-vscode";

export interface EditorHandle {
  scrollToRatio: (ratio: number) => void;
  focus: () => void;
}

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  isDark?: boolean;
  onScrollRatio?: (ratio: number) => void;
}

export const Editor = forwardRef<EditorHandle, EditorProps>(
  ({ value, onChange, isDark = true, onScrollRatio }, ref) => {
    const cmRef = useRef<ReactCodeMirrorRef>(null);
    const isProgrammaticScroll = useRef(false);
    const scrollRafRef = useRef<number | null>(null);
    const cleanupScrollListener = useRef<(() => void) | null>(null);

    // Keep a stable ref to the callback so the scroll handler never goes stale
    // without needing to re-attach the listener.
    const onScrollRatioRef = useRef(onScrollRatio);
    useEffect(() => { onScrollRatioRef.current = onScrollRatio; });

    const extensions = useMemo(
      () => [markdown({ base: markdownLanguage, codeLanguages: languages })],
      []
    );

    useImperativeHandle(ref, () => ({
      scrollToRatio: (ratio: number) => {
        const scrollDOM = cmRef.current?.view?.scrollDOM;
        if (!scrollDOM) return;
        const maxScroll = scrollDOM.scrollHeight - scrollDOM.clientHeight;
        isProgrammaticScroll.current = true;
        // Instant assignment — .cm-scroller has scroll-behavior: auto in CSS
        scrollDOM.scrollTop = maxScroll > 0 ? ratio * maxScroll : 0;
        // Clear flag after the browser finishes processing the scroll event
        requestAnimationFrame(() => {
          isProgrammaticScroll.current = false;
        });
      },
      focus: () => {
        cmRef.current?.view?.focus();
      },
    }));

    // Attach scroll listener once via onCreateEditor; store cleanup for unmount.
    const handleCreateEditor = (view: { scrollDOM: HTMLElement }) => {
      const scrollDOM = view.scrollDOM;

      const handleScroll = () => {
        if (isProgrammaticScroll.current) return;
        // RAF-throttle: emit at most once per animation frame (≤60fps)
        if (scrollRafRef.current !== null) return;
        scrollRafRef.current = requestAnimationFrame(() => {
          scrollRafRef.current = null;
          const maxScroll = scrollDOM.scrollHeight - scrollDOM.clientHeight;
          if (maxScroll <= 0) return;
          onScrollRatioRef.current?.(scrollDOM.scrollTop / maxScroll);
        });
      };

      scrollDOM.addEventListener("scroll", handleScroll, { passive: true });

      // Store cleanup so the unmount effect can remove it
      cleanupScrollListener.current = () => {
        scrollDOM.removeEventListener("scroll", handleScroll);
        if (scrollRafRef.current !== null) {
          cancelAnimationFrame(scrollRafRef.current);
          scrollRafRef.current = null;
        }
      };
    };

    // Clean up scroll listener on unmount
    useEffect(() => {
      return () => {
        cleanupScrollListener.current?.();
      };
    }, []);

    return (
      <div className="workbench-editor h-full w-full overflow-hidden flex flex-col bg-(--foundry-bg)">
        <div className="flex-1 overflow-auto h-full">
          <CodeMirror
            ref={cmRef}
            value={value}
            height="100%"
            theme={isDark ? vscodeDark : vscodeLight}
            extensions={extensions}
            onChange={onChange}
            onCreateEditor={handleCreateEditor}
            className="h-full text-sm font-mono"
            basicSetup={{
              lineNumbers: true,
              foldGutter: false,
              highlightActiveLine: true,
              autocompletion: false,
            }}
          />
        </div>
      </div>
    );
  }
);

Editor.displayName = "Editor";
