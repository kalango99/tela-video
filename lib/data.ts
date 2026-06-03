export type ChannelKey =
  | "nebula"
  | "fronteira"
  | "campo"
  | "ritmo"
  | "oficina"
  | "horizonte";

export interface Channel {
  name: string;
  color: string;
  subs: string;
}

export interface Video {
  id: string;
  title: string;
  channel: ChannelKey;
  views: string;
  viewsShort: string;
  age: string;
  duration: string;
  seconds: number;
  hue: number;
  poster: string;
  desc: string;
  tags: string;
  bg: string;
}

export interface Comment {
  id: string;
  author: string;
  color: string;
  when: string;
  likes: number;
  text: string;
}

const grad = (h: number) =>
  `linear-gradient(135deg, hsl(${h} 45% 32%), hsl(${(h + 40) % 360} 55% 16%))`;

export const channels: Record<ChannelKey, Channel> = {
  nebula:    { name: "Nebula Studio",  color: "#FF0000", subs: "1,24 mi" },
  fronteira: { name: "Fronteira Dev",  color: "#065FD4", subs: "486 mil" },
  campo:     { name: "Campo Aberto",   color: "#1F9E58", subs: "92,3 mil" },
  ritmo:     { name: "Ritmo & Cor",    color: "#B5179E", subs: "2,8 mi" },
  oficina:   { name: "Oficina Visual", color: "#E8710A", subs: "640 mil" },
  horizonte: { name: "Horizonte Lab",  color: "#6741D9", subs: "318 mil" },
};

const rawVideos: Omit<Video, "bg">[] = [
  {
    id: "v1",
    title: "Construindo uma watch page fiel ao design system — do token ao pixel",
    channel: "nebula",
    views: "248.591",
    viewsShort: "248 mil",
    age: "há 3 dias",
    duration: "14:32",
    seconds: 872,
    hue: 222,
    poster: "GRAVAÇÃO · 16:9",
    desc: `248.591 visualizações · 3 de jun. de 2026

Neste vídeo a gente reconstrói uma tela de assistir vídeo inteira partindo só dos design tokens: cores semânticas, escala tipográfica Roboto e o grid de espaçamento base 4/8.

Capítulos
00:00  Introdução
01:42  Mapeando os tokens
05:10  Montando o player
09:25  Metadados e ações
12:04  Comentários e sidebar

#designsystem #frontend #ui`,
    tags: "#designsystem #frontend #ui",
  },
  {
    id: "v2",
    title: "Tipografia que escala: a régua Roboto explicada em 10 minutos",
    channel: "fronteira",
    views: "97.420",
    viewsShort: "97 mil",
    age: "há 1 semana",
    duration: "10:08",
    seconds: 608,
    hue: 14,
    poster: "AULA · TIPOGRAFIA",
    desc: "Display, title, body e label — quando usar cada papel semântico da escala tipográfica.",
    tags: "#tipografia #roboto",
  },
  {
    id: "v3",
    title: "Tema claro x escuro com custom properties (sem dor de cabeça)",
    channel: "horizonte",
    views: "412.003",
    viewsShort: "412 mil",
    age: "há 2 semanas",
    duration: "18:47",
    seconds: 1127,
    hue: 268,
    poster: "TUTORIAL · TEMAS",
    desc: "Remapeando uma paleta inteira entre temas só trocando os valores das variáveis.",
    tags: "#css #darkmode",
  },
  {
    id: "v4",
    title: "Componentes que herdam o tema automaticamente",
    channel: "oficina",
    views: "63.118",
    viewsShort: "63 mil",
    age: "há 4 dias",
    duration: "08:55",
    seconds: 535,
    hue: 32,
    poster: "DEMO · COMPONENTES",
    desc: "Botões, chips e cards construídos 100% sobre tokens.",
    tags: "#componentes",
  },
  {
    id: "v5",
    title: "Grid base 4/8: o segredo do espaçamento consistente",
    channel: "campo",
    views: "1.204.776",
    viewsShort: "1,2 mi",
    age: "há 1 mês",
    duration: "22:13",
    seconds: 1333,
    hue: 142,
    poster: "PROFUNDO · LAYOUT",
    desc: "Por que todo bom layout começa por uma régua de espaçamento.",
    tags: "#layout #grid",
  },
  {
    id: "v6",
    title: "Animando microinterações sem pesar a página",
    channel: "ritmo",
    views: "534.090",
    viewsShort: "534 mil",
    age: "há 5 dias",
    duration: "12:40",
    seconds: 760,
    hue: 312,
    poster: "MOTION · UI",
    desc: "Transições curtas, intencionais e que respeitam prefers-reduced-motion.",
    tags: "#motion #ux",
  },
  {
    id: "v7",
    title: "Acessibilidade em players de vídeo: foco, contraste e teclado",
    channel: "fronteira",
    views: "88.512",
    viewsShort: "88 mil",
    age: "há 6 dias",
    duration: "16:21",
    seconds: 981,
    hue: 200,
    poster: "A11Y · PLAYER",
    desc: "Controles que funcionam no teclado e leitores de tela.",
    tags: "#a11y",
  },
  {
    id: "v8",
    title: "Do Figma ao código: handoff sem ruído",
    channel: "oficina",
    views: "276.349",
    viewsShort: "276 mil",
    age: "há 3 semanas",
    duration: "19:58",
    seconds: 1198,
    hue: 48,
    poster: "PROCESSO · HANDOFF",
    desc: "Como manter tokens sincronizados entre design e dev.",
    tags: "#figma #handoff",
  },
  {
    id: "v9",
    title: "Cards de vídeo: anatomia de um componente recorrente",
    channel: "campo",
    views: "45.667",
    viewsShort: "45 mil",
    age: "há 2 dias",
    duration: "07:34",
    seconds: 454,
    hue: 162,
    poster: "ANATOMIA · CARD",
    desc: "Thumbnail, avatar, título e meta — o quarteto perfeito.",
    tags: "#cards",
  },
  {
    id: "v10",
    title: "Responsivo de verdade: uma watch page do mobile ao ultrawide",
    channel: "horizonte",
    views: "703.221",
    viewsShort: "703 mil",
    age: "há 1 mês",
    duration: "24:06",
    seconds: 1446,
    hue: 250,
    poster: "RESPONSIVO · CSS",
    desc: "Breakpoints pensados para conteúdo, não para dispositivos.",
    tags: "#responsivo #css",
  },
];

