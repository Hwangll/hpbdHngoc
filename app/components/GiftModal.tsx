"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { siteConfig } from "../data/site-config";
import { playStorySound } from "../lib/story-sound";

const confetti = Array.from({ length: 22 }, (_, index) => ({
  left: `${(index * 31) % 88 + 6}%`,
  delay: `${(index % 7) * -0.22}s`,
  rotate: `${(index * 47) % 180}deg`,
}));

export function GiftModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [blownOut, setBlownOut] = useState(false);
  const closeGift = () => { playStorySound("tap"); setBlownOut(false); onClose(); };
  const blowOutCandles = () => { playStorySound("candle"); setBlownOut(true); };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="cake-gift-reveal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={closeGift} role="presentation">
          <motion.section className={`cake-gift-stage ${blownOut ? "is-blown-out" : ""}`} initial={{ opacity: 0, y: 22, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.97 }} onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="gift-title">
            <button className="cake-gift-close" type="button" onClick={closeGift} aria-label="Đóng">×</button>
            <div className="cake-gift-content">
              <p className="tiny-label">một điều ngọt ngào dành riêng cho em</p>
              <h2 id="gift-title">{siteConfig.giftTitle}</h2>
              <p className="cake-gift-message">{siteConfig.giftMessage}</p>
              <button className="birthday-cake" type="button" onClick={blowOutCandles} aria-label="Thổi nến" disabled={blownOut}>
                <span className="cake-candle cake-candle--two"><i className="candle-flame" /></span>
                <span className="cake-candle cake-candle--four"><i className="candle-flame" /></span>
                <span className="cake-top"><i /><i /><i /><i /></span>
                <span className="cake-layer cake-layer--top"><i /><i /><i /><i /><i /></span>
                <span className="cake-layer cake-layer--bottom"><i /><i /><i /><i /><i /></span>
                <span className="cake-plate" />
                {blownOut && <span className="cake-smoke" aria-hidden="true"><i /><i /></span>}
              </button>
              <p className="cake-gift-hint">{blownOut ? "Ước một điều thật đẹp." : "Chạm vào ngọn nến để thổi tắt chúng."}</p>
            </div>
            {blownOut && <div className="cake-confetti" aria-hidden="true">{confetti.map((piece, index) => <i key={index} style={{ left: piece.left, animationDelay: piece.delay, transform: `rotate(${piece.rotate})` }} />)}</div>}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
