import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { TrackerProvider } from "@/components/TrackerProvider";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mehad's Build Log · Smart LLM Gateway",
  description:
    "Private build handbook, skills roadmap, prompt blueprint, chunk timestamps, and Vercel-backed session log for Smart LLM Gateway.",
  robots: {
    index: false,
    follow: false,
  },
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
      className={`dark ${jakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased bg-[#f6f4ee] text-[#16161a] dark:bg-[#0b0c0f] dark:text-[#f4f4f5] studio-grid min-h-screen selection:bg-amber-500/30 transition-colors duration-200">
        <TrackerProvider>{children}</TrackerProvider>
      </body>
    </html>
  );
}
