"use client";

import { useState } from "react";
import { FinalEpilogue } from "./components/FinalEpilogue";
import { MusicControl } from "./components/MusicControl";
import { StoryJourney } from "./components/StoryJourney";
import { siteConfig } from "./data/site-config";
import { playStorySound } from "./lib/story-sound";

function UnwrittenPage({ onContinue }: { onContinue: () => void }) {
  return (
    <section className="unwritten-page paper-texture" aria-label="Chương tiếp theo">
      <div className="unwritten-glow unwritten-glow--rose" aria-hidden="true" />
      <div className="unwritten-glow unwritten-glow--blue" aria-hidden="true" />
      <div className="unwritten-hearts" aria-hidden="true">
        {Array.from({ length: 9 }, (_, index) => <i key={index}>♥</i>)}
      </div>

      <div className="unwritten-content">
        <p className="unwritten-eyebrow"><span /> Chương tiếp theo <b>♥</b> <span /></p>
        <h1>
          <span>chưa được viết.</span>
          <em>Vì đang đợi chúng mình.</em>
        </h1>
        <div className="unwritten-vow">
          <span aria-hidden="true">“</span>
          <p>Mỗi ngày bên em sẽ là một dòng mới —<br />dịu dàng, vụng về, nhưng là của riêng hai đứa.</p>
          <span aria-hidden="true">”</span>
        </div>
        <button type="button" onClick={() => { playStorySound("chime"); onContinue(); }}>
          <span className="unwritten-button-label">Viết tiếp cùng anh</span>
          <span className="unwritten-button-arrow" aria-hidden="true">→</span>
        </button>
        <small>{siteConfig.coupleInitials} <b>·</b> từ hôm nay đến thật lâu sau này</small>
      </div>
    </section>
  );
}

export default function Home() {
  const [started, setStarted] = useState(false);
  const [ending, setEnding] = useState<"journey" | "unwritten" | "epilogue">("journey");
  const [journeyKey, setJourneyKey] = useState(0);

  return (
    <main>
      <MusicControl shouldStart={started} />
      {ending === "epilogue" ? <FinalEpilogue onRestart={() => { playStorySound("restart"); setJourneyKey((key) => key + 1); setEnding("journey"); }} /> : ending === "unwritten" ? <UnwrittenPage onContinue={() => setEnding("epilogue")} /> : <StoryJourney key={journeyKey} onBegin={() => setStarted(true)} onEpilogue={() => setEnding("unwritten")} />}
    </main>
  );
}
