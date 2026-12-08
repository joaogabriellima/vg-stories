import { ChevronLeft, Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { captureNode, cn, ensureVisible, fileSlug } from "./lib/export-image";
import { saveImage } from "./lib/save-image";
import { DEFAULT_GUILD, PRESETS } from "./presets";
import { ScaledStory } from "./stories/canvas";
import { StoryForm } from "./stories/forms";
import { PhotoField } from "./stories/photo-field";
import { FORMAT_INFO, FORMATS, LAYOUTS, type Format } from "./stories/theme";
import { TEMPLATE_INFO, type Guild, type Preset } from "./stories/types";
import { Button, Card, Checkbox, Field, Input, Segmented } from "./ui";

const GUILD_KEY = "guild-stories:guild";

/** Começo do nome do arquivo baixado, por formato. */
const FILE_PREFIX: Record<Format, string> = { story: "story", square: "post-quadrado", portrait: "post-retrato" };

/** Nome, @ e logo da guild ficam salvos no navegador de cada pessoa. */
function useGuild() {
  const [guild, setGuild] = useState<Guild>(() => {
    try {
      const saved = localStorage.getItem(GUILD_KEY);
      return saved ? { ...DEFAULT_GUILD, ...(JSON.parse(saved) as Partial<Guild>) } : DEFAULT_GUILD;
    } catch {
      return DEFAULT_GUILD;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(GUILD_KEY, JSON.stringify(guild));
    } catch {
      // Navegador sem espaço ou em modo privado: segue sem salvar.
    }
  }, [guild]);
  return [guild, setGuild] as const;
}

export function App() {
  const [guild, setGuild] = useGuild();
  const [editing, setEditing] = useState<Preset | null>(null);

  return (
    <div className="min-h-dvh">
      <header className="border-b border-linha bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
          <img src="/vg-emblem.png" alt="" className="size-9" />
          <span className="font-display text-xl font-bold text-tinta">Stories · Valley Guardians</span>
        </div>
      </header>
      {editing ? (
        <Editor key={editing.id} preset={editing} guild={guild} onBack={() => setEditing(null)} />
      ) : (
        <Gallery guild={guild} onGuild={setGuild} onPick={(p) => setEditing({ ...p, story: structuredClone(p.story) })} />
      )}
    </div>
  );
}

function GuildCard({ guild, onChange }: { guild: Guild; onChange: (g: Guild) => void }) {
  return (
    <Card title="Sua guild" className="flex flex-col">
      <p className="-mt-2 mb-4 text-sm text-cinza">Aparece em todos os stories. Fica salvo só neste navegador.</p>
      <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto]">
        <Field label="Nome da guild" optional>
          {(p) => <Input {...p} maxLength={30} value={guild.name} onChange={(e) => onChange({ ...guild, name: e.target.value })} />}
        </Field>
        <Field label="@ do Instagram" optional>
          {(p) => <Input {...p} maxLength={40} placeholder="@suaguild" value={guild.handle} onChange={(e) => onChange({ ...guild, handle: e.target.value })} />}
        </Field>
        <PhotoField
          label="Logo"
          maxSize={400}
          value={guild.logo ? { url: guild.logo } : null}
          onChange={(photo) => onChange({ ...guild, logo: photo?.url ?? null })}
        />
      </div>
    </Card>
  );
}

function Gallery({ guild, onGuild, onPick }: { guild: Guild; onGuild: (g: Guild) => void; onPick: (p: Preset) => void }) {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6">
      <GuildCard guild={guild} onChange={onGuild} />
      <section className="flex flex-col gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-tinta">Escolha um modelo</h1>
          <p className="text-cinza">Troque os textos, importe fotos (opcional) e baixe o PNG em 1080 × 1920.</p>
        </div>
        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {PRESETS.map((preset) => (
            <li key={preset.id}>
              <button type="button" onClick={() => onPick(preset)} className="group flex w-full flex-col gap-2 text-left">
                <ScaledStory story={preset.story} guild={guild} className="w-full rounded-2xl shadow-md ring-ouro-600 transition group-hover:shadow-xl group-focus-visible:ring-2" />
                <span className="flex flex-col">
                  <span className="font-bold text-tinta">{preset.name}</span>
                  <span className="text-sm text-cinza">{TEMPLATE_INFO[preset.story.template].label}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

function Editor({ preset, guild, onBack }: { preset: Preset; guild: Guild; onBack: () => void }) {
  const [story, setStory] = useState(preset.story);
  const [safeArea, setSafeArea] = useState(true);
  const [view, setView] = useState<"edit" | "preview">("edit");
  const [format, setFormat] = useState<Format>("story");
  const layout = LAYOUTS[format];
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  async function download() {
    if (!canvasRef.current) return;
    setExporting(true);
    setError(null);
    try {
      await ensureVisible(canvasRef.current, () => setView("preview"));
      const png = await captureNode(canvasRef.current, { width: layout.W, height: layout.H });
      saveImage(png, `${FILE_PREFIX[format]}-${fileSlug(preset.name, "guild")}.png`, { title: format === "story" ? "Seu story está pronto" : "Seu post está pronto" });
    } catch {
      setError("Não foi possível gerar a imagem. Tente de novo.");
    } finally {
      setExporting(false);
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={onBack} aria-label="Voltar aos modelos">
            <ChevronLeft />
          </Button>
          <div>
            <h1 className="font-display text-xl font-bold text-tinta">{preset.name}</h1>
            <p className="text-sm text-cinza">{TEMPLATE_INFO[story.template].hint}</p>
          </div>
        </div>
        <Button onClick={download} disabled={exporting}>
          <Download /> {exporting ? "Gerando…" : format === "story" ? "Baixar story" : "Baixar post"}
        </Button>
      </div>

      <div className="mb-5 flex flex-col gap-1.5 sm:max-w-xl">
        <span className="text-sm font-bold text-tinta">Formato</span>
        <Segmented
          name="format"
          legend="Formato"
          value={format}
          onChange={setFormat}
          options={FORMATS.map((f) => ({ value: f, label: `${FORMAT_INFO[f].label} · ${FORMAT_INFO[f].short}` }))}
        />
        <p className="text-xs text-cinza">O mesmo conteúdo serve para os três: troque e baixe de novo para ter story e post.</p>
      </div>
      {error && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}

      <div className="mb-4 lg:hidden">
        <Segmented
          name="view"
          legend="Modo"
          value={view}
          onChange={setView}
          options={[
            { value: "edit", label: "Editar" },
            { value: "preview", label: "Visualizar" },
          ]}
        />
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
        <div className={cn("min-w-0", view !== "edit" && "max-lg:hidden")}>
          <Card title="Conteúdo">
            <StoryForm story={story} onChange={setStory} layout={layout} />
          </Card>
        </div>
        {/* Sempre montada (só escondida no celular) para o PNG funcionar em qualquer aba. */}
        <div className={cn("flex min-w-0 flex-col gap-3 lg:sticky lg:top-6", view !== "preview" && "max-lg:hidden")}>
          <ScaledStory
            story={story}
            guild={guild}
            format={format}
            canvasRef={canvasRef}
            showSafeArea={safeArea}
            className={cn("mx-auto w-full rounded-[1.75rem] shadow-xl", format === "story" ? "max-w-[420px]" : "max-w-[480px]")}
          />
          {format === "story" && (
            <Checkbox label="Mostrar áreas que o Instagram cobre" checked={safeArea} onChange={(e) => setSafeArea(e.target.checked)} className="justify-center text-sm" />
          )}
        </div>
      </div>
    </main>
  );
}
