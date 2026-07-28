"use client";

import { AnimatePresence, motion } from "motion/react";

export function GiftModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return <AnimatePresence>{open && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose} role="presentation"><motion.div className="gift-modal" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 12, opacity: 0 }} onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="gift-title"><button className="close-button" type="button" onClick={onClose} aria-label="Đóng">×</button><div className="tiny-label">một cuộc hẹn nhỏ</div><h2 id="gift-title">Thay đồ đẹp nhé.</h2><p>[Thời gian] anh qua đón em.</p><span>Đây chỉ là lời nhắc để em dành trọn một buổi tối thật xinh.</span></motion.div></motion.div>}</AnimatePresence>;
}
