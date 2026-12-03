import { Plus, Trash2 } from "lucide-react";
import { cn } from "../lib/export-image";
import { Button, Checkbox, Field, Input, Segmented, Textarea } from "../ui";
import { PhotoField } from "./photo-field";
import { PALETTES, THEME_LABEL, type Layout } from "./theme";
import { achievementPhotoSize } from "./templates/achievement";
import { backdropPhotoSize } from "./templates/backdrop";
import { spotlightPhotoSize } from "./templates/spotlight";
import { widePhotoSize } from "./templates/wide";
import { THEMES, type Ratio, type Story, type StoryDataMap, type Template, type Theme } from "./types";

/** layout: o formato escolhido (story ou post), para o ajuste de foto usar a moldura certa. */
type FormProps<K extends Template> = { data: StoryDataMap[K]; onChange: (data: StoryDataMap[K]) => void; layout: Layout };

/** Formulário do modelo do story. */
export function StoryForm({ story, onChange, layout }: { story: Story; onChange: (story: Story) => void; layout: Layout }) {
  switch (story.template) {
    case "highlight":
      return <HighlightForm data={story.data} layout={layout} onChange={(data) => onChange({ template: "highlight", data })} />;
    case "spotlight":
      return <SpotlightForm data={story.data} layout={layout} onChange={(data) => onChange({ template: "spotlight", data })} />;
    case "wide":
      return <WideForm data={story.data} layout={layout} onChange={(data) => onChange({ template: "wide", data })} />;
    case "backdrop":
      return <BackdropForm data={story.data} layout={layout} onChange={(data) => onChange({ template: "backdrop", data })} />;
    case "achievement":
      return <AchievementForm data={story.data} layout={layout} onChange={(data) => onChange({ template: "achievement", data })} />;
    case "mosaic":
      return <MosaicForm data={story.data} layout={layout} onChange={(data) => onChange({ template: "mosaic", data })} />;
    case "notice":
      return <NoticeForm data={story.data} layout={layout} onChange={(data) => onChange({ template: "notice", data })} />;
    case "event":
      return <EventForm data={story.data} layout={layout} onChange={(data) => onChange({ template: "event", data })} />;
  }
}

const aspectOf = (size: { w: number; h: number }) => size.w / size.h;

function useSet<T extends object>(data: T, onChange: (data: T) => void) {
  return <K extends keyof T>(key: K, value: T[K]) => onChange({ ...data, [key]: value });
}

