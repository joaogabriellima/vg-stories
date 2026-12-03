import { Handle, Kicker, Photo } from "../decorations";
import { display, PALETTES, type Layout } from "../theme";
import { fitBox, ratioValue } from "../photo-crop-math";
import type { Guild, StoryDataMap } from "../types";
import { Frame } from "./frame";

/** Tamanho da foto do meio: o formato escolhido, o maior possível dentro de 880 × 780 (assim título, frase e @ cabem na área segura). */
export function backdropPhotoSize(data: StoryDataMap["backdrop"], layout: Layout) {
  const maxH = 780 - layout.shrink;
  if (!data.photo) return { w: Math.min(760, maxH), h: Math.min(760, maxH) };
  return fitBox(ratioValue(data.ratio, data.photo), 880, maxH);
}

/**
 * Foto dupla: a foto cobre o story inteiro, desfocada e coberta pela cor do
 * tema, e aparece de novo no meio, com moldura, no formato escolhido.
 */
export function BackdropStory({ data, guild, layout }: { data: StoryDataMap["backdrop"]; guild: Guild; layout: Layout }) {
  const p = PALETTES[data.theme];
  const photo = data.photo;
  const size = backdropPhotoSize(data, layout);
  const background = photo && (
    <div aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* Um pouco maior que o story para o desfoque não deixar borda clara. */}
      <Photo photo={photo} palette={p} style={{ position: "absolute", left: -60, top: -60, width: layout.W + 120, height: layout.H + 120, filter: "blur(10px)" }} />
      <div style={{ position: "absolute", inset: 0, background: p.bg, opacity: data.overlay / 100 }} />
    </div>
  );

  return (
    <Frame palette={p} layout={layout} background={background}>
      <Kicker text={data.kicker} palette={p} />

      <div style={{ padding: 14, background: p.line, borderRadius: 30, boxShadow: `0 40px 90px ${p.shadow}` }}>
        <Photo photo={photo} palette={p} style={{ width: size.w, height: size.h, borderRadius: 18 }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <h2 style={{ ...display, fontSize: data.title.length > 18 ? 76 : 92, margin: 0, textShadow: `0 4px 18px ${p.bg}` }}>{data.title}</h2>
        {data.text && <p style={{ fontSize: 40, lineHeight: 1.3, color: p.ink, opacity: 0.88, margin: 0, maxWidth: 860, textShadow: `0 2px 12px ${p.bg}` }}>{data.text}</p>}
      </div>

      <Handle handle={guild.handle} palette={p} />
    </Frame>
  );
}
