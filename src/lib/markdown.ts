import MarkdownIt from "markdown-it";
import texmath from "markdown-it-texmath";
import katex from "katex";
import hljs from "highlight.js";
import DOMPurify from "dompurify";

export const mdParser = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight: (str: string, lang: string): string => {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return (
          '<pre class="hljs"><code>' +
          hljs.highlight(str, { language: lang, ignoreIllegals: true }).value +
          "</code></pre>"
        );
      } catch (__) {}
    }
    return (
      '<pre class="hljs"><code>' +
      mdParser.utils.escapeHtml(str) +
      "</code></pre>"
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
    const rawContent = token.content;
    const escaped = mdParser.utils.escapeHtml(rawContent);
    return `<div class="mermaid" data-mermaid-source="${encodeURIComponent(rawContent)}">${escaped}</div>`;
  }
  return defaultFence ? defaultFence(tokens, idx, options, env, self) : "";
};

// Safe sanitize config for DOMPurify that preserves KaTeX math, SVGs, and custom attributes
const PURIFY_CONFIG = {
  ADD_TAGS: [
    "math",
    "annotation",
    "semantics",
    "mtext",
    "mn",
    "mo",
    "mi",
    "mspace",
    "mover",
    "munder",
    "munderover",
    "msup",
    "msub",
    "msubsup",
    "mfrac",
    "mroot",
    "msqrt",
    "mtable",
    "mtr",
    "mtd",
    "mlabeledtr",
    "mrow",
    "svg",
    "g",
    "path",
    "circle",
    "line",
    "rect",
    "polygon",
    "text",
    "tspan",
    "foreignObject",
  ],
  ADD_ATTR: [
    "aria-hidden",
    "viewBox",
    "d",
    "style",
    "fill",
    "stroke",
    "stroke-width",
    "data-mermaid-source",
    "target",
    "rel",
  ],
};

/**
 * Render Markdown string into sanitized HTML.
 */
export function renderMarkdown(content: string): string {
  const rawHtml = mdParser.render(content);
  if (typeof window !== "undefined") {
    return DOMPurify.sanitize(rawHtml, PURIFY_CONFIG) as unknown as string;
  }
  return rawHtml;
}
