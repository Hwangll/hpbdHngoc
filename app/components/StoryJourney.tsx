"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChapterAtmosphere } from "./ChapterAtmosphere";
import { ChapterStageLighting } from "./ChapterStageLighting";
import { VoiceNote } from "./VoiceNote";
import { letters, promises, type Letter } from "../data/letters";
import { siteConfig } from "../data/site-config";

type AnimationState = "chapterIntro" | "closed" | "opening" | "reading" | "closing";

const timelineItems = ["Mới quen", "Hôm nay", "Một năm sau", "Mai này"] as const;
const sealOrbitText = "From H, through every time.";
const envelopePeekLines: Record<Letter["id"], string> = {
  first: "Anh vẫn nhớ ngày ấy…",
  present: "Chúc mừng sinh nhật em…",
  future: "Hẹn chúng ta một năm sau…",
  old: "Mình vẫn chọn nhau đến cuối cùng…",
};

function MemoryFrame({ letter, isDeveloping }: { letter: Letter; isDeveloping: boolean }) {
  const isPhotoMemory = letter.id === "first" || letter.id === "present" || letter.id === "future" || letter.id === "old";
  return <figure className={`story-memory story-memory--${letter.id}${isDeveloping ? " is-developing" : ""}`} aria-busy={isDeveloping || undefined}><div className={`story-memory-art${isPhotoMemory ? " story-memory-art--photo" : ""}`}>{isPhotoMemory ? <img src={letter.image} alt={letter.caption} /> : <><i /><i /><i /><span aria-hidden="true">{letter.number}</span></>}</div><figcaption>{letter.caption}</figcaption></figure>;
}

function playStorySound(effect: "seal" | "paper" | "stamp" | "fold") {
  window.dispatchEvent(new CustomEvent("story-sfx", { detail: effect }));
}

function Envelope({ onOpen, label, peekLine }: { onOpen: () => void; label: string; peekLine: string }) {
  return <div className="story-envelope paper-texture" aria-label={label}><div className="story-envelope-back" /><div className="story-envelope-letter" aria-hidden="true"><span className="story-envelope-peek-line">{peekLine}</span><strong>Gửi em</strong><i /><i /><i /></div><div className="story-envelope-front" /><div className="story-flap" /><button className="story-seal" type="button" onClick={onOpen} aria-label={label}><span className="story-seal-initials" aria-hidden="true"><b>{siteConfig.sealMonogram}</b></span><span className="story-seal-orbit" aria-hidden="true">{sealOrbitText.split("").map((character, index) => <i key={`${character}-${index}`} style={{ "--orbit-angle": `${-40 + index * (360 / sealOrbitText.length)}deg` } as CSSProperties}>{character === " " ? "\u00a0" : character}</i>)}</span></button></div>;
}

function OpenLetterButton({ className, onOpen, reduceMotion }: { className: string; onOpen: () => void; reduceMotion: boolean | null }) {
  return <motion.button className={className} type="button" onClick={onOpen} whileHover={reduceMotion ? {} : { y: -2 }} whileTap={{ scale: 0.98 }}>Mở lá thư</motion.button>;
}

function ChapterIntro({ letter, chapter, isIntro, onOpen, reduceMotion }: { letter: Letter; chapter: number; isIntro: boolean; onOpen: () => void; reduceMotion: boolean | null }) {
  const isReversed = letter.id === "present" || letter.id === "old";

  return <div className={`story-intro story-intro--${letter.id} ${isReversed ? "story-intro--reverse" : ""}`}>
    <div className="chapter-content">
      {isIntro && <header className="story-chapter-copy">
        {chapter === 0 && <p className="story-overline">một bức thư cho sinh nhật em</p>}
        <p className="story-number">LÁ THƯ SỐ <b className="story-number-stamp">{letter.number}</b></p>
        <h1>{letter.introTitleLines.map((line, index) => <span className={chapter === 0 && index > 0 ? "is-accent" : undefined} key={line}>{line}</span>)}</h1>
        <p className="story-subtitle">{letter.introSubtitleLines.map((line) => <span key={line}>{line}</span>)}</p>
        <svg className={`story-ink-line story-ink-line--${letter.id}`} viewBox="0 0 260 24" aria-hidden="true"><path d="M4 15 C 54 5, 95 20, 143 12 S 214 7, 255 14" /></svg>
        {chapter === 0 && <p className="story-lede">Không chỉ với em của ngày hôm nay, mà với tất cả những ngày chúng ta đã và sẽ đi qua.</p>}
        {letter.id === "future" && <p className="story-postmark">SEALED · {siteConfig.currentBirthdayDisplay} <b>—</b> OPEN · {siteConfig.nextBirthdayDisplay}</p>}
      </header>}
      <div className="story-envelope-group">
        <Envelope onOpen={onOpen} label={`Mở ${letter.title}`} peekLine={envelopePeekLines[letter.id]} />
        {isIntro && <OpenLetterButton className="story-open" onOpen={onOpen} reduceMotion={reduceMotion} />}
      </div>
    </div>
  </div>;
}

