import type { CSSProperties } from "react";
import { BRAND, display, type Palette } from "./theme";
import { cropOf } from "./photo-crop-math";
import type { Guild, Photo as PhotoT } from "./types";

/** Textura de pontinhos e sombra nas bordas. */
export function Backdrop({ palette }: { palette: Palette }) {
  return (
    <>
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${palette.dot} 3px, transparent 3.5px)`,
          backgroundSize: "48px 48px",
          backgroundPosition: "24px 24px",
        }}
      />
      <div
        aria-hidden
        style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at center, transparent 50%, ${palette.vignette} 100%)` }}
      />
    </>
  );
}

/** Cantoneiras douradas, como a moldura de um mapa antigo. */
export function Corners({ color, inset = 44, size = 110 }: { color: string; inset?: number; size?: number }) {
  const base: CSSProperties = { position: "absolute", width: size, height: size, borderColor: color, borderStyle: "solid", opacity: 0.85 };
  const w = 6;
  return (
    <div aria-hidden>
      <div style={{ ...base, top: inset, left: inset, borderWidth: `${w}px 0 0 ${w}px`, borderTopLeftRadius: 18 }} />
      <div style={{ ...base, top: inset, right: inset, borderWidth: `${w}px ${w}px 0 0`, borderTopRightRadius: 18 }} />
      <div style={{ ...base, bottom: inset, left: inset, borderWidth: `0 0 ${w}px ${w}px`, borderBottomLeftRadius: 18 }} />
      <div style={{ ...base, bottom: inset, right: inset, borderWidth: `0 ${w}px ${w}px 0`, borderBottomRightRadius: 18 }} />
    </div>
  );
}

/** Linha com um losango no meio. */
export function Divider({ color, width = 520, style }: { color: string; width?: number; style?: CSSProperties }) {
  const mid = width / 2;
  return (
    <svg aria-hidden width={width} height={40} viewBox={`0 0 ${width} 40`} style={style}>
      <line x1={10} y1={20} x2={mid - 40} y2={20} stroke={color} strokeWidth={5} strokeLinecap="round" />
      <line x1={mid + 40} y1={20} x2={width - 10} y2={20} stroke={color} strokeWidth={5} strokeLinecap="round" />
      <circle cx={10} cy={20} r={6} fill={color} />
      <circle cx={width - 10} cy={20} r={6} fill={color} />
      <path d={`M ${mid} 2 L ${mid + 22} 20 L ${mid} 38 L ${mid - 22} 20 Z`} fill={color} />
    </svg>
  );
}

/** Escudo com duas espadas cruzadas e a sigla VG, como no brasão da guild. */
export function Emblem({ size = 320, blade }: { size?: number; blade: string }) {
  // Escudo sempre nas cores do brasão: terracota com borda e sigla douradas.
  const shield = BRAND.terracota;
  const rim = BRAND.ouro;
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 200 200">
      <g stroke={blade} strokeWidth={8} strokeLinecap="round">
        <line x1={32} y1={32} x2={160} y2={160} />
        <line x1={168} y1={32} x2={40} y2={160} />
        <line x1={140} y1={168} x2={168} y2={140} />
        <line x1={32} y1={140} x2={60} y2={168} />
      </g>
      <circle cx={172} cy={172} r={9} fill={blade} />
      <circle cx={28} cy={172} r={9} fill={blade} />
      <path d="M100 40 L150 58 V105 C150 140 128 160 100 172 C72 160 50 140 50 105 V58 Z" fill={shield} stroke={rim} strokeWidth={7} />
      <text x={100} y={124} textAnchor="middle" fill={rim} fontSize={44} fontWeight={700} style={{ fontFamily: "var(--font-display)" }}>
        VG
      </text>
    </svg>
  );
}

