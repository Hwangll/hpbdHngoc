import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const assetDirectory = "dist/client/assets";
const pageAsset = readdirSync(assetDirectory).find((file) => file.startsWith("page-") && file.endsWith(".js"));

test("the built story contains a reader-controlled entry point and all four letters", () => {
  assert.ok(pageAsset, "expected the build to emit a page client asset");
  const output = readFileSync(join(assetDirectory, pageAsset), "utf8");

  for (const text of [
    "Mở lá thư",
    "Gửi em yêu của ngày chúng ta mới quen",
    "Gửi em yêu của hiện tại",
    "Gửi chúng ta của một năm sau",
    "Gửi chúng ta khi đã già",
    "Khép lá thư cuối",
  ]) {
    assert.ok(output.includes(text), `expected the rendered client to include: ${text}`);
  }
});

test("opening a letter shows its reading sheet without borrowing the envelope position", () => {
  const source = readFileSync("app/components/StoryJourney.tsx", "utf8");
  const styles = readFileSync("app/globals.css", "utf8");

  assert.match(source, /useReducedMotion/);
  assert.match(source, /story-sheet/);
  assert.match(source, /setPaperChapter\(chapter\);\s*setState\("reading"\)/);
  assert.doesNotMatch(source, /foldedPaperScale/);
  assert.doesNotMatch(source, /foldedX/);
  assert.match(source, /window\.scrollTo\(\{ top: 0, behavior: "auto" \}\)/);
  assert.doesNotMatch(source, /scrollIntoView/);
  assert.match(styles, /prefers-reduced-motion/);
});

test("each chapter pauses on a large closed envelope before the reader opens it", () => {
  const source = readFileSync("app/components/StoryJourney.tsx", "utf8");
  const styles = readFileSync("app/globals.css", "utf8");

  assert.match(source, /"chapterIntro" \| "closed" \| "reading"/);
  assert.match(source, /setState\("reading"\)/);
  assert.match(source, /if \(!isIntro\) return/);
  assert.doesNotMatch(source, /disabled=\{!isIntro\}/);
  assert.match(styles, /\.story-seal \{ top:63%; transform:translate\(-50%,-50%\); \}/);
});

test("the closed envelope hides the single reading sheet and the hero remains crisp", () => {
  const source = readFileSync("app/components/StoryJourney.tsx", "utf8");
  const styles = readFileSync("app/globals.css", "utf8");

  assert.doesNotMatch(source, /story-sleeve/);
  assert.match(styles, /\.story--chapterIntro \.story-sheet[^}]*visibility:hidden/);
  assert.match(styles, /\.story--chapterIntro \.story-sheet-shell[^}]*position:absolute/);
  assert.match(styles, /\.story-chapter-copy h1[^}]*color:#243b53/);
  assert.match(styles, /\.story-chapter-copy h1 em[^}]*color:#d46f91/);
  assert.match(styles, /\.story--hero \.story-chapter-copy[^}]*opacity:1/);
});

test("the reading sheet is immersive, spacious, and never clips the letter body", () => {
  const styles = readFileSync("app/globals.css", "utf8");

  assert.match(styles, /\.story-sheet \{[^}]*width:min\(86vw,1440px\)/);
  assert.match(styles, /\.story-sheet \{[^}]*min-height:80vh/);
  assert.doesNotMatch(styles, /\.story-sheet \{[^}]*overflow:hidden/);
  assert.match(styles, /\.story-envelope \{[^}]*clamp\(520px,34vw,700px\)/);
});

test("the open reading sheet is horizontally centered independently of its animation transform", () => {
  const source = readFileSync("app/components/StoryJourney.tsx", "utf8");
  const styles = readFileSync("app/globals.css", "utf8");

  assert.match(styles, /\.story--reading \.story-sheet-shell \{[^}]*display:grid[^}]*place-items:start center/);
  assert.match(styles, /\.story--reading \.story-sheet \{[^}]*margin-inline:auto[^}]*animation:story-sheet-arrive \.46s/);
  assert.match(styles, /\.story--reading\.story--hero \.story-stage \{[^}]*display:block/);
  assert.match(styles, /@keyframes story-sheet-arrive \{[^}]*translateY\(18px\)[\s\S]*translateY\(0\)/);
  assert.match(source, /\{isIntro && <ChapterIntro/);
  assert.doesNotMatch(source, /clearProps: "transform"/);
});

