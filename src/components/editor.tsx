"use client";

import React, { useMemo } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { languages } from "@codemirror/language-data";
import { vscodeDark } from "@uiw/codemirror-theme-vscode";

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
}

export const Editor: React.FC<EditorProps> = ({ value, onChange }) => {
  const extensions = useMemo(
    () => [markdown({ base: markdownLanguage, codeLanguages: languages })],
    []
  );

  return (
    <div className="h-full w-full overflow-hidden flex flex-col bg-slate-950 border-r border-slate-800">
      <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs font-semibold text-slate-400 tracking-wider uppercase flex justify-between items-center no-print">
        <span>Markdown Input</span>
        <span className="text-slate-500 font-mono text-[10px]">CodeMirror 6</span>
      </div>
      <div className="flex-1 overflow-auto">
        <CodeMirror
          value={value}
          height="100%"
          theme={vscodeDark}
          extensions={extensions}
          onChange={onChange}
          className="h-full text-sm"
        />
      </div>
    </div>
  );
};
