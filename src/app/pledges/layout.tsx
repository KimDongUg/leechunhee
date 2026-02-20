import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "핵심 공약",
  description:
    "이춘희 세종특별자치시장 후보의 5대 핵심 공약 - 행정수도 완성, 교통 혁신, 경제 활성화, 주거 안정, 복지 강화. 문제 인식부터 해결책, 기대 효과까지 투명하게 공개합니다.",
  openGraph: {
    title: "핵심 공약 | 이춘희",
    description:
      "세종시의 완성과 시민의 삶의 질 향상을 위한 이춘희의 다섯 가지 핵심 약속",
  },
};

export default function PledgesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
