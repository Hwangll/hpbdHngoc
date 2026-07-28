"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "../data/site-config";

export function MusicControl({ shouldStart }: { shouldStart: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null); const [playing, setPlaying] = useState(false);
  useEffect(() => { if (shouldStart && audioRef.current) { audioRef.current.volume = 0.3; audioRef.current.play().then(() => setPlaying(true)).catch(() => undefined); } }, [shouldStart]);
  const toggle = () => { const a = audioRef.current; if (!a) return; if (playing) { a.pause(); setPlaying(false); } else { a.play().then(() => setPlaying(true)).catch(() => undefined); } };
  return <><audio ref={audioRef} loop src={siteConfig.musicSrc} /><button className={`music-control ${playing ? "is-playing" : ""}`} onClick={toggle} type="button" aria-label={playing ? "Tắt nhạc" : "Bật nhạc"}><span className="sound-bars"><i /><i /><i /></span><span>{playing ? "Đang phát" : "Âm nhạc"}</span></button></>;
}
