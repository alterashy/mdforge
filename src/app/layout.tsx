import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MDForge — The Developer-First Markdown Publishing Workbench",
  description:
    "Transform Markdown into print-ready PDFs, standalone HTML documents, and presentation assets with real-time preview, KaTeX math formulas, and Mermaid diagrams.",
  keywords: [
    "markdown",
    "markdown-to-pdf",
    "developer tools",
    "katex",
    "mermaid",
    "mdforge",
    "document generator",
    "typesetting",
    "pdf export",
  ],
  authors: [{ name: "MDForge Team" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('mdforge_theme') || localStorage.getItem('com.markdownlivepreview_theme');
                  var isDark;
                  if (saved !== null) {
                    isDark = saved === 'dark';
                  } else {
                    // Respect OS colour scheme on first visit
                    isDark = !window.matchMedia('(prefers-color-scheme: light)').matches;
                  }
                  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
                  if (isDark) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="h-full font-sans antialiased">{children}</body>
    </html>
  );
}
