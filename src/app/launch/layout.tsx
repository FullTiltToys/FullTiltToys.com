import type { ReactNode } from "react";
import { Jost } from "next/font/google";

const otoFont = Jost({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-oto",
});

export default function LaunchLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div
      className={`${otoFont.variable} ${otoFont.className}`}
      style={{ background: "#0B0B0C", minHeight: "100%" }}
    >
      {children}
    </div>
  );
}
