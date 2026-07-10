import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OPRA Practice Hub",
  description:
    "A complete OPRA exam preparation platform with five 120-question practice sets, timed exams, subject practice, progress tracking, and mistake review.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "OPRA Practice Hub",
    description:
      "Practice with five complete OPRA-style exam sets, instant feedback, timed mock exams, and mistake review.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
