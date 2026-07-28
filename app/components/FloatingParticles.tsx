"use client";

import { motion, useReducedMotion } from "motion/react";

export function FloatingParticles() {
  const reduce = useReducedMotion();
  const particles = [{ x: "8%", y: "22%", s: 4, d: 10 }, { x: "87%", y: "17%", s: 3, d: 13 }, { x: "75%", y: "74%", s: 5, d: 12 }, { x: "13%", y: "81%", s: 2, d: 9 }, { x: "56%", y: "12%", s: 3, d: 11 }];
  return <div className="particles" aria-hidden="true">{particles.map((p, i) => <motion.i key={i} style={{ left: p.x, top: p.y, width: p.s, height: p.s }} animate={reduce ? {} : { y: [0, -16, 0], opacity: [0.08, 0.24, 0.08] }} transition={{ duration: p.d, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }} />)}</div>;
}
