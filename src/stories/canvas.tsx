import { useLayoutEffect, useRef, useState, type Ref } from "react";
import { AchievementStory } from "./templates/achievement";
import { BackdropStory } from "./templates/backdrop";
import { EventStory } from "./templates/event";
import { HighlightStory } from "./templates/highlight";
import { MosaicStory } from "./templates/mosaic";
import { NoticeStory } from "./templates/notice";
import { SpotlightStory } from "./templates/spotlight";
import { WideStory } from "./templates/wide";
import { LAYOUTS, SAFE_BOTTOM, SAFE_TOP, STORY_H, type Format } from "./theme";
import type { Guild, Story } from "./types";

/** O story/post em tamanho real (ex.: 1080 × 1920). É este nó que vira PNG. */
export function StoryCanvas({ story, guild, format = "story", ref }: { story: Story; guild: Guild; format?: Format; ref?: Ref<HTMLDivElement> }) {
  const layout = LAYOUTS[format];
  return (
    <div ref={ref} style={{ width: layout.W, height: layout.H }}>
      {story.template === "highlight" && <HighlightStory data={story.data} guild={guild} layout={layout} />}
      {story.template === "spotlight" && <SpotlightStory data={story.data} guild={guild} layout={layout} />}
      {story.template === "wide" && <WideStory data={story.data} guild={guild} layout={layout} />}
      {story.template === "backdrop" && <BackdropStory data={story.data} guild={guild} layout={layout} />}
      {story.template === "achievement" && <AchievementStory data={story.data} guild={guild} layout={layout} />}
      {story.template === "mosaic" && <MosaicStory data={story.data} guild={guild} layout={layout} />}
      {story.template === "notice" && <NoticeStory data={story.data} guild={guild} layout={layout} />}
      {story.template === "event" && <EventStory data={story.data} guild={guild} layout={layout} />}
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
  format = "story",
  canvasRef,
  showSafeArea = false,
  className,
}: {
  story: Story;
  guild: Guild;
  format?: Format;
  canvasRef?: Ref<HTMLDivElement>;
  showSafeArea?: boolean;
  className?: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const { W, H } = LAYOUTS[format];

  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / W);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [W]);

  return (
    <div ref={boxRef} className={className} style={{ position: "relative", aspectRatio: `${W} / ${H}`, overflow: "hidden" }}>
      <div style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "top left", visibility: scale ? "visible" : "hidden" }}>
        <StoryCanvas story={story} guild={guild} format={format} ref={canvasRef} />
      </div>
      {/* Só o story tem barras do Instagram por cima; nos posts não há o que mostrar. */}
      {showSafeArea && format === "story" && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-0 border-b-2 border-dashed border-white/80 bg-black/30" style={{ height: `${(SAFE_TOP / STORY_H) * 100}%` }} />
          <div className="absolute inset-x-0 bottom-0 border-t-2 border-dashed border-white/80 bg-black/30" style={{ height: `${(SAFE_BOTTOM / STORY_H) * 100}%` }} />
        </div>
      )}
    </div>
  );
}
