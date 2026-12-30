import type { Metadata } from "next";
import { Newsreader, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "MDForge: Markdown Editor and PDF Exporter",
  description:
    "Turn Markdown into clean PDFs and standalone HTML with live preview, KaTeX math formulas, and Mermaid diagrams.",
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
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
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
