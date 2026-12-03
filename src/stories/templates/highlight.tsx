import { Brand, Divider, Handle, Photo, Seal } from "../decorations";
import { display, PALETTES } from "../theme";
import type { Guild, StoryDataMap } from "../types";
import { Frame } from "./frame";

export function HighlightStory({ data, guild }: { data: StoryDataMap["highlight"]; guild: Guild }) {
  const p = PALETTES[data.theme];
  return (
    <Frame palette={p}>
      <Brand guild={guild} palette={p} />
      <div style={{ position: "relative", marginTop: 10 }}>
        <div style={{ padding: 22, background: p.line, borderRadius: 40, transform: "rotate(-2deg)", boxShadow: `0 40px 80px ${p.shadow}` }}>
          <Photo url={data.photo?.url} alt={data.photo?.alt} palette={p} style={{ width: 700, height: 700, borderRadius: 24 }} />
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