/** Selo circular com texto em volta. */
export function Seal({ size = 240, palette, text, id }: { size?: number; palette: Palette; text: string; id: string }) {
  const pathId = `seal-${id}`;
  // O círculo do texto tem ~415 unidades: textos longos ganham letra menor para não se sobrepor.
  const fontSize = Math.min(17, (415 / Math.max(text.length, 1) - 2) / 0.74);
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="98" fill={palette.accent} />
      <circle cx="100" cy="100" r="86" fill="none" stroke={palette.accentInk} strokeWidth="2.5" strokeDasharray="6 6" opacity="0.7" />
      <defs>
        <path id={pathId} d="M 100 100 m -66 0 a 66 66 0 1 1 132 0 a 66 66 0 1 1 -132 0" />
      </defs>
      <text fill={palette.accentInk} fontSize={fontSize} fontWeight="800" letterSpacing="2" style={{ fontFamily: "var(--font-sans)" }}>
        <textPath href={`#${pathId}`}>{text}</textPath>
      </text>
      <text x={100} y={116} textAnchor="middle" fill={palette.accentInk} fontSize={46} fontWeight={700} style={{ fontFamily: "var(--font-display)" }}>
        VG
      </text>
    </svg>
  );
}

/** Faixa pequena acima do título (ex.: "Level up!"). */
export function Kicker({ text, palette, size = 36 }: { text: string; palette: Palette; size?: number }) {
  if (!text.trim()) return null;
  return (
    <span
      style={{
        background: palette.accent,
        color: palette.accentInk,
        borderRadius: 14,
        padding: `${size * 0.44}px ${size * 1.1}px`,
        fontSize: size,
        fontWeight: 900,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        boxShadow: `0 14px 30px ${palette.shadow}`,
        whiteSpace: "nowrap",
      }}
    >
      ✦ {text} ✦
    </span>
  );
}

/** Logo (ou emblema) + nome da guild. */
export function Brand({ guild, palette }: { guild: Guild; palette: Palette }) {
  if (!guild.name.trim() && !guild.logo) return <div />;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 22 }}>
      {guild.logo ? (
        <img src={guild.logo} alt="" width={84} height={84} style={{ width: 84, height: 84, borderRadius: 22, objectFit: "cover" }} />
      ) : (
        <Emblem size={84} blade={palette.ink} />
      )}
      {guild.name.trim() && <span style={{ ...display, fontSize: 46, color: palette.ink }}>{guild.name}</span>}
    </div>
  );
}

/** @ do Instagram, no rodapé. */
export function Handle({ handle, palette }: { handle: string; palette: Palette }) {
  const clean = handle.trim().replace(/^@+/, "");
  if (!clean) return <div />;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, color: palette.ink, fontSize: 38, fontWeight: 800 }}>
      <svg aria-hidden width={40} height={40} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
      @{clean}
    </div>
  );
}

/**
 * Foto preenchendo a moldura (style: largura, altura, cantos…), com o
 * enquadramento escolhido (posição e zoom). Sem foto, mostra o emblema.
 *
 * Como funciona: a <img> tem o tamanho da moldura vezes o zoom, cobre esse
 * espaço com object-fit e é deslocada pela mesma porcentagem. Assim x/y = 0
 * mostra a borda esquerda/de cima, 100 a direita/de baixo, e o zoom nunca
 * deixa aparecer espaço vazio. É só CSS (o html-to-image copia igual no PNG).
 */
export function Photo({ photo, palette, style }: { photo: PhotoT | null | undefined; palette: Palette; style?: CSSProperties }) {
  if (!photo) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", background: palette.surface, ...style }}>
        <div style={{ opacity: 0.9 }}>
          <Emblem size={240} blade={palette.surfaceInk} />
        </div>
      </div>
    );
  }
  return (
    <div style={{ position: "relative", overflow: "hidden", ...style }}>
      <CroppedImage photo={photo} />
    </div>
  );
}

/** A <img> enquadrada; o elemento pai define a moldura (position relative + overflow hidden). */
export function CroppedImage({ photo }: { photo: PhotoT }) {
  const { x, y, zoom } = cropOf(photo);
  return (
    <img
      src={photo.url}
      alt={photo.alt ?? ""}
      draggable={false}
      style={{
        position: "absolute",
        left: `${-(zoom - 1) * x}%`,
        top: `${-(zoom - 1) * y}%`,
        width: `${zoom * 100}%`,
        height: `${zoom * 100}%`,
        maxWidth: "none",
        objectFit: "cover",
        objectPosition: `${x}% ${y}%`,
        display: "block",
      }}
    />
  );
}
