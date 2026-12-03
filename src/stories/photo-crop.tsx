import { Move, RotateCcw } from "lucide-react";
import { useId, useRef, type PointerEvent } from "react";
import { Button } from "../ui";
import { CroppedImage } from "./decorations";
import { cropOf, MAX_ZOOM, overflow } from "./photo-crop-math";
import type { Photo } from "./types";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Ajuste de enquadramento: mostra a foto na proporção da moldura do layout.
 * Arrastar move a foto; o controle deslizante dá zoom. Usa o mesmo
 * CroppedImage do story, então o que se vê aqui é o que sai no PNG.
 */
export function PhotoCrop({ photo, aspect, round, onChange }: { photo: Photo; aspect: number; round?: boolean; onChange: (photo: Photo) => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ px: number; py: number; x: number; y: number; ox: number; oy: number } | null>(null);
  const zoomId = useId();
  const { x, y, zoom } = cropOf(photo);

  // Molduras em pé ficam limitadas pela altura, para não ocupar a tela toda.
  const width = aspect >= 1 ? 320 : Math.round(360 * aspect);

  function naturalSize() {
    const img = boxRef.current?.querySelector("img");
    return { w: photo.w ?? img?.naturalWidth ?? 1, h: photo.h ?? img?.naturalHeight ?? 1 };
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    const box = boxRef.current;
    if (!box) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const { width: bw, height: bh } = box.getBoundingClientRect();
    const n = naturalSize();
    const o = overflow(photo, bw, bh, n.w, n.h);
    drag.current = { px: e.clientX, py: e.clientY, x, y, ox: o.x, oy: o.y };
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d) return;
    // Arrastar para a direita mostra mais da esquerda da foto (x diminui), e vice-versa.
    const nx = d.ox > 0.5 ? clamp(d.x - ((e.clientX - d.px) / d.ox) * 100, 0, 100) : 50;
    const ny = d.oy > 0.5 ? clamp(d.y - ((e.clientY - d.py) / d.oy) * 100, 0, 100) : 50;
    onChange({ ...photo, x: Math.round(nx * 10) / 10, y: Math.round(ny * 10) / 10 });
  }

  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-linha bg-papel p-3">
      <div
        ref={boxRef}
        role="img"
        aria-label="Enquadramento da foto. Arraste para mover."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="relative mx-auto cursor-grab touch-none overflow-hidden bg-papel-escuro shadow-inner select-none active:cursor-grabbing"
        style={{ width, maxWidth: "100%", aspectRatio: aspect, borderRadius: round ? 999 : 12 }}
      >
        <CroppedImage photo={photo} />
        <span className="pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-xs font-bold text-white">
          <Move className="size-3.5" aria-hidden /> Arraste para mover
        </span>
      </div>
      <div className="flex items-center gap-3">
        <label htmlFor={zoomId} className="text-sm font-bold text-tinta">
          Zoom
        </label>
        <input
          id={zoomId}
          type="range"
          min={1}
          max={MAX_ZOOM}
          step={0.01}
          value={zoom}
          onChange={(e) => onChange({ ...photo, zoom: Number(e.target.value) })}
          className="min-w-0 flex-1 accent-ouro-700"
        />
        <Button variant="ghost" size="sm" onClick={() => onChange({ ...photo, x: 50, y: 50, zoom: 1 })}>
          <RotateCcw /> Centralizar
        </Button>
      </div>
    </div>
  );
}
