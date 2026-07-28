"use client";

import { useEffect, useState } from "react";

const items = [["hero", "Bắt đầu"], ["first", "Ngày mới quen"], ["present", "Hiện tại"], ["future", "Một năm sau"], ["old", "Khi đã già"]] as const;
export function TimelineProgress() { const [active, setActive] = useState("hero"); useEffect(() => { const observers = items.map(([id]) => { const el = document.getElementById(id); return el ? new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setActive(id); }, { threshold: 0.4 }).observe(el) : undefined; }); return () => observers.forEach((observer) => observer?.disconnect()); }, []); return <nav className="timeline" aria-label="Dòng thời gian">{items.map(([id, label]) => <button key={id} className={active === id ? "active" : ""} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })}><i /><span>{label}</span></button>)}</nav>; }
