import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abinaya M | IT Student & Java Developer Portfolio",
  description: "Portfolio of Abinaya M, a 3rd-year Information Technology student, Java developer, and active DSA problem solver. Explore campus collaboration tools, blockchain verification projects, and coding stats.",
  keywords: [
    "Abinaya M",
    "Java Developer",
    "Information Technology Student",
    "Software Engineer Portfolio",
    "Data Structures and Algorithms",
    "CampusConnect Project",
    "Blockchain Verification System",
    "Student Developer Portfolio"
  ],
  authors: [{ name: "Abinaya M" }],
  creator: "Abinaya M",
  openGraph: {
    title: "Abinaya M | IT Student & Java Developer Portfolio",
    description: "Explore the technical projects, coding profile metrics, and software engineering journey of Abinaya M.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abinaya M | IT Student & Java Developer Portfolio",
    description: "Explore the technical projects, coding profile metrics, and software engineering journey of Abinaya M.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-brand-dark text-slate-100 min-h-screen flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
