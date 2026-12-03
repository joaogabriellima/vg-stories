import { Brand, Divider, Handle, Photo, Seal } from "../decorations";
import { display, PALETTES, type Layout } from "../theme";
import type { Guild, StoryDataMap } from "../types";
import { Frame } from "./frame";

export function HighlightStory({ data, guild, layout }: { data: StoryDataMap["highlight"]; guild: Guild; layout: Layout }) {
  const p = PALETTES[data.theme];
  return (
    <Frame palette={p} layout={layout}>
      <Brand guild={guild} palette={p} />
      <div style={{ position: "relative", marginTop: 10 }}>
        <div style={{ padding: 22, background: p.line, borderRadius: 40, transform: "rotate(-2deg)", boxShadow: `0 40px 80px ${p.shadow}` }}>
          <Photo photo={data.photo} palette={p} style={{ width: 700 - layout.shrink, height: 700 - layout.shrink, borderRadius: 24 }} />
        </div>
        {data.seal && data.sealText.trim() && (
          <div style={{ position: "absolute", right: -70, bottom: -60, transform: "rotate(12deg)" }}>
            <Seal size={250} palette={p} text={data.sealText} id="highlight" />
          </div>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        <h2 style={{ ...display, fontSize: data.title.length > 18 ? 76 : 92, margin: 0 }}>{data.title}</h2>
        {data.text && <p style={{ fontSize: 44, lineHeight: 1.3, color: p.muted, margin: 0, maxWidth: 840 }}>{data.text}</p>}
        <Divider color={p.line} width={440} style={{ marginTop: 6 }} />
      </div>
      <Handle handle={guild.handle} palette={p} />
    </Frame>
  );
}
