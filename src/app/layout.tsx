import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  fallback: [
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "sans-serif",
  ],
});

export const metadata: Metadata = {
  title: "Hariharan's Portfolio - Digital Creative",
  description:
    "The digital home for Hariharan's creations. Portfolio showcasing innovative design, development projects, and creative ventures.",
  keywords: ["portfolio", "designer", "developer", "creative", "projects"],
  authors: [{ name: "Hariharan Murugan" }],
  creator: "Hariharan Murugan",
  openGraph: {
    title: "Hariharan's Portfolio - Digital Creative",
    description:
      "The digital home for Hariharan's creations. Portfolio showcasing innovative design, development projects, and creative ventures.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hariharan's Portfolio - Digital Creative",
    description: "The digital home for Hariharan's creations.",
  },
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 
                  (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
                document.documentElement.className = theme;
              } catch (e) {
                document.documentElement.className = 'dark';
              }
            `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
