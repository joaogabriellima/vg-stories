import { Brand, Handle, Photo } from "../decorations";
import { display, PALETTES, type Layout } from "../theme";
import type { Guild, StoryDataMap } from "../types";
import { Frame } from "./frame";

export function EventStory({ data, guild, layout }: { data: StoryDataMap["event"]; guild: Guild; layout: Layout }) {
  const p = PALETTES[data.theme];
  const notch = { position: "absolute" as const, top: 386, width: 84, height: 84, borderRadius: 999, background: p.bg };
  const label = { fontSize: 26, fontWeight: 900, letterSpacing: "0.16em", textTransform: "uppercase" as const, opacity: 0.65 };

  return (
    <Frame palette={p} layout={layout}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        {data.photo ? (
          <div style={{ padding: 12, background: p.line, borderRadius: 999, boxShadow: `0 20px 40px ${p.shadow}` }}>
            <Photo photo={data.photo} palette={p} style={{ width: 280 - layout.shrink, height: 280 - layout.shrink, borderRadius: 999 }} />
          </div>
        ) : (
          <Brand guild={guild} palette={p} />
        )}
        <h2 style={{ ...display, fontSize: data.title.length > 18 ? 80 : 100, margin: 0 }}>{data.title}</h2>
      </div>

      <div
        style={{
          position: "relative",
          width: 880,
          background: p.surface,
          color: p.surfaceInk,
          border: `6px solid ${p.line}`,
          borderRadius: 48,
          boxShadow: `0 40px 80px ${p.shadow}`,
          overflow: "hidden",
        }}
      >
        <div style={{ ...notch, left: -48 }} />
        <div style={{ ...notch, right: -48 }} />
        <div style={{ height: 428, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
          <span style={label}>Quando</span>
          <div style={{ ...display, fontSize: data.date.length > 10 ? 104 : 136, color: p.accent === p.surface ? p.surfaceInk : p.accent, lineHeight: 1 }}>
            {data.date || "DATA"}
          </div>
          {data.time && <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: "0.06em" }}>{data.time}</div>}
        </div>
        <div style={{ margin: "0 70px", borderTop: `6px dashed ${p.line}` }} />
        <div style={{ padding: "44px 60px 52px", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          {data.place && (
            <>
              <span style={label}>Onde</span>
              <span style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.25 }}>{data.place}</span>
            </>
          )}
          {data.notes && <span style={{ fontSize: 30, lineHeight: 1.4, opacity: 0.8, maxWidth: 700, marginTop: 6 }}>{data.notes}</span>}
        </div>
      </div>

      <Handle handle={guild.handle} palette={p} />
    </Frame>
  );
}
