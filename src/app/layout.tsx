import type { Metadata } from "next";
import { Noto_Serif_KR, Noto_Sans_KR } from "next/font/google";
import Navigation from "@/components/Navigation";
import "./globals.css";

const serifFont = Noto_Serif_KR({
  variable: "--font-serif-ko",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const sansFont = Noto_Sans_KR({
  variable: "--font-sans-ko",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Midnight Muse — 미드나잇 뮤즈",
  description: "당신의 마음이 속삭이는 밤, 나를 찾는 타로 리추얼",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${serifFont.variable} ${sansFont.variable} antialiased`}
      >
        <Navigation />
        <main className="ml-60 min-h-screen bg-stars">
          {children}
        </main>
      </body>
    </html>
  );
}
