import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zipfinder | 나에게 맞는 집을 찾다",
  description: "원하는 동네의 매매, 전세, 월세 매물을 편리하게 찾아보세요."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
