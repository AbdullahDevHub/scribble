import type { Metadata } from "next";
import { Architects_Daughter, Geist_Mono } from "next/font/google";
import "./globals.css";
import WakeBackend from "@/components/wake-backend";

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
      <body className="bg-notebook flex min-h-full flex-col">
        {children}
        <div className="absolute top-0 left-20 -z-1 flex h-full gap-0.5 sm:left-24 md:left-32">
          <div className="h-full w-0.75 bg-[#eaabbe]" />
          <div className="h-full w-0.75 bg-[#eaabbe]" />
        </div>
        <WakeBackend />
      </body>
    </html>
  );
}
