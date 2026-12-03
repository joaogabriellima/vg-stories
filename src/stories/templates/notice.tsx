import { Divider, Emblem, Handle } from "../decorations";
import { display, PALETTES, type Layout } from "../theme";
import type { Guild, StoryDataMap } from "../types";
import { Frame } from "./frame";

export function NoticeStory({ data, guild, layout }: { data: StoryDataMap["notice"]; guild: Guild; layout: Layout }) {
  const p = PALETTES[data.theme];
  return (
    <Frame palette={p} layout={layout}>
      {guild.logo ? (
        <img src={guild.logo} alt="" style={{ width: 320 - layout.shrink, height: 320 - layout.shrink, borderRadius: 64, objectFit: "cover", border: `8px solid ${p.line}` }} />
      ) : (
        <Emblem size={340 - layout.shrink} />
      )}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
        {data.kicker && (
          <span style={{ fontSize: 40, fontWeight: 900, letterSpacing: "0.18em", textTransform: "uppercase", color: p.line }}>{data.kicker}</span>
        )}
        <h2 style={{ ...display, fontSize: data.title.length > 20 ? 100 : 124, margin: 0, lineHeight: 1.02 }}>{data.title}</h2>
        <Divider color={p.line} width={520} />
        {data.text && <p style={{ fontSize: 48, lineHeight: 1.32, color: p.muted, margin: 0, maxWidth: 860 }}>{data.text}</p>}
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
        {data.cta && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 18,
              background: p.accent,
              color: p.accentInk,
              borderRadius: 18,
              border: `4px solid ${p.line}`,
              padding: "24px 50px",
              fontSize: 44,
              fontWeight: 900,
              boxShadow: `0 18px 36px ${p.shadow}`,
            }}
          >
            <svg aria-hidden width={48} height={48} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
            {data.cta}
          </span>
        )}
        <Handle handle={guild.handle} palette={p} />
      </div>
    </Frame>
  );
}
