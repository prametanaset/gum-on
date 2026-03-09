import type { Metadata } from "next";
import { Noto_Sans_Thai, Fredoka } from "next/font/google";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-body",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const fredoka = Fredoka({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GUMON — Innovative Functional Gummy for Energy & Recovery",
  description:
    "กัมมี่เชิงฟังก์ชันสุดน่ารัก เพิ่มพลังและฟื้นฟูร่างกายโดยไม่ต้องพึ่งคาเฟอีน — Caffeine-free energy gummy designed for students and young professionals in Thailand.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body
        className={`${notoSansThai.variable} ${fredoka.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
