import type { CSSProperties, ReactNode } from "react";
import { Backdrop, Corners } from "../decorations";
import { SAFE_BOTTOM, SAFE_TOP, STORY_H, STORY_W, type Palette } from "../theme";

/** Fundo do story e a coluna de conteúdo dentro da área segura do Instagram. */
export function Frame({
  palette,
  children,
  contentStyle,
  background,
}: {
  palette: Palette;
  children: ReactNode;
  contentStyle?: CSSProperties;
  /** Camada entre a cor de fundo e a textura (ex.: uma foto ocupando o story todo). */
  background?: ReactNode;
}) {
  return (
    <div
      style={{
        position: "relative",
        width: STORY_W,
        height: STORY_H,
        overflow: "hidden",
        background: palette.bg,
        color: palette.ink,
        fontFamily: "var(--font-sans)",
      }}
    >
      {background}
      <Backdrop palette={palette} />
      <Corners color={palette.line} />
      <div
        style={{
          position: "absolute",
          left: 90,
          right: 90,
          top: SAFE_TOP,
          bottom: SAFE_BOTTOM,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          textAlign: "center",
          ...contentStyle,
        }}
      >
        {children}
      </div>
    </div>
  );
}
