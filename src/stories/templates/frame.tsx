import type { CSSProperties, ReactNode } from "react";
import { Backdrop, Corners } from "../decorations";
import type { Layout, Palette } from "../theme";

/**
 * Fundo do story/post e a coluna de conteúdo. No story a coluna fica na área
 * segura do Instagram; nos posts ela ocupa quase tudo e é desenhada em escala
 * reduzida (ver Layout em theme.ts), então os layouts usam as mesmas medidas.
 */
export function Frame({
  palette,
  layout,
  children,
  contentStyle,
  background,
}: {
  palette: Palette;
  layout: Layout;
  children: ReactNode;
  contentStyle?: CSSProperties;
  /** Camada entre a cor de fundo e a textura, nas medidas reais do canvas (ex.: uma foto de fundo). */
  background?: ReactNode;
}) {
  const compact = layout.format !== "story";
  return (
    <div
      style={{
        position: "relative",
        width: layout.W,
        height: layout.H,
        overflow: "hidden",
        background: palette.bg,
        color: palette.ink,
        fontFamily: "var(--font-sans)",
      }}
    >
      {background}
      <Backdrop palette={palette} />
      <Corners color={palette.line} inset={compact ? 28 : 44} size={compact ? 80 : 110} />
      <div
        style={{
          position: "absolute",
          left: layout.padX,
          top: layout.padTop,
          width: layout.innerW,
          height: layout.innerH,
          transform: layout.scale === 1 ? undefined : `scale(${layout.scale})`,
          transformOrigin: "top left",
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
