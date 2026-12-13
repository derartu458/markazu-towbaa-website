
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "At-Tawbaa Center | Chiro",
    template: "%s | At-Tawbaa Center",
  },
  description:
    "At-Tawbaa Center for Memorizing and Teaching the Holy Quran with the Ten Qira'at in Chiro City, Ethiopia.",
  applicationName: "At-Tawbaa Center",
  keywords: [
    "At-Tawbaa Center",
    "Quran",
    "Quran Memorization",
    "Ten Qira'at",
    "Tajweed",
    "Chiro",
    "Ethiopia",
  ],
  authors: [{ name: "At-Tawbaa Center" }],
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="om" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
