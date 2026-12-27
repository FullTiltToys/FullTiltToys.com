import type { ReactNode } from "react";
import { Inter } from "next/font/google";

const otoFont = Inter({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-oto",
});

export default function LaunchLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <div className={otoFont.variable}>{children}</div>;
}
