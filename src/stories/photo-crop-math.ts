import type { Photo, Ratio } from "./types";

/** Enquadramento de uma foto, com os valores padrão (centralizada, sem zoom). */
export function cropOf(photo: Photo) {
  return { x: photo.x ?? 50, y: photo.y ?? 50, zoom: photo.zoom ?? 1 };
}

export const MAX_ZOOM = 3;

/** Proporção (largura / altura) de cada formato. "original" usa a da foto (ou 16:9 se ainda não se sabe). */
export function ratioValue(ratio: Ratio, photo: Photo | null): number {
  switch (ratio) {
    case "1:1":
      return 1;
    case "4:5":
      return 4 / 5;
    case "4:3":
      return 4 / 3;
    case "16:9":
      return 16 / 9;
    case "original":
      return photo?.w && photo.h ? photo.w / photo.h : 16 / 9;
  }
}

/** Maior retângulo com a proporção `aspect` que cabe em maxW × maxH. */
export function fitBox(aspect: number, maxW: number, maxH: number) {
  return aspect > maxW / maxH ? { w: maxW, h: Math.round(maxW / aspect) } : { w: Math.round(maxH * aspect), h: maxH };
}

/**
 * Quanto a foto passa da moldura (em px), na horizontal e na vertical, com o
 * zoom atual. É o quanto dá para arrastar em cada direção.
 */
export function overflow(photo: Photo, boxW: number, boxH: number, naturalW: number, naturalH: number) {
  const { zoom } = cropOf(photo);
  const cover = Math.max(boxW / naturalW, boxH / naturalH);
  return { x: naturalW * cover * zoom - boxW, y: naturalH * cover * zoom - boxH };
}
