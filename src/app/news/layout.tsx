import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "소식/활동",
  description:
    "이춘희 세종특별자치시장 후보의 최신 활동 소식, 언론 보도, 공지사항을 확인하세요.",
};

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
