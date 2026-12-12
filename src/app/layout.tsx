import type { Metadata } from "next";
import { Architects_Daughter, Geist_Mono } from "next/font/google";
import "./globals.css";

const architectsDaughter = Architects_Daughter({
  weight: "400",
  variable: "--font-architects-daughter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Scribble Notes",
  description:
    "Take notes, create tasks, and manage your ideas with Scribble Notes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${architectsDaughter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-notebook flex min-h-full flex-col">{children}</body>
    </html>
  );
}
