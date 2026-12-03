import { Crop, ImagePlus, X } from "lucide-react";
import { useRef, useState } from "react";
import { imageFileToDataUrl } from "../lib/images";
import { Button } from "../ui";
import { PhotoCrop } from "./photo-crop";
import type { Photo } from "./types";

/** Importa uma foto do aparelho. Fica só no navegador, nada é enviado. */
export function PhotoField({
  label,
  value,
  onChange,
  maxSize = 1600,
  aspect,
  round,
}: {
  label: string;
  value: Photo | null;
  onChange: (photo: Photo | null) => void;
  maxSize?: number;
  /** Proporção (largura / altura) da moldura no story. Com ela, aparece o ajuste de enquadramento. */
  aspect?: number;
  /** A moldura é redonda. */
  round?: boolean;
}) {
  const [cropping, setCropping] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const img = await imageFileToDataUrl(file, maxSize);
      onChange({ url: img.url, w: img.width, h: img.height, alt: file.name.replace(/\.[^.]+$/, "") });
    } catch {
      setError("Não foi possível ler essa imagem.");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const pick = () => fileRef.current?.click();

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-bold text-tinta">
        {label} <span className="font-normal text-cinza">(opcional)</span>
      </span>
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={pick}
          disabled={busy}
          className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-linha bg-papel text-cinza hover:border-ouro-600"
          aria-label={value ? `Trocar ${label.toLowerCase()}` : `Importar ${label.toLowerCase()}`}
        >
          {value ? <img src={value.url} alt="" className="size-full object-cover" /> : <ImagePlus className="size-6" aria-hidden />}
        </button>
        <div className="flex flex-col items-start gap-1">
          <Button variant="secondary" size="sm" onClick={pick} disabled={busy}>
            {busy ? "Carregando…" : value ? "Trocar foto" : "Importar foto"}
          </Button>
          {value && aspect && (
            <Button variant={cropping ? "soft" : "ghost"} size="sm" onClick={() => setCropping((c) => !c)} aria-expanded={cropping}>
              <Crop /> {cropping ? "Fechar ajuste" : "Ajustar enquadramento"}
            </Button>
          )}
          {value && (
            <Button variant="ghost" size="sm" onClick={() => onChange(null)}>
              <X /> Remover
            </Button>
          )}
        </div>
      </div>
      {value && aspect && cropping && <PhotoCrop photo={value} aspect={aspect} round={round} onChange={onChange} />}
      {error && <p className="text-sm text-red-700">{error}</p>}
    </div>
  );
}
