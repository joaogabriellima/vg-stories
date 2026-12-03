import type { Guild, Preset } from "./stories/types";

/**
 * Guild padrão. Cada pessoa pode trocar nome, @ e logo no app (fica salvo no
 * navegador dela); estes valores valem para quem abre pela primeira vez.
 */
export const DEFAULT_GUILD: Guild = {
  name: "Valley Guardians",
  handle: "valleyguardians.gentebra",
  logo: null,
};

/**
 * Modelos prontos. Para criar um novo, copie um bloco, troque o `id` e os
 * textos. As fotos ficam vazias: cada pessoa importa as dela no app.
 */
export const PRESETS: Preset[] = [
  {
    id: "boss",
    name: "Boss derrotado",
    story: {
      template: "highlight",
      data: {
        theme: "terracota",
        photo: null,
        title: "Boss derrotado!",
        text: "Mais um pra conta da guild. GG a todos que colaram!",
        seal: true,
        sealText: "VALLEY GUARDIANS • EST. BLUMENAU •",
      },
    },
  },
  {
    id: "loot",
    name: "Drop raro",
    story: {
      template: "highlight",
      data: {
        theme: "noite",
        photo: null,
        title: "Que drop!",
        text: "Saiu na hunt de hoje. Quem vem na próxima?",
        seal: false,
        sealText: "VALLEY GUARDIANS • EST. BLUMENAU •",
      },
    },
  },
  {
    id: "foto-grande",
    name: "Foto grande",
    story: {
      template: "spotlight",
      data: {
        theme: "floresta",
        photo: null,
        kicker: "Momento da guild",
        title: "Que dia!",
        text: "Valley Guardians reunida em Gentebra.",
      },
    },
  },
  {
    id: "print",
    name: "Print da hunt",
    story: {
      template: "wide",
      data: {
        theme: "noite",
        photo: null,
        kicker: "Direto da hunt",
        title: "Olha esse print",
        text: "Quem estava lá sabe o quanto rendeu.",
        ratio: "original",
      },
    },
  },
  {
    id: "foto-dupla",
    name: "Foto dupla",
    story: {
      template: "backdrop",
      data: {
        theme: "terracota",
        photo: null,
        kicker: "Destaque",
        title: "Foi histórico",
        text: "Registro pra guardar na taverna.",
        overlay: 60,
        ratio: "original",
      },
    },
  },
  {
    id: "level-up",
    name: "Level up",
    story: {
      template: "achievement",
      data: {
        theme: "pergaminho",
        kicker: "Level up!",
        photo: null,
        title: "Nome do char",
        details: [
          { id: "d1", label: "Level", value: "300" },
          { id: "d2", label: "Vocação", value: "Knight" },
        ],
        text: "Parabéns, fulaninho! Agora é aprender a jogar.",
      },
    },
  },
  {
    id: "novo-membro",
    name: "Novo membro",
    story: {
      template: "achievement",
      data: {
        theme: "noite",
        kicker: "Novo membro",
        photo: null,
        title: "Nome do char",
        details: [
          { id: "d1", label: "Level", value: "250" },
          { id: "d2", label: "Vocação", value: "Druid" },
        ],
        text: "",
      },
    },
  },
  {
    id: "hunt",
    name: "Hunt da semana",
    story: {
      template: "mosaic",
      data: { theme: "floresta", title: "Hunt da semana", subtitle: "Os melhores momentos do grupo", photos: [] },
    },
  },
  {
    id: "recrutamento",
    name: "Recrutamento",
    story: {
      template: "notice",
      data: {
        theme: "noite",
        kicker: "Recrutamento aberto",
        title: "Vem pra guild!",
        text: "Procuramos gente ativa, que goste de hunt em grupo e de crescer junto.",
        cta: "Manda DM",
      },
    },
  },
  {
    id: "evento",
    name: "Evento da guild",
    story: {
      template: "event",
      data: {
        theme: "pergaminho",
        title: "Hunt em grupo",
        date: "SÁB 14/12",
        time: "20h",
        place: "Ponto de encontro: depot",
        notes: "Leve supplies para 2 horas. Vagas por ordem de chegada.",
        photo: null,
      },
    },
  },
];
