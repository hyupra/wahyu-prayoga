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
  title: "Wahyu Prayoga — IT Application Operations",
  description:
    "Personal portfolio of Wahyu Prayoga, an IT Application Operations professional specializing in SQL Server Always On administration, SharePoint/ECM, Docker Swarm, and DC–DRC disaster recovery.",
  keywords: [
    "IT Application Operations",
    "SQL Server",
    "Always On Availability Group",
    "SharePoint",
    "Docker Swarm",
    "disaster recovery",
    "portfolio",
  ],
  openGraph: {
    title: "Wahyu Prayoga — IT Application Operations",
    description: "SQL Server, SharePoint/ECM, Docker Swarm & DC–DRC disaster recovery.",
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
