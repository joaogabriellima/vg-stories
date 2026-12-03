import { Brand, Divider, Handle, Kicker, Photo } from "../decorations";
import { display, PALETTES, STORY_W } from "../theme";
import type { Guild, StoryDataMap } from "../types";
import { Frame } from "./frame";

/** Margem lateral da coluna de conteúdo (ver Frame): a foto a anula para ir de ponta a ponta. */
const SIDE = 90;

/**
 * Print largo: feito para prints deitados do jogo. A foto vai de uma borda à
 * outra e mantém a proporção original (até 960 px de altura; além disso, corta).
 */
export function WideStory({ data, guild }: { data: StoryDataMap["wide"]; guild: Guild }) {
  const p = PALETTES[data.theme];
  const band = { height: 12, width: STORY_W, background: p.line };

  return (
    <Frame palette={p}>
      <Brand guild={guild} palette={p} />

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
        <Kicker text={data.kicker} palette={p} size={32} />
        <h2 style={{ ...display, fontSize: data.title.length > 18 ? 76 : 92, margin: 0 }}>{data.title}</h2>
      </div>

      <div style={{ margin: `0 -${SIDE}px`, boxShadow: `0 30px 60px ${p.shadow}` }}>
        <div style={band} />
        {data.photo ? (
          <img src={data.photo.url} alt={data.photo.alt ?? ""} style={{ display: "block", width: STORY_W, height: "auto", maxHeight: 960, objectFit: "cover" }} />
        ) : (
          <Photo url={undefined} palette={p} style={{ width: STORY_W, height: 640 }} />
        )}
        <div style={band} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        {data.text && <p style={{ fontSize: 40, lineHeight: 1.3, color: p.muted, margin: 0, maxWidth: 860 }}>{data.text}</p>}
        <Divider color={p.line} width={360} />
      </div>

      <Handle handle={guild.handle} palette={p} />
    </Frame>
  );
}
