"use client";
/* eslint-disable @next/next/no-img-element -- this is a user-supplied local keepsake with a visual fallback. */

import { motion } from "motion/react";
import { useState } from "react";
import { siteConfig } from "../data/site-config";
import { playStorySound } from "../lib/story-sound";
import { GiftModal } from "./GiftModal";

const particles = Array.from({ length: 24 }, (_, index) => ({
  left: `${(index * 37) % 96 + 2}%`,
  top: `${(index * 61) % 88 + 4}%`,
  delay: `${(index % 8) * -0.8}s`,
}));

export function FinalEpilogue({ onRestart }: { onRestart: () => void }) {
  const [giftOpen, setGiftOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const date = siteConfig.currentBirthdayDisplay.replaceAll(".", " · ");

  return <motion.section className="final-epilogue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} aria-label="Phần kết sinh nhật">
    <div className="epilogue-photo" aria-hidden="true">{imageFailed ? <div className="epilogue-photo-fallback" /> : <img src={siteConfig.epilogueImage} alt="" onError={() => setImageFailed(true)} />}</div>
    <div className="epilogue-overlay" aria-hidden="true" />
    <div className="epilogue-particles" aria-hidden="true">{particles.map((particle, index) => <i key={index} style={{ left: particle.left, top: particle.top, animationDelay: particle.delay }} />)}</div>
    <motion.div className="epilogue-progress" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} aria-label="Hành trình đã hoàn thành"><span>01 ✓</span><span>02 ✓</span><span>03 ✓</span><span>04 ✓</span></motion.div>
    <motion.div className="epilogue-copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <p className="epilogue-date">{date}</p>
      <h1>Chúc mừng sinh nhật,<br /><em>cô gái anh yêu.</em></h1>
      <p className="epilogue-body">Đây là bốn lá thư anh đã viết.<br />Phần còn lại của câu chuyện,<br />anh muốn cùng em viết tiếp.</p>
      <p className="epilogue-quote">Hẹn gặp em ở tất cả những ngày sau này.</p>
      <div className="epilogue-actions"><button className="epilogue-gift-button" type="button" onClick={() => { playStorySound("gift"); setGiftOpen(true); }}>Nhận món quà của em <span>↗</span></button><button className="epilogue-restart" type="button" onClick={onRestart}>Đọc lại từ đầu</button></div>
    </motion.div>
    <GiftModal open={giftOpen} onClose={() => setGiftOpen(false)} />
  </motion.section>;
}