test("the story uses restrained atmosphere, envelope, call-to-action, and timeline motion", () => {
  const styles = readFileSync("app/globals.css", "utf8");

  for (const animation of ["seal-glow", "cta-breathe", "active-marker-pulse"]) {
    assert.match(styles, new RegExp(`@keyframes ${animation}`));
  }

  assert.match(styles, /\.story--chapterIntro \.story-light[^}]*animation:none/);
  assert.match(styles, /\.story-envelope:hover \{[^}]*translateY\(-7px\)/);
  assert.match(styles, /\.story-envelope-group \.story-open[^}]*cta-breathe/);
  assert.match(styles, /\.story-timeline \.is-active i[^}]*active-marker-pulse/);
  assert.match(styles, /prefers-reduced-motion:reduce/);
});

test("timeline chapters stay clickable and visibly respond to hover", () => {
  const source = readFileSync("app/components/StoryJourney.tsx", "utf8");
  const styles = readFileSync("app/globals.css", "utf8");

  assert.match(source, /const goToChapter = \(nextChapter: number\) => \{ if \(nextChapter === chapter\) return; window\.scrollTo\(\{ top: 0, behavior: "auto" \}\); setChapter\(nextChapter\); setState\("chapterIntro"\); \}/);
  assert.doesNotMatch(source, /disabled=\{!isIntro\}/);
  assert.match(styles, /\.story-timeline button:hover \{[^}]*background:rgba\(255,253,255,\.5\)[^}]*translateX\(-5px\)/);
  assert.match(styles, /\.story-timeline button:hover i[^}]*box-shadow/);
  assert.match(styles, /@keyframes timeline-hover-glint/);
});

test("the document canvas follows the active chapter atmosphere below a reading sheet", () => {
  const styles = readFileSync("app/globals.css", "utf8");

  for (const chapter of ["first", "present", "future", "old"]) {
    assert.match(styles, new RegExp(`html:has\\(\\.story--${chapter}\\),body:has\\(\\.story--${chapter}\\)`));
  }

  assert.match(styles, /\.story--reading \{[^}]*overflow:visible[^}]*min-height:100dvh[^}]*height:auto/);
  assert.match(styles, /\.story--reading\.story--hero \{[^}]*height:auto/);
  assert.doesNotMatch(styles, /\.story--reading \{ overflow:clip/);
});

test("Vietnamese copy avoids the incomplete handwritten font", () => {
  const styles = readFileSync("app/globals.css", "utf8");
  assert.doesNotMatch(styles, /font-hand/);
});

test("birthday information comes from one Vietnamese-format site configuration", () => {
  const config = readFileSync("app/data/site-config.ts", "utf8");
  const letters = readFileSync("app/data/letters.ts", "utf8");
  const story = readFileSync("app/components/StoryJourney.tsx", "utf8");

  for (const value of ["2002-07-30", "30.07.2002", "2026-07-30", "30.07.2026", "2027-07-30", "30.07.2027"]) {
    assert.ok(config.includes(value), `expected canonical configuration to contain ${value}`);
  }
  assert.match(letters, /siteConfig\.nextBirthdayDisplay/);
  assert.match(letters, /Ngày 30 tháng 7 — ngày một cô gái đặc biệt xuất hiện trên thế giới/);
  assert.match(letters, /Niêm phong hôm nay — mở lại ngày \$\{siteConfig\.nextBirthdayDisplay\}/);
  assert.match(story, /paperLetter\.subtitle/);
  assert.doesNotMatch(`${letters}\n${story}`, /28\.07\.2027/);
});

