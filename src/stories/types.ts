export const TEMPLATES = ["highlight", "spotlight", "wide", "backdrop", "achievement", "mosaic", "notice", "event"] as const;
export type Template = (typeof TEMPLATES)[number];

export const TEMPLATE_INFO: Record<Template, { label: string; hint: string }> = {
  highlight: { label: "Destaque", hint: "Uma foto grande, título e uma frase." },
  spotlight: { label: "Foto grande", hint: "A foto ocupa toda a parte de cima do story." },
  wide: { label: "Print largo", hint: "Para prints deitados do jogo: a foto vai de ponta a ponta." },
  backdrop: { label: "Foto dupla", hint: "A mesma foto no fundo, coberta pela cor do tema, e em destaque no meio." },
  achievement: { label: "Conquista", hint: "Selo, foto, até 3 detalhes (level, vocação…) e uma frase." },
  mosaic: { label: "Mosaico", hint: "1 a 4 fotos em polaroids, com título." },
  notice: { label: "Aviso", hint: "Só texto: recrutamento, recados." },
  event: { label: "Evento", hint: "Ingresso com data, horário e local." },
};

export const THEMES = ["floresta", "pergaminho", "terracota", "chope", "noite"] as const;
export type Theme = (typeof THEMES)[number];

/**
 * Uma foto importada. w/h: tamanho em px (para saber a proporção).
 * x/y: qual parte aparece quando a foto é maior que a moldura (0 a 100, 50 = centro).
 * zoom: 1 = a foto só cobre a moldura; até 3.
 */
export type Photo = { url: string; alt?: string; w?: number; h?: number; x?: number; y?: number; zoom?: number };

/** Formato da foto nos layouts que deixam escolher. "original" mantém a proporção da foto. */
export const RATIOS = ["original", "1:1", "4:5", "4:3", "16:9"] as const;
export type Ratio = (typeof RATIOS)[number];
export type Detail = { id: string; label: string; value: string };

type Base = { theme: Theme };

export type StoryDataMap = {
  highlight: Base & { photo: Photo | null; title: string; text: string; seal: boolean; sealText: string };
  achievement: Base & { kicker: string; photo: Photo | null; title: string; details: Detail[]; text: string };
  spotlight: Base & { photo: Photo | null; kicker: string; title: string; text: string };
  wide: Base & { photo: Photo | null; kicker: string; title: string; text: string; ratio: Ratio };
  /** overlay: quanto a cor do tema cobre a foto de fundo, de 0 a 100. */
  backdrop: Base & { photo: Photo | null; kicker: string; title: string; text: string; overlay: number; ratio: Ratio };
  mosaic: Base & { title: string; subtitle: string; photos: Photo[] };
  notice: Base & { kicker: string; title: string; text: string; cta: string };
  event: Base & { title: string; date: string; time: string; place: string; notes: string; photo: Photo | null };
};

export type Story = { [K in Template]: { template: K; data: StoryDataMap[K] } }[Template];

/** Dados da guild que aparecem em todos os stories (nome, @ e logo). */
export type Guild = { name: string; handle: string; logo: string | null };

/** Um modelo pronto, guardado em src/presets.ts. */
export type Preset = { id: string; name: string; story: Story };
