"use client";

import { motion } from "motion/react";
import { PolaroidPhoto } from "./PolaroidPhoto";

export function FinalSection({ onGift }: { onGift: () => void }) { return <section id="final" className="final-section"><div className="final-glow" /><div className="final-inner"><PolaroidPhoto src="/images/final.jpg" caption="Câu chuyện của chúng ta vẫn đang được viết tiếp." variant="final" /><motion.div className="final-copy" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}><p className="eyebrow">từ anh, với tất cả yêu thương</p><h2>Chúc mừng sinh nhật,<br /><em>tình yêu của anh.</em></h2><p>Phần còn lại của câu chuyện, anh muốn cùng em viết tiếp.</p><div className="final-actions"><button className="primary-button" type="button" onClick={onGift}>Anh có một món quà dành cho em</button><button className="secondary-button" type="button" onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" })}>Đọc lại từ đầu</button></div></motion.div></div></section>; }