export function StoryJourney({ onBegin, onEpilogue }: { onBegin: () => void; onEpilogue: () => void }) {
  const [chapter, setChapter] = useState(0);
  const [paperChapter, setPaperChapter] = useState(0);
  const [state, setState] = useState<AnimationState>("chapterIntro");
  const [isNearLetterEnd, setIsNearLetterEnd] = useState(false);
  const [completedChapters, setCompletedChapters] = useState<Set<number>>(() => new Set());
  const [developingMemory, setDevelopingMemory] = useState<Letter["id"] | null>(null);
  const developedMemories = useRef(new Set<Letter["id"]>());
  const sheetRef = useRef<HTMLElement>(null);
  const closingTimer = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const chapterLetter = letters[chapter];
  const paperLetter = letters[paperChapter];
  const isReading = state === "reading";
  const isReadingSurface = isReading || state === "closing";
  const canOpen = state === "chapterIntro" || state === "closed";
  const isIntro = canOpen || state === "opening";
  const isFinal = paperChapter === letters.length - 1;

  useEffect(() => {
    if (state !== "chapterIntro") return;
    const frame = requestAnimationFrame(() => setState("closed"));
    return () => cancelAnimationFrame(frame);
  }, [chapter, state]);

  useEffect(() => {
    if (state !== "opening") return;
    const paperSound = window.setTimeout(() => playStorySound("paper"), 360);
    const revealLetter = window.setTimeout(() => setState("reading"), 1320);
    return () => {
      window.clearTimeout(paperSound);
      window.clearTimeout(revealLetter);
    };
  }, [state]);

  useEffect(() => {
    if (state !== "reading" || developingMemory !== paperLetter.id) return;
    const finishDeveloping = window.setTimeout(() => setDevelopingMemory(null), 1700);
    return () => window.clearTimeout(finishDeveloping);
  }, [developingMemory, paperLetter.id, state]);

  useEffect(() => {
    if (!isReadingSurface) {
      setIsNearLetterEnd(false);
      return;
    }

    let frame = 0;
    const updateEndCue = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const sheet = sheetRef.current;
        if (!sheet) return;
        const distanceToEnd = sheet.getBoundingClientRect().bottom - window.innerHeight;
        setIsNearLetterEnd(distanceToEnd <= Math.min(280, window.innerHeight * 0.28));
      });
    };

    updateEndCue();
    window.addEventListener("scroll", updateEndCue, { passive: true });
    window.addEventListener("resize", updateEndCue);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateEndCue);
      window.removeEventListener("resize", updateEndCue);
    };
  }, [isReadingSurface, paperChapter]);

  useEffect(() => () => {
    if (closingTimer.current !== null) window.clearTimeout(closingTimer.current);
  }, []);

  const openLetter = () => {
    if (!canOpen) return;
    onBegin();
    playStorySound("seal");
    setPaperChapter(chapter);
    if (!reduceMotion && !developedMemories.current.has(chapterLetter.id)) {
      developedMemories.current.add(chapterLetter.id);
      setDevelopingMemory(chapterLetter.id);
    } else {
      setDevelopingMemory(null);
    }
    if (reduceMotion) {
      playStorySound("paper");
      setState("reading");
      return;
    }
    setState("opening");
  };

  const closeLetter = () => {
    if (!isReading) return;
    playStorySound(isFinal ? "fold" : "paper");
    const nextCompletedChapters = new Set(completedChapters);
    nextCompletedChapters.add(paperChapter);
    setCompletedChapters(nextCompletedChapters);
    setState("closing");

    closingTimer.current = window.setTimeout(() => {
      if (isFinal) {
        onEpilogue();
        return;
      }
      const nextChapter = paperChapter + 1;
      window.scrollTo({ top: 0, behavior: "auto" });
      setChapter(nextChapter);
      window.setTimeout(() => playStorySound("stamp"), 280);
      setState("chapterIntro");
    }, reduceMotion ? 120 : 680);
  };

  const goToChapter = (nextChapter: number) => { if (nextChapter === chapter) return; window.scrollTo({ top: 0, behavior: "auto" }); setChapter(nextChapter); setState("chapterIntro"); };

  return <section className={`story story--${chapterLetter.id} story--${state} ${state === "closing" ? "story--reading" : ""} ${chapter === 0 ? "story--hero" : ""}`} aria-label="Bức thư xuyên thời gian">
    <div className="story-light" aria-hidden="true" /><div className="story-grain" aria-hidden="true" /><div className="story-stars" aria-hidden="true"><i /><i /><i /><i /></div>
    {isIntro && <ChapterStageLighting chapter={chapterLetter.id} />}
    {isIntro && <ChapterAtmosphere atmosphere={chapterLetter.atmosphere} />}
    <nav className={`story-timeline ${completedChapters.size === letters.length ? "is-journey-complete" : ""}`} aria-label="Dòng thời gian">{timelineItems.map((item, index) => {
      const remainsActive = paperChapter === index && state === "reading";
      const isPreview = chapter === index && !remainsActive;
      const isComplete = completedChapters.has(index);
      return <button key={item} type="button" aria-label={`Đến lá thư ${index + 1}: ${item}${isComplete ? " — đã đọc" : ""}`} aria-current={remainsActive || isPreview ? "step" : undefined} className={`${remainsActive ? "is-active" : ""} ${isPreview ? "is-preview" : ""} ${isComplete ? "is-complete" : ""}`} onClick={() => goToChapter(index)}><i aria-hidden="true" /><span>0{index + 1}</span><b>{item}</b></button>;
    })}<p className="story-timeline-complete" aria-live="polite">Bốn lá thư đã được gửi qua thời gian.</p></nav>
    <div className="story-stage">
      {isIntro && <svg className="story-time-thread" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="time-thread-gradient" x1="0%" x2="100%"><stop stopColor="#79abd5" /><stop offset="1" stopColor="#d98fa3" /></linearGradient></defs><path d={`M 942 300 C 780 270, 620 360, ${chapterLetter.id === "present" || chapterLetter.id === "old" ? 265 : 735} 305`} /></svg>}
      {isIntro && <ChapterIntro letter={chapterLetter} chapter={chapter} isIntro={isIntro} onOpen={openLetter} reduceMotion={reduceMotion} />}
      <div className="story-sheet-shell">
        <article ref={sheetRef} className={`story-sheet paper-texture${isNearLetterEnd ? " is-near-end" : ""}`} aria-live="polite">
          <div className="story-sheet-content">
            <div className="story-sheet-meta"><span>THƯ SỐ {paperLetter.number}</span><span>{paperLetter.headerNote ?? paperLetter.subtitle}</span></div>
            <div className="story-sheet-layout">
              <div className="story-copy">
                <p className="story-overline">{paperLetter.eyebrow}</p>
                <h2>{paperLetter.title}</h2>
                {paperChapter === 1 && <p className="story-birthday">{paperLetter.birthdayLine ?? `Happy Birthday, ${siteConfig.girlfriendName.startsWith("[") ? "em" : siteConfig.girlfriendName}`}</p>}
                <div className="story-letter-body">
                  {paperLetter.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {paperLetter.accent && <p className="story-accent">{paperLetter.accent}</p>}
                  {paperChapter === 2 && <div className="story-promises"><span>MỞ LẠI NGÀY <b>{siteConfig.nextBirthdayDisplay}</b></span>{promises.map((promise) => <p key={promise}>— {promise}</p>)}</div>}
                </div>
                {isFinal && paperLetter.finalQuote && <><blockquote className="story-final-quote">“{paperLetter.finalQuote}”</blockquote><div className="story-signature"><span>Yêu em,</span><b>{paperLetter.signature ?? "H."}</b><small>30 tháng 7, 2026</small></div></>}
              </div>
              <div className="story-keepsake-column"><MemoryFrame letter={paperLetter} isDeveloping={isReading && developingMemory === paperLetter.id} />{paperChapter === 1 && <VoiceNote src={siteConfig.voiceNoteSrc} />}</div>
            </div>
          </div>
          <button className="story-close-cue" type="button" onClick={closeLetter} tabIndex={isNearLetterEnd ? 0 : -1} aria-hidden={!isNearLetterEnd} aria-label={isFinal ? "Khép lá thư cuối" : "Khép lá thư"}>Khép lá thư <span aria-hidden="true">→</span></button>
          <div className="story-sheet-curl" aria-hidden="true" />
        </article>
      </div>
    </div>
  </section>;
}
