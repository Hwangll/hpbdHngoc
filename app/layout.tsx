import type { Metadata } from "next";
import { Be_Vietnam_Pro, Dancing_Script, Lora } from "next/font/google";
import "./globals.css";

const display = Lora({ variable: "--font-display", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"] });
const body = Be_Vietnam_Pro({ variable: "--font-body", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"] });
const handwriting = Dancing_Script({ variable: "--font-handwriting", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = { title: "Bức thư xuyên thời gian", description: "Một món quà sinh nhật viết cho tình yêu của anh.", icons: { icon: "/favicon.svg" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="vi"><body className={`${display.variable} ${body.variable} ${handwriting.variable}`}>{children}</body></html>; }
