"use client";

import { motion } from "motion/react";
import { useState } from "react";

type Props = { src: string; caption: string; variant?: "first" | "present" | "future" | "old" | "final" };

export function PolaroidPhoto({ src, caption, variant = "first" }: Props) {
  const [failed, setFailed] = useState(false);
  return (
    <motion.figure className={`polaroid polaroid--${variant}`} initial={{ opacity: 0, scale: 0.97, rotate: variant === "first" ? -4 : 2 }} whileInView={{ opacity: 1, scale: 1, rotate: variant === "first" ? -2 : 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
      {failed ? <div className="photo-placeholder"><span>một khung hình<br />đang chờ được thay</span></div> : <img src={src} alt={caption} onError={() => setFailed(true)} />}
      <figcaption>{caption}</figcaption>
    </motion.figure>
  );
}
