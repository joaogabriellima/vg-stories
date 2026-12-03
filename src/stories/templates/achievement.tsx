import { Divider, Handle, Kicker, Photo } from "../decorations";
import { display, PALETTES, type Layout } from "../theme";
import type { Guild, StoryDataMap } from "../types";
import { Frame } from "./frame";

/** Tamanho da foto: encolhe quando há detalhes e frase, para tudo caber na área segura. */
export function achievementPhotoSize(data: StoryDataMap["achievement"], layout: Layout) {
  const hasDetails = data.details.some((d) => d.label.trim() || d.value.trim());
  return { w: 640, h: (hasDetails ? 700 : 800) - (data.text.trim() ? 150 : 0) - layout.shrink };
}

export function AchievementStory({ data, guild, layout }: { data: StoryDataMap["achievement"]; guild: Guild; layout: Layout }) {
  const p = PALETTES[data.theme];
  const details = data.details.filter((d) => d.label.trim() || d.value.trim());
  const { h: photoH } = achievementPhotoSize(data, layout);
  return (
    <Frame palette={p} layout={layout}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
        <Kicker text={data.kicker} palette={p} />
        <h2 style={{ ...display, fontSize: data.title.length > 16 ? 76 : 92, margin: 0 }}>{data.title}</h2>
      </div>

      <div style={{ padding: 20, background: p.line, borderRadius: "380px 380px 40px 40px", boxShadow: `0 36px 70px ${p.shadow}` }}>
        <Photo
          photo={data.photo}
          palette={p}
          style={{ width: 640, height: photoH, borderRadius: "360px 360px 26px 26px" }}
        />
      </div>

      {details.length > 0 ? (
        <div style={{ position: "relative", width: "100%", display: "flex", justifyContent: "center" }}>
          <Divider color={p.line} width={860} style={{ position: "absolute", top: "50%", marginTop: -20 }} />
          <div style={{ position: "relative", display: "flex", gap: 24, justifyContent: "center" }}>
            {details.map((d) => (
              <div
                key={d.id}
                style={{
                  background: p.surface,
                  color: p.surfaceInk,
                  border: `4px solid ${p.line}`,
                  borderRadius: 24,
                  padding: "20px 28px",
                  minWidth: 220,
                  maxWidth: 290,
                  boxShadow: `0 16px 30px ${p.shadow}`,
                }}
              >
                <div style={{ fontSize: 24, fontWeight: 900, letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.7 }}>{d.label}</div>
                <div style={{ ...display, fontSize: 38, marginTop: 6 }}>{d.value}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <Divider color={p.line} width={440} />
      )}

      {data.text.trim() && <p style={{ fontSize: 40, lineHeight: 1.3, color: p.muted, margin: 0, maxWidth: 840 }}>{data.text.trim()}</p>}

      <Handle handle={guild.handle} palette={p} />
    </Frame>
  );
}
