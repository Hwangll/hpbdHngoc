"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "../data/site-config";
import { playStorySound, type StorySoundEffect } from "../lib/story-sound";

export function MusicControl({ shouldStart }: { shouldStart: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null); const audioContext = useRef<AudioContext | null>(null); const resumeAfterVoice = useRef(false); const [playing, setPlaying] = useState(false); const [trackIndex, setTrackIndex] = useState(0); const [shouldPlay, setShouldPlay] = useState(false); const [soundEnabled, setSoundEnabled] = useState(true);
  const track = siteConfig.musicTracks[trackIndex];
  useEffect(() => { if (audioRef.current) audioRef.current.volume = 0.26; }, []);
  useEffect(() => { if (!shouldStart) return; const timer = window.setTimeout(() => setShouldPlay(true), 0); return () => window.clearTimeout(timer); }, [shouldStart]);
  useEffect(() => {
    const sound = (event: Event) => {
      if (!soundEnabled) return;
      const effect = (event as CustomEvent<StorySoundEffect>).detail;
      const context = audioContext.current ?? new AudioContext();
      audioContext.current = context;
      void context.resume();

      const tone = (frequency: number, volume: number, duration: number, endFrequency = frequency * .72, delay = 0, type: OscillatorType = "sine") => {
        const start = context.currentTime + delay;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, start);
        oscillator.frequency.exponentialRampToValueAtTime(Math.max(70, endFrequency), start + duration);
        gain.gain.setValueAtTime(.0001, start);
        gain.gain.exponentialRampToValueAtTime(volume, start + .012);
        gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start(start);
        oscillator.stop(start + duration + .02);
      };

      const rustle = (volume: number, duration: number, frequency: number) => {
        const frameCount = Math.ceil(context.sampleRate * duration);
        const buffer = context.createBuffer(1, frameCount, context.sampleRate);
        const samples = buffer.getChannelData(0);
        for (let index = 0; index < frameCount; index += 1) {
          const envelope = Math.sin(Math.PI * index / frameCount);
          samples[index] = (Math.random() * 2 - 1) * envelope;
        }
        const source = context.createBufferSource();
        const filter = context.createBiquadFilter();
        const gain = context.createGain();
        filter.type = "bandpass";
        filter.frequency.value = frequency;
        filter.Q.value = .8;
        gain.gain.value = volume;
        source.buffer = buffer;
        source.connect(filter).connect(gain).connect(context.destination);
        source.start();
      };

      switch (effect) {
        case "paper": rustle(.035, .18, 1450); break;
        case "fold": rustle(.042, .24, 1050); tone(330, .018, .2, 210); break;
        case "seal": tone(235, .065, .18, 145); break;
        case "stamp": tone(155, .05, .12, 105); break;
        case "tap": tone(560, .018, .075, 460); break;
        case "switch": tone(430, .024, .11, 620); break;
        case "chime": tone(520, .026, .28, 690); tone(690, .018, .32, 880, .07); break;
        case "gift": tone(440, .025, .3, 590); tone(554, .023, .32, 740, .08); tone(659, .022, .38, 880, .16); break;
        case "candle": rustle(.026, .3, 2200); tone(760, .016, .34, 980, .12); break;
        case "restart": tone(360, .022, .24, 610); tone(540, .015, .28, 760, .08); break;
      }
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
  const changeTrack = (direction: -1 | 1) => { playStorySound("switch"); setTrackIndex((index) => (index + direction + siteConfig.musicTracks.length) % siteConfig.musicTracks.length); setShouldPlay(true); };
  const toggle = () => { const audio = audioRef.current; if (!audio) return; playStorySound("tap"); if (audio.paused) { setSoundEnabled(true); setShouldPlay(true); } else { audio.pause(); setShouldPlay(false); setSoundEnabled(false); } };
  return <div className="music-player"><audio ref={audioRef} loop preload="auto" src={track.src} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { setPlaying(false); setShouldPlay(false); }} /><div className={`music-control ${playing ? "is-playing" : ""}`} aria-label="Điều khiển nhạc nền và hiệu ứng"><button className="music-skip" type="button" onClick={() => changeTrack(-1)} aria-label="Bài trước">‹</button><button className="music-toggle" type="button" onClick={toggle} aria-label={playing ? "Tắt toàn bộ âm thanh" : "Phát nhạc và hiệu ứng"}><span className="sound-bars"><i /><i /><i /></span>{playing ? <b>Ⅱ</b> : <b>▶</b>}</button><span className="music-track"><b>{track.title}</b><small>{soundEnabled ? "nhạc & hiệu ứng" : "đã tắt âm thanh"}</small></span><button className="music-skip" type="button" onClick={() => changeTrack(1)} aria-label="Bài tiếp theo">›</button></div></div>;
}
