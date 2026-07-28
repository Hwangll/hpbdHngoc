import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Caveat } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({ variable: "--font-display", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"] });
const body = DM_Sans({ variable: "--font-body", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"] });
const handwritten = Caveat({ variable: "--font-hand", subsets: ["latin", "latin-ext"], weight: ["400", "500"] });

export const metadata: Metadata = { title: "Bức thư xuyên thời gian", description: "Một món quà sinh nhật viết cho tình yêu của anh.", icons: { icon: "/favicon.svg" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="vi"><body className={`${display.variable} ${body.variable} ${handwritten.variable}`}>{children}</body></html>; }
