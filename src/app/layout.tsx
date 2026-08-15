import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: `${siteConfig.name} | 법인보험 기반 정책자금 무료 진단`,
  description:
    "사업자번호와 대표자명만 입력하면 우리 회사에 맞는 정책자금 가능성을 빠르게 확인할 수 있습니다. 법인보험 데이터를 활용한 전문 컨설턴트의 맞춤 진단을 받아보세요.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-navy-900">{children}</body>
    </html>
  );
}