export const videos: Video[] = rawVideos.map((v) => ({ ...v, bg: grad(v.hue) }));

export const comments: Comment[] = [
  {
    id: "c1",
    author: "@marina.codes",
    color: "#B5179E",
    when: "há 2 dias",
    likes: 1240,
    text: "Finalmente um vídeo que mostra o caminho completo do token até o pixel. O capítulo do player me salvou hoje 🙌",
  },
  {
    id: "c2",
    author: "@dev_rafa",
    color: "#065FD4",
    when: "há 1 dia",
    likes: 318,
    text: "A parte de remapear cores entre temas é ouro puro. Já apliquei no meu projeto e ficou consistente demais.",
  },
  {
    id: "c3",
    author: "@studioluz",
    color: "#1F9E58",
    when: "há 3 dias",
    likes: 89,
    text: "Espaçamento base 4/8 mudou minha vida de layout. Não consigo mais voltar pro chute.",
  },
  {
    id: "c4",
    author: "@pixel.preta",
    color: "#E8710A",
    when: "há 12 horas",
    likes: 47,
    text: "Quem mais ficou impressionado com o quão limpo ficou só usando custom properties? 👏",
  },
  {
    id: "c5",
    author: "@joaohenrique",
    color: "#6741D9",
    when: "há 4 horas",
    likes: 12,
    text: "Salvando pra assistir de novo com calma. Conteúdo denso no bom sentido.",
  },
];

export function fmt(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(".", ",") + " mi";
  if (n >= 1000) return (n / 1000).toFixed(0) + " mil";
  return String(n);
}

export function fmtTime(s: number): string {
  s = Math.max(0, Math.floor(s));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${String(sec).padStart(2, "0")}`;
}
