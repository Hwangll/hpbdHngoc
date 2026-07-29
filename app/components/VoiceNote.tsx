"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const waveform = [9, 15, 23, 13, 31, 19, 38, 25, 45, 29, 17, 35, 51, 33, 43, 21, 29, 47, 37, 55, 31, 42, 25, 36, 19, 45, 28, 39, 22, 31, 17, 11];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "00:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

export function VoiceNote({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [unavailable, setUnavailable] = useState(false);
  const progress = duration > 0 ? currentTime / duration : 0;

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio && !audio.paused) {
        audio.pause();
        window.dispatchEvent(new CustomEvent("voice-note-playback", { detail: false }));
      }
    };
  }, []);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio || unavailable) return;

    if (audio.paused) {
      audio.play().catch(() => setUnavailable(true));
    } else {
      audio.pause();
    }
  };

  const seek = (value: number) => {
    const audio = audioRef.current;
    if (!audio || duration <= 0) return;
    audio.currentTime = value;
    setCurrentTime(value);
  };

  return (
    <aside className={`voice-note${playing ? " is-playing" : ""}${unavailable ? " is-unavailable" : ""}`} aria-label="Thư thoại bí mật">
      <audio
        ref={audioRef}
        preload="metadata"
        src={src}
        onLoadedMetadata={(event) => {
          setDuration(event.currentTarget.duration);
          setUnavailable(false);
        }}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onPlay={() => {
          setPlaying(true);
          window.dispatchEvent(new CustomEvent("voice-note-playback", { detail: true }));
        }}
        onPause={() => {
          setPlaying(false);
          window.dispatchEvent(new CustomEvent("voice-note-playback", { detail: false }));
        }}
        onEnded={() => {
          setPlaying(false);
          setCurrentTime(0);
          window.dispatchEvent(new CustomEvent("voice-note-playback", { detail: false }));
        }}
        onError={() => {
          setPlaying(false);
          setUnavailable(true);
        }}
      />

      <div className="voice-note-heading">
        <span className="voice-cassette" aria-hidden="true"><i /><i /><b /></span>
        <div>
          <span>Voice note bí mật</span>
          <p>Có vài điều anh muốn tự nói với em.</p>
        </div>
      </div>

      <div className="voice-note-player">
        <button
          className="voice-note-toggle"
          type="button"
          onClick={togglePlayback}
          disabled={unavailable}
          aria-label={playing ? "Tạm dừng thư thoại" : "Nghe thư thoại"}
        >
          <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
        </button>

        <div className="voice-waveform">
          <div className="voice-waveform-bars" aria-hidden="true">
            {waveform.map((height, index) => (
              <i
                key={`${height}-${index}`}
                className={index / waveform.length <= progress ? "is-past" : undefined}
                style={{ "--bar-height": `${height}px` } as CSSProperties}
              />
            ))}
          </div>
          <input
            type="range"
            min="0"
            max={duration || 1}
            step="0.01"
            value={currentTime}
            onChange={(event) => seek(Number(event.target.value))}
            disabled={unavailable || duration <= 0}
            aria-label="Tua thư thoại"
          />
        </div>

        <time aria-label={`${formatTime(currentTime)} trên ${formatTime(duration)}`}>
          {unavailable ? "chờ bản thu" : `${formatTime(currentTime)} / ${formatTime(duration)}`}
        </time>
      </div>
    </aside>
  );
}
