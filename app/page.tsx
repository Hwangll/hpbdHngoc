"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { letters, nextBirthday, promises } from "./data/letters";
import { FloatingParticles } from "./components/FloatingParticles";
import { GiftModal } from "./components/GiftModal";
import { HeroEnvelope } from "./components/HeroEnvelope";
import { LetterSection } from "./components/LetterSection";
import { MusicControl } from "./components/MusicControl";
import { TimelineProgress } from "./components/TimelineProgress";
import { FinalSection } from "./components/FinalSection";

export default function Home() {
  const [opened, setOpened] = useState(false); const [giftOpen, setGiftOpen] = useState(false);
  useEffect(() => { const media = window.matchMedia("(prefers-reduced-motion: reduce)"); if (media.matches) return; const lenis = new Lenis({ lerp: 0.08, smoothWheel: true }); let frame = 0; const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); }; frame = requestAnimationFrame(raf); return () => { cancelAnimationFrame(frame); lenis.destroy(); }; }, []);
  const openLetter = () => { setOpened(true); window.setTimeout(() => document.getElementById("first")?.scrollIntoView({ behavior: "smooth", block: "start" }), 1750); };
  return <main><MusicControl shouldStart={opened} /><TimelineProgress /><HeroEnvelope onOpen={openLetter} /><LetterSection letter={letters[0]} action={{ label: "Đi đến hiện tại", target: "present" }} /><section className="present-wrap"><FloatingParticles /><LetterSection letter={letters[1]} action={{ label: "Gửi một lá thư đến tương lai", target: "future" }} /></section><LetterSection letter={letters[2]} action={{ label: "Mở lá thư cuối cùng", target: "old" }}><div className="future-seal"><div><small>OPEN AGAIN ON</small><strong>{nextBirthday}</strong></div><ul>{promises.map((promise) => <li key={promise}><span />{promise}</li>)}</ul></div></LetterSection><LetterSection letter={letters[3]} /><FinalSection onGift={() => setGiftOpen(true)} /><GiftModal open={giftOpen} onClose={() => setGiftOpen(false)} /></main>;
}
