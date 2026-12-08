import { toPng } from "html-to-image";

/** Captura um nó do DOM como PNG (data URL), no tamanho pedido. */
export async function captureNode(node: HTMLElement, size: { width: number; height: number }): Promise<string> {
  await document.fonts.ready;
  const options = { pixelRatio: 1, cacheBust: true, ...size };
  // A primeira captura às vezes sai sem fontes/imagens no Safari; a segunda já vem completa.
  await toPng(node, options);
  return toPng(node, options);
}

/** "Boss derrotado!" → "boss-derrotado" (para nomes de arquivo). */
export function fileSlug(text: string, fallback: string) {
  const slug = text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || fallback;
}

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