test("all chapter intros share a stable editorial grid and envelope action group", () => {
  const source = readFileSync("app/components/StoryJourney.tsx", "utf8");
  const letters = readFileSync("app/data/letters.ts", "utf8");
  const styles = readFileSync("app/globals.css", "utf8");

  assert.match(letters, /introTitleLines: \["Gửi em yêu của", "hiện tại"\]/);
  assert.match(letters, /introTitleLines: \["Gửi chúng ta của", "một năm sau"\]/);
  assert.match(letters, /introTitleLines: \["Gửi chúng ta", "khi đã già"\]/);
  assert.match(source, /className={`story-intro story-intro--\$\{letter\.id\}/);
  assert.match(source, /story-envelope-group/);
  assert.match(styles, /\.story-intro \{[^}]*grid-template-columns:minmax\(440px,\.9fr\) minmax\(560px,1\.1fr\)/);
  assert.match(styles, /\.story-intro--reverse/);
  assert.match(styles, /\.story-envelope-group \{[^}]*gap:28px/);
  assert.match(styles, /\.story-envelope-group \.story-open[^}]*position:static/);
  assert.match(source, /story-time-thread/);
  assert.match(styles, /@keyframes time-thread-draw/);
  assert.doesNotMatch(styles, /min-height:\s*200vh/);
});

test("chapter atmosphere is an isolated safe-zone layer with clear scale and contrast", () => {
  const atmosphere = readFileSync("app/components/ChapterAtmosphere.tsx", "utf8");
  const lighting = readFileSync("app/components/ChapterStageLighting.tsx", "utf8");
  const letters = readFileSync("app/data/letters.ts", "utf8");
  const story = readFileSync("app/components/StoryJourney.tsx", "utf8");
  const styles = readFileSync("app/globals.css", "utf8");

  assert.match(story, /<ChapterAtmosphere atmosphere=\{chapterLetter\.atmosphere\} \/>/);
  assert.match(story, /<ChapterStageLighting chapter=\{chapterLetter\.id\} \/>/);
  assert.match(lighting, /chapter-background--\$\{chapter\}/);
  assert.match(lighting, /stage-light--envelope/);
  assert.match(lighting, /stage-light--title/);
  assert.match(story, /aria-label=\{`Đến lá thư \$\{index \+ 1\}: \$\{item\}`\}/);
  assert.match(atmosphere, /postalMarks/);
  assert.match(letters, /atmosphere:/);
  for (const text of [
    "FIRST DELIVERY",
    "30 JUL 2026",
    "Một ngày đặc biệt nhất trong năm.",
    "Một lá thư chỉ được mở vào năm sau.",
    "Khi thời gian đã dịu lại.",
  ]) {
    assert.ok(letters.includes(text), `expected chapter atmosphere to include: ${text}`);
  }
  assert.match(story, /OPEN · \{siteConfig\.nextBirthdayDisplay\}/);
  for (const position of ["behind-envelope-right", "behind-envelope-left", "below-envelope-left", "below-copy-offset", "background-upper-center", "background-upper-left"]) {
    assert.ok(letters.includes(`position: "${position}"`), `expected safe placement preset: ${position}`);
  }
  assert.match(styles, /\.chapter-atmosphere__mark--top-right-cropped/);
  assert.match(letters, /opacity: 0\.38/);
  assert.match(letters, /opacity: 0\.4/);
  assert.match(letters, /opacity: 0\.11/);
  assert.match(styles, /\.story-intro \{[^}]*isolation:isolate[^}]*overflow:hidden/);
  assert.match(styles, /\.chapter-background \{[^}]*position:absolute[^}]*z-index:0[^}]*inset:-20%[^}]*overflow:visible[^}]*pointer-events:none/);
  assert.match(styles, /\.chapter-content \{[^}]*position:relative[^}]*z-index:2/);
  assert.match(styles, /\.chapter-atmosphere \{[^}]*position:absolute[^}]*pointer-events:none[^}]*z-index:1/);
  assert.match(styles, /\.story-sheet-layout \.story-copy \{[^}]*position:relative[^}]*z-index:2/);
  assert.match(styles, /\.story-sheet-layout \.story-memory \{[^}]*position:relative[^}]*z-index:1/);
  assert.doesNotMatch(styles, /\.chapter-background \{[^}]*width:/);
  assert.doesNotMatch(styles, /\.chapter-background \{[^}]*background-color:/);
  for (const chapter of ["first", "present", "future", "old"]) {
    assert.match(styles, new RegExp(`\\.chapter-background--${chapter}`));
  }
  assert.match(styles, /\.stage-light--envelope/);
  assert.match(styles, /\.stage-light--title/);
  assert.match(styles, /\.stage-vignette/);
  assert.match(styles, /\.chapter-atmosphere__quote/);
  assert.match(styles, /\.chapter-atmosphere__mark--stamp \{[^}]*width:clamp\(240px,19vw,340px\)/);
  assert.match(styles, /\.chapter-atmosphere__mark--label \{[^}]*font-size:clamp\(.625rem,.82vw,.78rem\)/);
  assert.match(styles, /\.chapter-atmosphere__quote--italic-small \{[^}]*color:rgb\(122 62 72 \/ var\(--quote-opacity\)\)[^}]*opacity:1/);
  assert.match(styles, /\.story-postmark \{[^}]*border:0[^}]*transform:rotate\(-1deg\)/);
  assert.doesNotMatch(styles, /\.story-postmark span \{[^}]*border:/);
  assert.doesNotMatch(styles, /mix-blend-mode/);
  assert.match(styles, /@keyframes postal-mark-arrive/);
  assert.match(styles, /@media \(max-width:760px\)[\s\S]*\.chapter-atmosphere__mark:nth-child\(n\+2\)/);
  assert.match(styles, /@media \(max-width:760px\)[\s\S]*\.chapter-atmosphere__quote \{ display:none; \}/);
  assert.match(styles, /@media \(prefers-reduced-motion:reduce\)/);
});

test("the hero uses a deliberate two-column composition and controlled three-line heading", () => {
  const source = readFileSync("app/components/StoryJourney.tsx", "utf8");
  const letters = readFileSync("app/data/letters.ts", "utf8");
  const styles = readFileSync("app/globals.css", "utf8");

  assert.match(letters, /introTitleLines: \["Có những điều", "anh vẫn luôn", "muốn nói\."\]/);
  assert.match(source, /letter\.introTitleLines\.map/);
  assert.match(styles, /\.story-intro \{[^}]*column-gap:clamp\(56px,5vw,88px\)/);
  assert.match(styles, /\.story-intro \.story-overline[^}]*margin:0 0 12px/);
  assert.match(styles, /\.story-intro \.story-number[^}]*margin:0 0 20px/);
  assert.match(styles, /\.story-intro \.story-subtitle[^}]*margin:28px 0 0/);
  assert.match(styles, /\.story-intro \.story-lede[^}]*margin:20px 0 0/);
});

test("the fourth letter earns a distinct final quote, signature, and epilogue action", () => {
  const letters = readFileSync("app/data/letters.ts", "utf8");
  const story = readFileSync("app/components/StoryJourney.tsx", "utf8");
  const styles = readFileSync("app/globals.css", "utf8");

  assert.match(letters, /finalQuote: "Nếu có thêm một cuộc đời khác, anh vẫn mong mình có thể nhận ra em giữa rất nhiều người\."/);
  assert.match(story, /story-final-quote/);
  assert.match(story, /Yêu em,/);
  assert.match(story, /Khép lá thư cuối/);
  assert.match(story, /onEpilogue/);
  assert.match(styles, /\.story--old \.story-letter-body p[^}]*max-width:62ch/);
  assert.match(styles, /\.story-final-quote[^}]*max-width:620px/);
});

test("the ending continues into a dedicated birthday epilogue and an interactive birthday cake", () => {
  const page = readFileSync("app/page.tsx", "utf8");
  const epilogue = readFileSync("app/components/FinalEpilogue.tsx", "utf8");
  const gift = readFileSync("app/components/GiftModal.tsx", "utf8");
  const config = readFileSync("app/data/site-config.ts", "utf8");
  const styles = readFileSync("app/globals.css", "utf8");

  assert.match(page, /FinalEpilogue/);
  assert.match(page, /onEpilogue/);
  assert.match(epilogue, /Chúc mừng sinh nhật,/);
  assert.match(epilogue, /Phần còn lại của câu chuyện,/);
  assert.match(epilogue, /Hẹn gặp em ở tất cả những ngày sau này\./);
  assert.match(epilogue, /Nhận món quà của em/);
  assert.match(epilogue, /Đọc lại từ đầu/);
  assert.match(epilogue, /Array\.from\(\{ length: 24 \}/);
  assert.match(gift, /birthday-cake/);
  assert.match(gift, /Thổi nến/);
  assert.match(gift, /Ước một điều thật đẹp/);
  assert.match(gift, /blownOut/);
  assert.match(gift, /siteConfig\.giftTitle/);
  assert.doesNotMatch(gift, /secret-gift-envelope/);
  assert.match(config, /epilogueImage/);
  assert.match(styles, /\.final-epilogue/);
  assert.match(styles, /\.birthday-cake/);
  assert.match(styles, /@keyframes candle-flame-flicker/);
});
