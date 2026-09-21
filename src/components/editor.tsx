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

    const extensions = useMemo(
      () => [
        markdown({ base: markdownLanguage, codeLanguages: languages }),
      ],
      []
    );

    useImperativeHandle(ref, () => ({
      scrollToRatio: (ratio: number) => {
        const scrollDOM = cmRef.current?.view?.scrollDOM;
        if (!scrollDOM) return;
        const maxScroll = scrollDOM.scrollHeight - scrollDOM.clientHeight;
        if (maxScroll > 0) {
          isProgrammaticScroll.current = true;
          scrollDOM.scrollTop = ratio * maxScroll;
          setTimeout(() => {
            isProgrammaticScroll.current = false;
          }, 50);
        }
      },
      focus: () => {
        cmRef.current?.view?.focus();
      },
    }));

    useEffect(() => {
      const scrollDOM = cmRef.current?.view?.scrollDOM;
      if (!scrollDOM || !onScrollRatio) return;

      const handleScroll = () => {
        if (isProgrammaticScroll.current) return;
        const maxScroll = scrollDOM.scrollHeight - scrollDOM.clientHeight;
        if (maxScroll <= 0) return;
        const ratio = scrollDOM.scrollTop / maxScroll;
        onScrollRatio(ratio);
      };

      scrollDOM.addEventListener("scroll", handleScroll, { passive: true });
      return () => {
        scrollDOM.removeEventListener("scroll", handleScroll);
      };
    }, [onScrollRatio]);

    return (
      <div className="h-full w-full overflow-hidden flex flex-col">
        <div className="flex-1 overflow-auto h-full">
          <CodeMirror
            ref={cmRef}
            value={value}
            height="100%"
            theme={isDark ? vscodeDark : vscodeLight}
            extensions={extensions}
            onChange={onChange}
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
