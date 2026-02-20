import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "이춘희 | 다시 뛰는 세종, 완성하는 행정수도",
    template: "%s | 이춘희",
  },
  description:
    "이춘희 세종특별자치시장 후보 공식 홈페이지. 다시 뛰는 세종, 완성하는 행정수도를 위한 5대 핵심 공약과 비전을 확인하세요.",
  keywords: ["이춘희", "세종시장", "세종특별자치시", "행정수도", "지방선거", "세종시 공약"],
  openGraph: {
    title: "이춘희 | 다시 뛰는 세종, 완성하는 행정수도",
    description: "이춘희 세종특별자치시장 후보 공식 홈페이지",
    type: "website",
    locale: "ko_KR",
    siteName: "이춘희 공식 홈페이지",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="antialiased">
        <Header />
        <main className="pt-16 sm:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
