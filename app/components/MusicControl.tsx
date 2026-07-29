"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "../data/site-config";

export function MusicControl({ shouldStart }: { shouldStart: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null); const audioContext = useRef<AudioContext | null>(null); const resumeAfterVoice = useRef(false); const [playing, setPlaying] = useState(false); const [trackIndex, setTrackIndex] = useState(0); const [shouldPlay, setShouldPlay] = useState(false); const [soundEnabled, setSoundEnabled] = useState(true);
  const track = siteConfig.musicTracks[trackIndex];
  useEffect(() => { if (audioRef.current) audioRef.current.volume = 0.55; }, []);
  useEffect(() => { if (!shouldStart) return; const timer = window.setTimeout(() => setShouldPlay(true), 0); return () => window.clearTimeout(timer); }, [shouldStart]);
  useEffect(() => {
    const sound = (event: Event) => {
      if (!soundEnabled) return;
      const effect = (event as CustomEvent<string>).detail;
      const context = audioContext.current ?? new AudioContext();
      audioContext.current = context;
      const oscillator = context.createOscillator(); const gain = context.createGain();
      const notes = { seal: [230, 0.07], paper: [640, 0.045], stamp: [150, 0.05], fold: [420, 0.04] } as const;
      const [frequency, volume] = notes[effect as keyof typeof notes] ?? notes.paper;
      oscillator.type = effect === "paper" ? "triangle" : "sine"; oscillator.frequency.setValueAtTime(frequency, context.currentTime); oscillator.frequency.exponentialRampToValueAtTime(Math.max(80, frequency * 0.72), context.currentTime + 0.14);
      gain.gain.setValueAtTime(0.0001, context.currentTime); gain.gain.exponentialRampToValueAtTime(volume, context.currentTime + 0.012); gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.16);
      oscillator.connect(gain).connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime + 0.18);
    };
    window.addEventListener("story-sfx", sound); return () => window.removeEventListener("story-sfx", sound);
  }, [soundEnabled]);
  useEffect(() => {
    const handleVoiceNote = (event: Event) => {
      const audio = audioRef.current;
      if (!audio) return;
      const voiceIsPlaying = (event as CustomEvent<boolean>).detail;
      if (voiceIsPlaying) {
        resumeAfterVoice.current = !audio.paused;
        audio.pause();
      } else if (resumeAfterVoice.current) {
        resumeAfterVoice.current = false;
        audio.play().catch(() => {
          setPlaying(false);
          setShouldPlay(false);
        });
      }
    };
    window.addEventListener("voice-note-playback", handleVoiceNote);
    return () => window.removeEventListener("voice-note-playback", handleVoiceNote);
  }, []);
  useEffect(() => { const audio = audioRef.current; if (shouldPlay && audio) audio.play().catch(() => { setPlaying(false); setShouldPlay(false); }); }, [shouldPlay, trackIndex]);
  const changeTrack = (direction: -1 | 1) => { setTrackIndex((index) => (index + direction + siteConfig.musicTracks.length) % siteConfig.musicTracks.length); setShouldPlay(true); };
  const toggle = () => { const audio = audioRef.current; if (!audio) return; if (audio.paused) { setSoundEnabled(true); setShouldPlay(true); } else { audio.pause(); setShouldPlay(false); setSoundEnabled(false); } };
  return <div className="music-player"><audio ref={audioRef} loop preload="auto" src={track.src} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { setPlaying(false); setShouldPlay(false); }} /><div className={`music-control ${playing ? "is-playing" : ""}`} aria-label="Điều khiển nhạc nền và hiệu ứng"><button className="music-skip" type="button" onClick={() => changeTrack(-1)} aria-label="Bài trước">‹</button><button className="music-toggle" type="button" onClick={toggle} aria-label={playing ? "Tắt toàn bộ âm thanh" : "Phát nhạc và hiệu ứng"}><span className="sound-bars"><i /><i /><i /></span>{playing ? <b>Ⅱ</b> : <b>▶</b>}</button><span className="music-track"><b>{track.title}</b><small>{soundEnabled ? "nhạc & hiệu ứng" : "đã tắt âm thanh"}</small></span><button className="music-skip" type="button" onClick={() => changeTrack(1)} aria-label="Bài tiếp theo">›</button></div></div>;
}
