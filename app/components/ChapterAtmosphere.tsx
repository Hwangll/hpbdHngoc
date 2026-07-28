import type { CSSProperties } from "react";
import type { ChapterAtmosphereData } from "../data/letters";

export function ChapterAtmosphere({ atmosphere }: { atmosphere: ChapterAtmosphereData }) {
  return <div className={`chapter-atmosphere chapter-atmosphere--${atmosphere.id}`} aria-hidden="true">
    {atmosphere.postalMarks.map((mark) => <span
      className={`chapter-atmosphere__mark chapter-atmosphere__mark--${mark.style} chapter-atmosphere__mark--${mark.position}`}
      key={`${mark.text}-${mark.position}`}
      style={{ "--postal-opacity": mark.opacity, "--postal-rotation": `${mark.rotation}deg` } as CSSProperties}
    >{mark.text}</span>)}
    <p
      className={`chapter-atmosphere__quote chapter-atmosphere__quote--${atmosphere.quoteTeaser.position} chapter-atmosphere__quote--${atmosphere.quoteTeaser.style}`}
      style={{ "--quote-opacity": atmosphere.quoteTeaser.opacity } as CSSProperties}
    >“{atmosphere.quoteTeaser.text}”</p>
  </div>;
}
