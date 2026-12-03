# Stories da Guild

Gerador de stories (1080 × 1920) e posts do feed (quadrado 1080 × 1080 e retrato
1080 × 1350) para o Instagram. Roda todo no navegador:
sem servidor e sem banco. As fotos importadas nunca saem do aparelho.

## Rodar

```bash
yarn
yarn dev      # http://localhost:5173
yarn build    # gera dist/ (site estático: Vercel, Netlify, GitHub Pages…)
```

## Como funciona

- **Modelos prontos** ficam em `src/presets.ts`. Para criar um, copie um bloco,
  troque o `id`, o nome e os textos. Os layouts disponíveis são:
  `highlight` (Destaque), `spotlight` (Foto grande), `wide` (Print largo),
  `backdrop` (Foto dupla), `achievement` (Conquista), `mosaic` (Mosaico),
  `notice` (Aviso) e `event` (Evento).
- **Guild:** o padrão de nome, @ e logo também fica em `src/presets.ts`. Cada pessoa
  pode trocar no app; fica salvo só no navegador dela.
- **Cores:** os temas (Floresta, Pergaminho, Terracota, Chope, Noite) seguem a paleta do
  Manual de Identidade Visual da Valley Guardians e estão em `src/stories/theme.ts`.
- **Layouts:** cada um é um componente em `src/stories/templates/`, desenhado
  em 1080 × 1920 px reais. A prévia só reduz com `scale()`, e o PNG é capturado
  com `html-to-image`. O conteúdo respeita as áreas que o Instagram cobre
  (250 px em cima, 340 px embaixo).
