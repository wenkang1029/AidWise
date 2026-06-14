import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MockDataProvider } from "@/context/MockDataContext";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AidWise — AI-Powered NGO Crowdfunding Platform",
  description:
    "Transparent, verified, and accountable charitable giving powered by AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col md:flex-row bg-slate-50 text-slate-900 font-sans">
        <MockDataProvider>
          <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
        </MockDataProvider>
      </body>
    </html>
  );
}
