"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import gsap from "gsap";

export function HeroEnvelope({ onOpen }: { onOpen: () => void }) {
  const envelope = useRef<HTMLDivElement>(null); const reduce = useReducedMotion();
  const open = () => { if (reduce) { onOpen(); return; } const ctx = gsap.context(() => { const tl = gsap.timeline({ onComplete: onOpen }); tl.to(".wax-seal", { scale: 0.7, y: -32, opacity: 0, duration: 0.32, ease: "power2.in" }).to(".envelope-flap", { rotateX: 180, duration: 0.6, transformOrigin: "top", ease: "power2.inOut" }, "-=0.08").to(".letter-peek", { y: -125, duration: 0.72, ease: "power3.out" }, "-=0.18").to(".hero-copy", { opacity: 0, y: -8, duration: 0.35 }, "<"); }, envelope); return () => ctx.revert(); };
  return <section id="hero" className="hero"><div className="hero-orbit" /><motion.div className="hero-copy" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}><p className="eyebrow">một bức thư cho sinh nhật em</p><h1>Có những điều<br /><em>anh vẫn luôn muốn nói.</em></h1><p className="hero-intro">Không chỉ với em của ngày hôm nay,<br />mà với tất cả những ngày chúng ta đã và sẽ đi qua.</p></motion.div><div ref={envelope} className="envelope-scene"><div className="letter-peek"><span className="letter-monogram">H &amp; N</span><span className="letter-title">BỨC THƯ<br />XUYÊN THỜI GIAN</span><i /><i /><i /></div><div className="envelope"><div className="envelope-back" /><div className="envelope-flap" /><div className="envelope-front"><span className="envelope-crease" /></div><button className="wax-seal" type="button" onClick={open} aria-label="Mở lá thư đầu tiên"><b>H</b><span>n</span></button></div></div><button className="primary-button hero-button" onClick={open} type="button">Mở lá thư đầu tiên <span>↓</span></button><p className="scroll-note">mở khi em đã sẵn sàng</p></section>;
}
