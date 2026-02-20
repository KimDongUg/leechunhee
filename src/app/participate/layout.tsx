import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "시민 참여",
};

export default function ParticipateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