function ThemePicker({ value, onChange }: { value: Theme; onChange: (theme: Theme) => void }) {
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="mb-1.5 text-sm font-bold text-tinta">Cores</legend>
      <div className="flex flex-wrap gap-3">
        {THEMES.map((t) => (
          <label key={t} className="flex cursor-pointer flex-col items-center gap-1.5">
            <input type="radio" name="theme" value={t} checked={value === t} onChange={() => onChange(t)} className="peer sr-only" />
            <span
              aria-hidden
              className={cn(
                "flex size-12 items-center justify-center rounded-full border-2 peer-focus-visible:outline-2 peer-focus-visible:outline-ouro-600",
                value === t ? "border-ouro-700 shadow-[0_0_0_3px_#fff,0_0_0_5px_#8E6414]" : "border-linha",
              )}
              style={{ background: PALETTES[t].bg }}
            >
              <span className="size-4 rounded-full" style={{ background: PALETTES[t].accent }} />
            </span>
            <span className="text-xs text-cinza">{THEME_LABEL[t]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function TextField({ label, value, max, onChange, optional, hint }: { label: string; value: string; max: number; onChange: (v: string) => void; optional?: boolean; hint?: string }) {
  return (
    <Field label={label} optional={optional} hint={hint}>
      {(p) => <Input {...p} maxLength={max} value={value} onChange={(e) => onChange(e.target.value)} />}
    </Field>
  );
}

function LongTextField({ label, value, max, onChange }: { label: string; value: string; max: number; onChange: (v: string) => void }) {
  return (
    <Field label={label} optional hint={`${value.length}/${max}`}>
      {(p) => <Textarea {...p} rows={3} maxLength={max} value={value} onChange={(e) => onChange(e.target.value)} />}
    </Field>
  );
}

function HighlightForm({ data, onChange }: FormProps<"highlight">) {
  const set = useSet(data, onChange);
  return (
    <div className="flex flex-col gap-4">
      <ThemePicker value={data.theme} onChange={(t) => set("theme", t)} />
      <PhotoField label="Foto" aspect={1} value={data.photo} onChange={(v) => set("photo", v)} />
      <TextField label="Título" max={60} value={data.title} onChange={(v) => set("title", v)} />
      <LongTextField label="Frase" max={180} value={data.text} onChange={(v) => set("text", v)} />
      <Checkbox label="Mostrar selo" checked={data.seal} onChange={(e) => set("seal", e.target.checked)} />
      {data.seal && <TextField label="Texto do selo" max={40} hint="Use • para separar" value={data.sealText} onChange={(v) => set("sealText", v.toUpperCase())} />}
    </div>
  );
}

/** Campos comuns aos modelos de foto grande: tema, foto, faixa, título e frase. */
function PhotoStoryFields<T extends StoryDataMap["spotlight"]>({
  data,
  onChange,
  photoHint,
  aspect,
  ratios,
}: {
  data: T;
  onChange: (data: T) => void;
  photoHint: string;
  aspect: number;
  layout?: Layout;
  /** Formatos que o layout oferece (só nos que deixam escolher). */
  ratios?: { value: Ratio; label: string }[];
}) {
  const set = useSet(data, onChange);
  return (
    <>
      <ThemePicker value={data.theme} onChange={(t) => set("theme", t)} />
      <PhotoField label="Foto" aspect={aspect} value={data.photo} onChange={(v) => set("photo", v)} />
      <p className="-mt-2 text-xs text-cinza">{photoHint}</p>
      {ratios && "ratio" in data && data.photo && (
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-bold text-tinta">Formato da foto</span>
          <Segmented
            name="ratio"
            legend="Formato da foto"
            value={data.ratio as Ratio}
            onChange={(ratio) => onChange({ ...data, ratio })}
            options={ratios}
          />
        </div>
      )}
      <TextField label="Faixa" optional max={30} hint="Ex.: Boss derrotado" value={data.kicker} onChange={(v) => set("kicker", v)} />
      <TextField label="Título" max={40} value={data.title} onChange={(v) => set("title", v)} />
      <LongTextField label="Frase" max={120} value={data.text} onChange={(v) => set("text", v)} />
    </>
  );
}

function SpotlightForm(props: FormProps<"spotlight">) {
  return (
    <div className="flex flex-col gap-4">
      <PhotoStoryFields {...props} aspect={aspectOf(spotlightPhotoSize(props.layout))} photoHint="Fotos em pé ou quadradas ficam melhores. Use o ajuste para escolher o que aparece." />
    </div>
  );
}

function WideForm(props: FormProps<"wide">) {
  return (
    <div className="flex flex-col gap-4">
      <PhotoStoryFields
        {...props}
        aspect={aspectOf(widePhotoSize(props.data, props.layout))}
        ratios={[
          { value: "original", label: "Original" },
          { value: "16:9", label: "16:9" },
        ]}
        photoHint="Feito para prints deitados do jogo: a foto vai de ponta a ponta."
      />
    </div>
  );
}

function BackdropForm(props: FormProps<"backdrop">) {
  const { data, onChange } = props;
  return (
    <div className="flex flex-col gap-4">
      <PhotoStoryFields
        {...props}
        aspect={aspectOf(backdropPhotoSize(props.data, props.layout))}
        ratios={[
          { value: "original", label: "Original" },
          { value: "1:1", label: "Quadrado" },
          { value: "4:5", label: "Em pé" },
        ]}
        photoHint="A mesma foto vai no fundo (desfocada) e no meio, com moldura."
      />
      {data.photo && (
        <Field label="Cor por cima do fundo" hint={`${data.overlay}%`}>
          {(p) => (
            <input
              {...p}
              type="range"
              min={30}
              max={90}
              step={5}
              value={data.overlay}
              onChange={(e) => onChange({ ...data, overlay: Number(e.target.value) })}
              className="w-full accent-ouro-700"
            />
          )}
        </Field>
      )}
    </div>
  );
}

function AchievementForm({ data, onChange, layout }: FormProps<"achievement">) {
  const set = useSet(data, onChange);
  const setDetail = (id: string, patch: Partial<StoryDataMap["achievement"]["details"][number]>) =>
    set("details", data.details.map((d) => (d.id === id ? { ...d, ...patch } : d)));
  return (
    <div className="flex flex-col gap-4">
      <ThemePicker value={data.theme} onChange={(t) => set("theme", t)} />
      <TextField label="Selo" optional max={30} hint="Ex.: Level up!, Novo membro" value={data.kicker} onChange={(v) => set("kicker", v)} />
      <TextField label="Título" max={40} hint="Ex.: nome do char" value={data.title} onChange={(v) => set("title", v)} />
      <PhotoField label="Foto" aspect={aspectOf(achievementPhotoSize(data, layout))} value={data.photo} onChange={(v) => set("photo", v)} />
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1.5 text-sm font-bold text-tinta">Detalhes (até 3)</legend>
        {data.details.map((d, i) => (
          <div key={d.id} className="grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)_auto] items-center gap-2">
            <Input aria-label={`Rótulo ${i + 1}`} placeholder="Rótulo" maxLength={20} value={d.label} onChange={(e) => setDetail(d.id, { label: e.target.value })} />
            <Input aria-label={`Valor ${i + 1}`} placeholder="Valor" maxLength={30} value={d.value} onChange={(e) => setDetail(d.id, { value: e.target.value })} />
            <Button variant="ghost" size="icon" onClick={() => set("details", data.details.filter((x) => x.id !== d.id))} aria-label={`Remover detalhe ${i + 1}`}>
              <Trash2 />
            </Button>
          </div>
        ))}
        {data.details.length < 3 && (
          <Button variant="secondary" size="sm" className="self-start" onClick={() => set("details", [...data.details, { id: crypto.randomUUID(), label: "", value: "" }])}>
            <Plus /> Adicionar detalhe
          </Button>
        )}
      </fieldset>
      <LongTextField label="Frase" max={120} value={data.text} onChange={(v) => set("text", v)} />
    </div>
  );
}

function MosaicForm({ data, onChange }: FormProps<"mosaic">) {
  const set = useSet(data, onChange);
  const slots = Math.min(4, Math.max(2, data.photos.length + (data.photos.length < 4 ? 1 : 0)));
  return (
    <div className="flex flex-col gap-4">
      <ThemePicker value={data.theme} onChange={(t) => set("theme", t)} />
      <TextField label="Título" max={40} value={data.title} onChange={(v) => set("title", v)} />
      <TextField label="Subtítulo" optional max={120} value={data.subtitle} onChange={(v) => set("subtitle", v)} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {Array.from({ length: slots }, (_, i) => (
          <PhotoField
            key={i}
            label={`Foto ${i + 1}`}
            aspect={1}
            value={data.photos[i] ?? null}
            onChange={(photo) => {
              const photos = [...data.photos];
              if (photo) photos[i] = photo;
              else photos.splice(i, 1);
              set("photos", photos.filter(Boolean).slice(0, 4));
            }}
          />
        ))}
      </div>
    </div>
  );
}

function NoticeForm({ data, onChange }: FormProps<"notice">) {
  const set = useSet(data, onChange);
  return (
    <div className="flex flex-col gap-4">
      <ThemePicker value={data.theme} onChange={(t) => set("theme", t)} />
      <TextField label="Chamada pequena" optional max={30} hint="Ex.: Atenção, guild" value={data.kicker} onChange={(v) => set("kicker", v)} />
      <TextField label="Título" max={50} value={data.title} onChange={(v) => set("title", v)} />
      <LongTextField label="Texto" max={240} value={data.text} onChange={(v) => set("text", v)} />
      <TextField label="Botão" optional max={40} hint="Ex.: Chama no Discord" value={data.cta} onChange={(v) => set("cta", v)} />
    </div>
  );
}

function EventForm({ data, onChange }: FormProps<"event">) {
  const set = useSet(data, onChange);
  return (
    <div className="flex flex-col gap-4">
      <ThemePicker value={data.theme} onChange={(t) => set("theme", t)} />
      <TextField label="Título" max={40} value={data.title} onChange={(v) => set("title", v)} />
      <div className="grid grid-cols-2 gap-3">
        <TextField label="Data" max={14} hint="Ex.: SÁB 14/12" value={data.date} onChange={(v) => set("date", v.toUpperCase())} />
        <TextField label="Horário" optional max={14} value={data.time} onChange={(v) => set("time", v)} />
      </div>
      <TextField label="Local" optional max={60} value={data.place} onChange={(v) => set("place", v)} />
      <LongTextField label="Observações" max={160} value={data.notes} onChange={(v) => set("notes", v)} />
      <PhotoField label="Foto" aspect={1} round value={data.photo} onChange={(v) => set("photo", v)} />
    </div>
  );
}
