import { Handle, Kicker, Photo } from "../decorations";
import { display, PALETTES, STORY_H, STORY_W } from "../theme";
import type { Guild, StoryDataMap } from "../types";
import { Frame } from "./frame";

/**
 * Foto dupla: a foto cobre o story inteiro, desfocada e coberta pela cor do
 * tema, e aparece de novo no meio, inteira (sem cortes) e com moldura.
 */
export function BackdropStory({ data, guild }: { data: StoryDataMap["backdrop"]; guild: Guild }) {
  const p = PALETTES[data.theme];
  const photo = data.photo;
  const background = photo && (
    <div aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* Um pouco maior que o story para o desfoque não deixar borda clara. */}
      <img
        src={photo.url}
        alt=""
        style={{ position: "absolute", left: -60, top: -60, width: STORY_W + 120, height: STORY_H + 120, objectFit: "cover", filter: "blur(10px)" }}
      />
      <div style={{ position: "absolute", inset: 0, background: p.bg, opacity: data.overlay / 100 }} />
    </div>
  );

  return (
    <Frame palette={p} background={background}>
      <Kicker text={data.kicker} palette={p} />

      <div style={{ padding: 14, background: p.line, borderRadius: 30, boxShadow: `0 40px 90px ${p.shadow}` }}>
        {photo ? (
          // Largura e altura automáticas, limitadas: a foto aparece inteira, na proporção dela.
          <img src={photo.url} alt={photo.alt ?? ""} style={{ display: "block", maxWidth: 880, maxHeight: 860, width: "auto", height: "auto", borderRadius: 18 }} />
        ) : (
          <Photo url={undefined} palette={p} style={{ width: 760, height: 760, borderRadius: 18 }} />
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <h2 style={{ ...display, fontSize: data.title.length > 18 ? 76 : 92, margin: 0, textShadow: `0 4px 18px ${p.bg}` }}>{data.title}</h2>
        {data.text && <p style={{ fontSize: 40, lineHeight: 1.3, color: p.ink, opacity: 0.88, margin: 0, maxWidth: 860, textShadow: `0 2px 12px ${p.bg}` }}>{data.text}</p>}
      </div>

      <Handle handle={guild.handle} palette={p} />
    </Frame>
  );
}
