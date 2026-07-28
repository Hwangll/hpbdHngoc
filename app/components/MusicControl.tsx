"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "../data/site-config";

export function MusicControl({ shouldStart }: { shouldStart: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null); const [playing, setPlaying] = useState(false); const [trackIndex, setTrackIndex] = useState(0); const [shouldPlay, setShouldPlay] = useState(false);
  const track = siteConfig.musicTracks[trackIndex];
  useEffect(() => { if (audioRef.current) audioRef.current.volume = 0.55; }, []);
  useEffect(() => { if (shouldStart) setShouldPlay(true); }, [shouldStart]);
  useEffect(() => { const audio = audioRef.current; if (shouldPlay && audio) audio.play().catch(() => { setPlaying(false); setShouldPlay(false); }); }, [shouldPlay, trackIndex]);
  const changeTrack = (direction: -1 | 1) => { setTrackIndex((index) => (index + direction + siteConfig.musicTracks.length) % siteConfig.musicTracks.length); setShouldPlay(true); };
  const toggle = () => { const audio = audioRef.current; if (!audio) return; if (audio.paused) setShouldPlay(true); else { audio.pause(); setShouldPlay(false); } };
  return <div className="music-player"><audio ref={audioRef} loop preload="auto" src={track.src} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { setPlaying(false); setShouldPlay(false); }} /><div className={`music-control ${playing ? "is-playing" : ""}`} aria-label="Điều khiển nhạc nền"><button className="music-skip" type="button" onClick={() => changeTrack(-1)} aria-label="Bài trước">‹</button><button className="music-toggle" type="button" onClick={toggle} aria-label={playing ? "Tạm dừng nhạc" : "Phát nhạc"}><span className="sound-bars"><i /><i /><i /></span>{playing ? <b>Ⅱ</b> : <b>▶</b>}</button><span className="music-track"><b>{track.title}</b><small>{track.artist}</small></span><button className="music-skip" type="button" onClick={() => changeTrack(1)} aria-label="Bài tiếp theo">›</button></div></div>;
}
