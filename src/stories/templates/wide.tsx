import { Brand, Divider, Handle, Kicker, Photo } from "../decorations";
import { display, PALETTES, type Layout } from "../theme";
import { ratioValue } from "../photo-crop-math";
import type { Guild, StoryDataMap } from "../types";
import { Frame } from "./frame";

/**
 * Altura máxima do print, para título, frase e @ continuarem na área segura.
 * Acima disso a foto é cortada (dá para ajustar o enquadramento).
 */
const MAX_H = 680;

/** Tamanho da foto: sempre a largura toda; a altura vem do formato escolhido. */
export function widePhotoSize(data: StoryDataMap["wide"], layout: Layout) {
  // Medidas da coluna (antes da escala): a largura vai de uma borda do canvas à outra.
  const w = Math.round(layout.innerW + 2 * layout.bleed);
  const maxH = MAX_H - layout.shrink;
  if (!data.photo) return { w, h: Math.min(640, maxH) };
  return { w, h: Math.min(maxH, Math.round(w / ratioValue(data.ratio, data.photo))) };
}

/**
 * Print largo: feito para prints deitados do jogo. A foto vai de uma borda à
 * outra, no formato escolhido ("original" mantém a proporção da foto).
 */
export function WideStory({ data, guild, layout }: { data: StoryDataMap["wide"]; guild: Guild; layout: Layout }) {
  const p = PALETTES[data.theme];
  const size = widePhotoSize(data, layout);
  const band = { height: 12, width: size.w, background: p.line };

  return (
    <Frame palette={p} layout={layout}>
      <Brand guild={guild} palette={p} />

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
        <Kicker text={data.kicker} palette={p} size={32} />
        <h2 style={{ ...display, fontSize: data.title.length > 18 ? 76 : 92, margin: 0 }}>{data.title}</h2>
      </div>

      <div style={{ margin: `0 -${layout.bleed}px`, boxShadow: `0 30px 60px ${p.shadow}` }}>
        <div style={band} />
        <Photo photo={data.photo} palette={p} style={{ width: size.w, height: size.h }} />
        <div style={band} />
      </div>

      {data.text ? <p style={{ fontSize: 40, lineHeight: 1.3, color: p.muted, margin: 0, maxWidth: 860 }}>{data.text}</p> : <Divider color={p.line} width={360} />}

      <Handle handle={guild.handle} palette={p} />
    </Frame>
  );
}
