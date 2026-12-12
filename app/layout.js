import { DM_Sans, Space_Grotesk } from "next/font/google";
import { siteUrl } from "./data/site";
import "./globals.css";

const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Pritam Kumar — Software Engineer",
  description: "Pritam Kumar builds full stack products, AI knowledge systems, and dependable data platforms.",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  alternates: { canonical: "/" },
  openGraph: { title: "Pritam Kumar — Software Engineer", description: "Ideas into impact. Full stack products, data systems, and AI experiences.", type: "website" },
  twitter: { card: "summary_large_image", title: "Pritam Kumar — Software Engineer", description: "Full stack products, data systems, and AI experiences." },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body className={`${body.variable} ${display.variable}`}>{children}</body></html>;
}
