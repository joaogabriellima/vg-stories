/** Dimensões que cabem em maxSize mantendo a proporção (nunca amplia). */
export function fitWithin(width: number, height: number, maxSize: number) {
  const scale = Math.min(1, maxSize / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

/**
 * Lê uma foto do computador/celular, reduz e devolve como data URL (com o
 * tamanho final em px). Tudo
 * acontece no navegador: nada é enviado para servidor nenhum.
 */
export async function imageFileToDataUrl(file: File, maxSize: number, quality = 0.85): Promise<{ url: string; width: number; height: number }> {
  if (!file.type.startsWith("image/")) throw new Error("Arquivo não é uma imagem");
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("Não foi possível ler a imagem");
  });
  const { width, height } = fitWithin(bitmap.width, bitmap.height, maxSize);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas não disponível");
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const webp = canvas.toDataURL("image/webp", quality);
  const url = webp.startsWith("data:image/webp") ? webp : canvas.toDataURL("image/jpeg", quality);
  return { url, width, height };
}
