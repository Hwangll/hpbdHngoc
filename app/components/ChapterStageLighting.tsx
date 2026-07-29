import type { Letter } from "../data/letters";

export function ChapterStageLighting({ chapter }: { chapter: Letter["id"] }) {
  return <div className={`chapter-background chapter-background--${chapter}`} aria-hidden="true">
    <div className="chapter-memory" />
    <i className="stage-light stage-light--envelope" />
    <i className="stage-light stage-light--title" />
    <i className="stage-vignette" />
  </div>;
}
