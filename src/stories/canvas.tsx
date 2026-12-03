import { useLayoutEffect, useRef, useState, type Ref } from "react";
import { AchievementStory } from "./templates/achievement";
import { BackdropStory } from "./templates/backdrop";
import { EventStory } from "./templates/event";
import { HighlightStory } from "./templates/highlight";
import { MosaicStory } from "./templates/mosaic";
import { NoticeStory } from "./templates/notice";
import { SpotlightStory } from "./templates/spotlight";
import { WideStory } from "./templates/wide";
import { SAFE_BOTTOM, SAFE_TOP, STORY_H, STORY_W } from "./theme";
import type { Guild, Story } from "./types";

/** O story em tamanho real (1080 × 1920). É este nó que vira PNG. */
export function StoryCanvas({ story, guild, ref }: { story: Story; guild: Guild; ref?: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} style={{ width: STORY_W, height: STORY_H }}>
      {story.template === "highlight" && <HighlightStory data={story.data} guild={guild} />}
      {story.template === "spotlight" && <SpotlightStory data={story.data} guild={guild} />}
      {story.template === "wide" && <WideStory data={story.data} guild={guild} />}
      {story.template === "backdrop" && <BackdropStory data={story.data} guild={guild} />}
      {story.template === "achievement" && <AchievementStory data={story.data} guild={guild} />}
      {story.template === "mosaic" && <MosaicStory data={story.data} guild={guild} />}
      {story.template === "notice" && <NoticeStory data={story.data} guild={guild} />}
      {story.template === "event" && <EventStory data={story.data} guild={guild} />}
    </div>
  );
}

/**
 * Mostra o story reduzido para caber na largura disponível. O nó do canvas
 * continua com 1080 × 1920 px reais (a escala fica no wrapper), então o PNG
 * sai no tamanho certo.
 */
export function ScaledStory({
  story,
  guild,
  canvasRef,
  showSafeArea = false,
  className,
}: {
  story: Story;
  guild: Guild;
  canvasRef?: Ref<HTMLDivElement>;
  showSafeArea?: boolean;
  className?: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / STORY_W);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={boxRef} className={className} style={{ position: "relative", aspectRatio: `${STORY_W} / ${STORY_H}`, overflow: "hidden" }}>
      <div style={{ width: STORY_W, height: STORY_H, transform: `scale(${scale})`, transformOrigin: "top left", visibility: scale ? "visible" : "hidden" }}>
        <StoryCanvas story={story} guild={guild} ref={canvasRef} />
      </div>
      {showSafeArea && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-0 border-b-2 border-dashed border-white/80 bg-black/30" style={{ height: `${(SAFE_TOP / STORY_H) * 100}%` }} />
          <div className="absolute inset-x-0 bottom-0 border-t-2 border-dashed border-white/80 bg-black/30" style={{ height: `${(SAFE_BOTTOM / STORY_H) * 100}%` }} />
        </div>
      )}
    </div>
  );
}
