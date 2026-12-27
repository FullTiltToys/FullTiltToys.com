import type { Metadata } from "next";

import { oto } from "./config";
import { Oto } from "./oto";

export const metadata: Metadata = {
  metadataBase: new URL("https://fulltilttoys.com"),
  title: oto.title,
  description: oto.opening,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  openGraph: {
    title: oto.title,
    description: oto.opening,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: oto.title,
    description: oto.opening,
  },
};

export default function Page() {
  return <Oto />;
}
