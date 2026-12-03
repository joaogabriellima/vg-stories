import type { CSSProperties } from "react";
import type { Theme } from "./types";

export const STORY_W = 1080;
export const STORY_H = 1920;
/** Áreas que o Instagram cobre (barra de progresso/perfil em cima, resposta embaixo). */
export const SAFE_TOP = 250;
export const SAFE_BOTTOM = 340;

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
