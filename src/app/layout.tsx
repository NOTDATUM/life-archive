import type { Metadata } from "next";

import { AppLayout } from "@/components/app-layout";

import "./globals.css";

export const metadata: Metadata = {
  title: "Life Archive",
  description: "Personal life archive web application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}