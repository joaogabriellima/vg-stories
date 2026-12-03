import type { CSSProperties } from "react";
import { Handle, Photo } from "../decorations";
import { display, PALETTES, type Palette, type Layout } from "../theme";
import type { Guild, Photo as PhotoT, StoryDataMap } from "../types";
import { Frame } from "./frame";

type Slot = { left: number; top: number; size: number; rotate: number };

// Posições das polaroids dentro de uma área de 900 × 860 px.
const LAYOUTS: Record<number, Slot[]> = {
  1: [{ left: 170, top: 40, size: 560, rotate: -3 }],
  2: [
    { left: 20, top: 30, size: 450, rotate: -6 },
    { left: 400, top: 250, size: 450, rotate: 5 },
  ],
  3: [
    { left: 10, top: 10, size: 400, rotate: -7 },
    { left: 470, top: 40, size: 380, rotate: 6 },
    { left: 220, top: 400, size: 400, rotate: -2 },
  ],
  4: [
    { left: 10, top: 0, size: 380, rotate: -6 },
    { left: 470, top: 30, size: 380, rotate: 5 },
    { left: 30, top: 430, size: 380, rotate: 4 },
    { left: 460, top: 450, size: 380, rotate: -5 },
  ],
};

function Polaroid({ slot, photo, palette }: { slot: Slot; photo: PhotoT | undefined; palette: Palette }) {
  const pin: CSSProperties = {
    position: "absolute",
    top: -16,
    left: "50%",
    width: 40,
    height: 40,
    marginLeft: -20,
    borderRadius: 999,
    background: palette.accent,
    border: `5px solid ${palette.line}`,
    boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
  };
  return (
    <div
      style={{
        position: "absolute",
        left: slot.left,
        top: slot.top,
        padding: "22px 22px 70px",
        background: "#fbf6ea",
        transform: `rotate(${slot.rotate}deg)`,
        boxShadow: `0 24px 50px ${palette.shadow}`,
      }}
    >
      <Photo photo={photo} palette={palette} style={{ width: slot.size, height: slot.size }} />
      <div style={pin} />
    </div>
  );
}

export function MosaicStory({ data, guild, layout }: { data: StoryDataMap["mosaic"]; guild: Guild; layout: Layout }) {
  const p = PALETTES[data.theme];
  const count = Math.min(4, Math.max(1, data.photos.length || 2));
  const k = (860 - layout.shrink) / 860;
  return (
    <Frame palette={p} layout={layout}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <h2 style={{ ...display, fontSize: data.title.length > 18 ? 78 : 96, margin: 0 }}>{data.title}</h2>
        {data.subtitle && <p style={{ fontSize: 42, lineHeight: 1.3, color: p.muted, margin: 0, maxWidth: 840 }}>{data.subtitle}</p>}
      </div>
      {/* Nos posts a área das polaroids encolhe por inteiro, mantendo a composição. */}
      <div style={{ width: 900 * k, height: 860 * k }}>
        <div style={{ position: "relative", width: 900, height: 860, transform: k === 1 ? undefined : `scale(${k})`, transformOrigin: "top left" }}>
          {LAYOUTS[count].map((slot, i) => (
            <Polaroid key={i} slot={slot} photo={data.photos[i]} palette={p} />
          ))}
        </div>
      </div>
      <Handle handle={guild.handle} palette={p} />
    </Frame>
  );
}
