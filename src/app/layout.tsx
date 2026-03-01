import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Wahyu Prayoga",
  description:
    "Personal portfolio — a full-stack developer specializing in React, Next.js, and Node.js. Building beautiful, performant digital experiences.",
  keywords: ["developer", "portfolio", "React", "Next.js", "full-stack", "frontend"],
  openGraph: {
    title: "Wahyu Prayoga— Full-Stack Developer",
    description: "Building digital experiences with React, Next.js & Framer Motion.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} grain`}
        style={{ fontFamily: "var(--font-space), var(--font-inter), system-ui, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
