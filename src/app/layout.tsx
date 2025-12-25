import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdullahi Hussein | Software Engineer",
  description:
    "Portfolio of Abdullahi Hussein - Software Engineer specializing in building scalable web applications and digital experiences.",
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: "Abdullahi Hussein" }],
  creator: "Abdullahi Hussein",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Abdullahi Hussein | Software Engineer",
    description:
      "Portfolio of Abdullahi Hussein - Software Engineer specializing in building scalable web applications.",
    siteName: "Abdullahi Hussein Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdullahi Hussein | Software Engineer",
    description:
      "Portfolio of Abdullahi Hussein - Software Engineer specializing in building scalable web applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#020617",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {/* Noise texture overlay */}
        <div className="noise-overlay" aria-hidden="true" />

        {/* Main content */}
        {children}
      </body>
    </html>
  );
}
