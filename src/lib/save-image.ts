/**
 * Salvar uma imagem gerada no navegador, inclusive no iPhone.
 *
 * No iOS, o link de download não leva a imagem para a galeria (no Safari vai
 * para o app Arquivos; no app instalado na tela de início não acontece nada), e
 * a folha de compartilhar só abre logo depois de um toque: depois de gerar a
 * imagem, que demora, o Safari recusa. Por isso, no iOS mostramos a imagem
 * pronta com um botão "Salvar ou compartilhar": esse toque novo abre a folha,
 * que tem "Salvar imagem" (vai para Fotos) e o Instagram. Tocar e segurar a
 * imagem também salva.
 *
 * Sem dependências (nem React), para servir em qualquer projeto.
 */

export type SaveResult = "downloaded" | "sheet";

/** iPhone, iPod e iPad (o iPad recente se apresenta como Mac com toque). */
export function isIOS() {
  if (typeof navigator === "undefined") return false;
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function dataUrlToFile(dataUrl: string, filename: string) {
  const [head, body] = dataUrl.split(",");
  const type = /data:([^;]+)/.exec(head)?.[1] ?? "image/png";
  const bin = atob(body);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new File([bytes], filename, { type });
}

type SaveOptions = {
  /** Abre a tela em qualquer aparelho (ex.: um botão "Compartilhar"). */
  sheet?: boolean;
  title?: string;
  /**
   * Outro arquivo para compartilhar no lugar da imagem (ex.: o PDF). A imagem
   * fica só como prévia. Fora do iOS, quem chama cuida de baixar esse arquivo.
   */
  file?: File;
};

/** Baixa a imagem; no iOS, abre a tela de salvar. */
export function saveImage(dataUrl: string, filename: string, opts: SaveOptions = {}): SaveResult {
  if (!opts.sheet && !isIOS()) {
    downloadDataUrl(dataUrl, filename);
    return "downloaded";
  }
  openSaveSheet(dataUrl, opts.file ?? dataUrlToFile(dataUrl, filename), opts.title ?? "Sua imagem está pronta");
  return "sheet";
}

function openSaveSheet(dataUrl: string, file: File, title: string) {
  document.getElementById("save-image-sheet")?.remove();
  const isImage = file.type.startsWith("image/");
  const canShare = typeof navigator.canShare === "function" && navigator.canShare({ files: [file] });
  const previous = document.activeElement as HTMLElement | null;

  const overlay = document.createElement("div");
  overlay.id = "save-image-sheet";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", title);
  overlay.style.cssText = [
    "position:fixed",
    "inset:0",
    "z-index:2147483000",
    "background:rgba(10,10,14,.82)",
    "display:flex",
    "flex-direction:column",
    "align-items:center",
    "justify-content:center",
    "gap:14px",
    "padding:max(16px,env(safe-area-inset-top)) 16px max(20px,env(safe-area-inset-bottom))",
    "font-family:system-ui,-apple-system,sans-serif",
    "color:#fff",
    "-webkit-tap-highlight-color:transparent",
  ].join(";");

  const heading = document.createElement("p");
  heading.textContent = title;
  heading.style.cssText = "margin:0;font-size:17px;font-weight:700;text-align:center";

  const img = document.createElement("img");
  img.src = dataUrl;
  img.alt = "Prévia da imagem gerada";
  img.style.cssText =
    "max-width:100%;max-height:58vh;min-height:0;object-fit:contain;border-radius:12px;box-shadow:0 10px 40px rgba(0,0,0,.5);-webkit-touch-callout:default;user-select:auto";

  const hint = document.createElement("p");
  hint.textContent = !isImage
    ? canShare
      ? "Toque em “Salvar ou compartilhar” para mandar pelo WhatsApp ou guardar em Arquivos."
      : "Este aparelho não consegue compartilhar o arquivo. Tente pelo computador."
    : canShare
      ? "Toque em “Salvar ou compartilhar” e escolha “Salvar imagem” para ir para as Fotos. Ou toque e segure a imagem."
      : "Toque e segure a imagem e escolha “Salvar em Fotos”.";
  hint.style.cssText = "margin:0;max-width:340px;font-size:14px;line-height:1.4;text-align:center;opacity:.85";

  const actions = document.createElement("div");
  actions.style.cssText = "display:flex;gap:10px;width:100%;max-width:360px";

  const buttonCss =
    "flex:1;min-height:48px;border-radius:999px;font:600 15px system-ui,-apple-system,sans-serif;border:0;cursor:pointer;padding:0 16px;white-space:nowrap";

  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "Fechar";
  close.style.cssText = `${buttonCss};background:rgba(255,255,255,.14);color:#fff`;

  const done = () => {
    overlay.remove();
    document.removeEventListener("keydown", onKey);
    previous?.focus?.();
  };
  const onKey = (e: KeyboardEvent) => e.key === "Escape" && done();
  close.addEventListener("click", done);
  overlay.addEventListener("click", (e) => e.target === overlay && done());
  document.addEventListener("keydown", onKey);

  actions.appendChild(close);

  if (canShare) {
    const share = document.createElement("button");
    share.type = "button";
    share.textContent = "Salvar ou compartilhar";
    share.style.cssText = `${buttonCss};flex:1.6;background:#fff;color:#111`;
    share.addEventListener("click", () => {
      // Chamado direto no toque (sem esperar nada antes), senão o Safari recusa.
      navigator.share({ files: [file] }).catch((e: Error) => {
        if (e.name !== "AbortError") hint.textContent = "Não deu para abrir o compartilhamento. Toque e segure a imagem para salvar.";
      });
    });
    actions.appendChild(share);
    queueMicrotask(() => share.focus());
  } else {
    queueMicrotask(() => close.focus());
  }

  overlay.append(heading, img, hint, actions);
  document.body.appendChild(overlay);
}
