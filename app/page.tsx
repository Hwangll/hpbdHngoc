"use client";

import { useState } from "react";
import { FinalEpilogue } from "./components/FinalEpilogue";
import { MusicControl } from "./components/MusicControl";
import { StoryJourney } from "./components/StoryJourney";

export default function Home() {
  const [started, setStarted] = useState(false);
  const [epilogueOpen, setEpilogueOpen] = useState(false);
  const [journeyKey, setJourneyKey] = useState(0);

  return (
    <main>
      <MusicControl shouldStart={started} />
      {epilogueOpen ? <FinalEpilogue onRestart={() => { setJourneyKey((key) => key + 1); setEpilogueOpen(false); }} /> : <StoryJourney key={journeyKey} onBegin={() => setStarted(true)} onEpilogue={() => setEpilogueOpen(true)} />}
    </main>
  );
}
