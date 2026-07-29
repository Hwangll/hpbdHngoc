import type { Metadata } from "next";
import { Be_Vietnam_Pro, Dancing_Script, Lora } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const display = Lora({ variable: "--font-display", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"] });
const body = Be_Vietnam_Pro({ variable: "--font-body", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"] });
const handwriting = Dancing_Script({ variable: "--font-handwriting", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const title = "Bức thư xuyên thời gian";
  const description = "Một món quà sinh nhật viết cho tình yêu của anh.";

  return {
    title,
    description,
    icons: { icon: "/favicon.svg" },
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: `${origin}/og.png`, width: 1680, height: 941, alt: "Chưa được viết — vì đang đợi chúng mình." }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${origin}/og.png`],
    },
  };
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="vi"><body className={`${display.variable} ${body.variable} ${handwriting.variable}`}>{children}</body></html>; }
