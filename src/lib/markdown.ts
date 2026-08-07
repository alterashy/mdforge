import MarkdownIt from "markdown-it";
import texmath from "markdown-it-texmath";
import katex from "katex";
import hljs from "highlight.js";

export const mdParser = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight: (str: string, lang: string): string => {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return (
          '<div class="max-w-full overflow-hidden"><pre class="hljs" style="max-width: 100%; overflow-x: auto;"><code>' +
          hljs.highlight(str, { language: lang, ignoreIllegals: true }).value +
          "</code></pre></div>"
        );
      } catch (__) {}
    }
    return (
      '<div class="max-w-full overflow-hidden"><pre class="hljs" style="max-width: 100%; overflow-x: auto;"><code>' +
      mdParser.utils.escapeHtml(str) +
      "</code></pre></div>"
    );
  },
});

mdParser.use(texmath, {
  engine: katex,
  delimiters: "dollars",
  katexOptions: { macros: { "\\RR": "\\mathbb{R}" } },
});

// Custom fence renderer for mermaid blocks
const defaultFence = mdParser.renderer.rules.fence;
mdParser.renderer.rules.fence = (tokens: any[], idx: number, options: any, env: any, self: any) => {
  const token = tokens[idx];
  if (token.info.trim() === "mermaid") {
    return `<div class="mermaid">${token.content}</div>`;
  }
  return defaultFence ? defaultFence(tokens, idx, options, env, self) : "";
};
