import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Smart LLM Gateway · Build Command Center",
  description:
    "Beginner-friendly step-by-step handbook, skills roadmap, AI prompt blueprint, and persistent Vercel-backed progress tracker for building a production Smart LLM Cost, Semantic Cache & Routing Gateway.",
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem("llm-gateway-theme");
    if (saved === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {
    document.documentElement.classList.add("dark");
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased bg-zinc-50 text-zinc-900 dark:bg-[#09090b] dark:text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200 min-h-screen transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
