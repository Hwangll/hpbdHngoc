"use client";

import { useState } from "react";
import { FinalEpilogue } from "./components/FinalEpilogue";
import { MusicControl } from "./components/MusicControl";
import { StoryJourney } from "./components/StoryJourney";

function UnwrittenPage({ onContinue }: { onContinue: () => void }) {
  return <section className="unwritten-page paper-texture" aria-label="Chương tiếp theo">
    <p>Chương tiếp theo</p>
    <h1>chưa được viết.</h1>
    <span className="unwritten-line" aria-hidden="true" />
    <strong>Mình cùng viết nhé.</strong>
    <button type="button" onClick={onContinue}>Lật sang trang tiếp theo <span>→</span></button>
  </section>;
}

export default function Home() {
  const [started, setStarted] = useState(false);
  const [ending, setEnding] = useState<"journey" | "unwritten" | "epilogue">("journey");
  const [journeyKey, setJourneyKey] = useState(0);

  return (
    <main>
      <MusicControl shouldStart={started} />
      {ending === "epilogue" ? <FinalEpilogue onRestart={() => { setJourneyKey((key) => key + 1); setEnding("journey"); }} /> : ending === "unwritten" ? <UnwrittenPage onContinue={() => setEnding("epilogue")} /> : <StoryJourney key={journeyKey} onBegin={() => setStarted(true)} onEpilogue={() => setEnding("unwritten")} />}
    </main>
  );
}
