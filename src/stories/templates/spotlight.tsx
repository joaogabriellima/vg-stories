import { Divider, Handle, Kicker, Photo } from "../decorations";
import { display, PALETTES, type Layout } from "../theme";
import type { Guild, StoryDataMap } from "../types";
import { Frame } from "./frame";

/** A foto vai do topo até ~64% da altura (no story, 1220 px). */
const photoH = (layout: Layout) => Math.round(layout.H * 0.635);

/** Tamanho da moldura da foto (para o ajuste de enquadramento). */
export function spotlightPhotoSize(layout: Layout) {
  return { w: layout.W, h: photoH(layout) };
}

/**
 * Foto grande: a foto ocupa toda a parte de cima do story, de ponta a ponta,
 * e some no fundo com um degradê. Os textos ficam embaixo, na área segura.
 * No story, em cima a foto passa por baixo da barra do Instagram, o que é normal.
 */
export function SpotlightStory({ data, guild, layout }: { data: StoryDataMap["spotlight"]; guild: Guild; layout: Layout }) {
  const p = PALETTES[data.theme];
  const size = spotlightPhotoSize(layout);
  const background = (
    <div aria-hidden style={{ position: "absolute", left: 0, top: 0, width: size.w, height: size.h }}>
      <Photo photo={data.photo} palette={p} style={{ width: size.w, height: size.h }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 55%, ${p.bg} 100%)` }} />
    </div>
  );

  return (
    <Frame palette={p} layout={layout} background={background} contentStyle={{ justifyContent: "flex-end", gap: 26 }}>
      <Kicker text={data.kicker} palette={p} />
      <h2 style={{ ...display, fontSize: data.title.length > 18 ? 76 : 92, margin: 0, textShadow: `0 4px 18px ${p.bg}` }}>{data.title}</h2>
      {data.text && <p style={{ fontSize: 38, lineHeight: 1.3, color: p.muted, margin: 0, maxWidth: 860 }}>{data.text}</p>}
      <Divider color={p.line} width={360} />
      <Handle handle={guild.handle} palette={p} />
    </Frame>
  );
}
