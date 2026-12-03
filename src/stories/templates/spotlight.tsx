import { Divider, Handle, Kicker, Photo } from "../decorations";
import { display, PALETTES, SAFE_BOTTOM, STORY_W } from "../theme";
import type { Guild, StoryDataMap } from "../types";
import { Frame } from "./frame";

/** Altura da foto: vai do topo do story até um pouco abaixo da metade. */
const PHOTO_H = 1220;

/** Proporção da moldura da foto (para o ajuste de enquadramento). */
export const SPOTLIGHT_ASPECT = STORY_W / PHOTO_H;

/**
 * Foto grande: a foto ocupa toda a parte de cima do story, de ponta a ponta,
 * e some no fundo com um degradê. Os textos ficam embaixo, na área segura.
 * Em cima a foto passa por baixo da barra do Instagram, o que é normal.
 */
export function SpotlightStory({ data, guild }: { data: StoryDataMap["spotlight"]; guild: Guild }) {
  const p = PALETTES[data.theme];
  const background = (
    <div aria-hidden style={{ position: "absolute", left: 0, top: 0, width: STORY_W, height: PHOTO_H }}>
      <Photo photo={data.photo} palette={p} style={{ width: STORY_W, height: PHOTO_H }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 55%, ${p.bg} 100%)` }} />
    </div>
  );

  return (
    <Frame palette={p} background={background} contentStyle={{ top: PHOTO_H - 160, bottom: SAFE_BOTTOM, justifyContent: "flex-end", gap: 26 }}>
      <Kicker text={data.kicker} palette={p} />
      <h2 style={{ ...display, fontSize: data.title.length > 18 ? 76 : 92, margin: 0, textShadow: `0 4px 18px ${p.bg}` }}>{data.title}</h2>
      {data.text && <p style={{ fontSize: 38, lineHeight: 1.3, color: p.muted, margin: 0, maxWidth: 860 }}>{data.text}</p>}
      <Divider color={p.line} width={360} />
      <Handle handle={guild.handle} palette={p} />
    </Frame>
  );
}
