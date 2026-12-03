import type { CSSProperties } from "react";
import type { Theme } from "./types";

export const STORY_W = 1080;
export const STORY_H = 1920;
/** Áreas que o Instagram cobre (barra de progresso/perfil em cima, resposta embaixo). */
export const SAFE_TOP = 250;
export const SAFE_BOTTOM = 340;

/** Formatos de saída: story (9:16) e posts do feed, quadrado (1:1) e retrato (4:5). */
export const FORMATS = ["story", "square", "portrait"] as const;
export type Format = (typeof FORMATS)[number];

export const FORMAT_INFO: Record<Format, { label: string; short: string }> = {
  story: { label: "Story", short: "9:16" },
  square: { label: "Post quadrado", short: "1:1" },
  portrait: { label: "Post retrato", short: "4:5" },
};

/**
 * Medidas de um formato. Os layouts são desenhados numa coluna de conteúdo
 * de ~900 × 1330 px (a área segura do story). Nos posts não há barras do
 * Instagram por cima, então as margens são menores e a coluna é desenhada em
 * escala reduzida (scale) para caber; innerW/innerH são o tamanho da coluna
 * antes da escala. shrink: quanto a coluna é mais baixa que a do story, para
 * os layouts encolherem a foto principal nessa medida.
 */
export type Layout = {
  format: Format;
  W: number;
  H: number;
  padTop: number;
  padBottom: number;
  padX: number;
  scale: number;
  innerW: number;
  innerH: number;
  /** Distância (antes da escala) da coluna até a borda do canvas, para elementos de ponta a ponta. */
  bleed: number;
  shrink: number;
};

const STORY_INNER_H = STORY_H - SAFE_TOP - SAFE_BOTTOM;

function makeLayout(format: Format, W: number, H: number, padTop: number, padBottom: number, padX: number, scale: number): Layout {
  const innerH = (H - padTop - padBottom) / scale;
  return {
    format,
    W,
    H,
    padTop,
    padBottom,
    padX,
    scale,
    innerW: (W - 2 * padX) / scale,
    innerH,
    bleed: padX / scale,
    shrink: Math.max(0, Math.round(STORY_INNER_H - innerH)),
  };
}

export const LAYOUTS: Record<Format, Layout> = {
  story: makeLayout("story", STORY_W, STORY_H, SAFE_TOP, SAFE_BOTTOM, 90, 1),
  square: makeLayout("square", 1080, 1080, 56, 56, 56, 0.78),
  portrait: makeLayout("portrait", 1080, 1350, 64, 64, 64, 0.88),
};

export type Palette = {
  bg: string;
  ink: string;
  muted: string;
  accent: string;
  accentInk: string;
  surface: string;
  surfaceInk: string;
  line: string;
  dot: string;
  vignette: string;
  shadow: string;
};

/** Cores tiradas da paleta oficial do Manual de Identidade Visual da Valley Guardians. */
export const BRAND = {
  ouro: "#D9A426",
  ouroEscuro: "#8E6414",
  floresta: "#143624",
  vale: "#4E8A38",
  terracota: "#9E2B25",
  rio: "#3D8FC2",
  chope: "#F2B729",
  creme: "#F4F1E6",
} as const;

export const PALETTES: Record<Theme, Palette> = {
  floresta: {
    bg: BRAND.floresta,
    ink: BRAND.creme,
    muted: "rgba(244, 241, 230, 0.8)",
    accent: BRAND.ouro,
    accentInk: BRAND.floresta,
    surface: BRAND.creme,
    surfaceInk: BRAND.floresta,
    line: BRAND.ouro,
    dot: "rgba(255, 255, 255, 0.06)",
    vignette: "rgba(4, 14, 9, 0.55)",
    shadow: "rgba(4, 14, 9, 0.45)",
  },
  pergaminho: {
    bg: BRAND.creme,
    ink: BRAND.floresta,
    muted: "#3f5446",
    accent: BRAND.terracota,
    accentInk: BRAND.creme,
    surface: "#fffdf7",
    surfaceInk: BRAND.floresta,
    line: BRAND.ouroEscuro,
    dot: "rgba(20, 54, 36, 0.06)",
    vignette: "rgba(142, 100, 20, 0.2)",
    shadow: "rgba(20, 54, 36, 0.24)",
  },
  terracota: {
    bg: BRAND.terracota,
    ink: BRAND.creme,
    muted: "rgba(244, 241, 230, 0.85)",
    accent: BRAND.ouro,
    accentInk: "#3a0f0c",
    surface: BRAND.creme,
    surfaceInk: BRAND.terracota,
    line: BRAND.ouro,
    dot: "rgba(255, 255, 255, 0.06)",
    vignette: "rgba(40, 6, 4, 0.5)",
    shadow: "rgba(40, 6, 4, 0.45)",
  },
  chope: {
    bg: BRAND.chope,
    ink: BRAND.floresta,
    muted: "rgba(20, 54, 36, 0.82)",
    accent: BRAND.floresta,
    accentInk: BRAND.chope,
    surface: BRAND.creme,
    surfaceInk: BRAND.floresta,
    line: BRAND.ouroEscuro,
    dot: "rgba(20, 54, 36, 0.08)",
    vignette: "rgba(142, 100, 20, 0.35)",
    shadow: "rgba(80, 55, 5, 0.35)",
  },
  noite: {
    bg: "#0d2233",
    ink: BRAND.creme,
    muted: "rgba(244, 241, 230, 0.78)",
    accent: BRAND.ouro,
    accentInk: BRAND.floresta,
    surface: "#173a52",
    surfaceInk: BRAND.creme,
    line: BRAND.ouro,
    dot: "rgba(255, 255, 255, 0.05)",
    vignette: "rgba(0, 0, 0, 0.55)",
    shadow: "rgba(0, 0, 0, 0.5)",
  },
};

export const THEME_LABEL: Record<Theme, string> = {
  floresta: "Floresta",
  pergaminho: "Pergaminho",
  terracota: "Terracota",
  chope: "Chope",
  noite: "Noite",
};

export const display: CSSProperties = {
  fontFamily: "var(--font-display)",
  fontWeight: 700,
  lineHeight: 1.1,
  letterSpacing: "0.01em",
};
