import iconeAroma from "@/assets/icones/aroma.webp";
import iconeBarista from "@/assets/icones/barista.webp";
import iconeCappuccino from "@/assets/icones/cappuccino.webp";
import iconeEspresso from "@/assets/icones/espresso.webp";
import iconeExtracao from "@/assets/icones/extracao.webp";
import iconeLaboratorio from "@/assets/icones/laboratorio.webp";
import iconeXicara from "@/assets/icones/xicara.webp";
import labPhoto from "@/assets/coffee-lab.jpg";
import categoriaRapidos from "@/assets/categorias/cursos-rapidos.jpg";
import categoriaFormacao from "@/assets/categorias/formacao-barista.jpg";
import categoriaImersoes from "@/assets/categorias/imersoes-avancadas.jpg";
import cafeIniciantes from "@/assets/cursos/cafe-para-iniciantes.jpg";
import metodosFiltrados from "@/assets/cursos/metodos-filtrados.jpg";
import experienciaSensorial from "@/assets/cursos/experiencia-sensorial.jpg";
import baristaFundamental from "@/assets/cursos/barista-fundamental.jpg";
import baristaCientifico from "@/assets/cursos/barista-cientifico.jpg";
import cienciaCoado from "@/assets/cursos/ciencia-do-coado.jpg";
import oficinaSensorial from "@/assets/cursos/oficina-sensorial.jpg";
import corporativoPlateia from "@/assets/empresas/corporativo-plateia.jpg";
import corporativoPratica from "@/assets/empresas/corporativo-pratica.jpg";
import corporativoTurma from "@/assets/empresas/corporativo-turma.jpg";
import corporativoCoado from "@/assets/empresas/corporativo-coado.jpg";
import palestraMicrofone from "@/assets/empresas/palestra-microfone.jpg";
import palestraPalco from "@/assets/empresas/palestra-palco.jpg";
import palestraClassificacao from "@/assets/empresas/palestra-classificacao.jpg";
import palestraTenda from "@/assets/empresas/palestra-tenda.jpg";
import palestraMetodos from "@/assets/empresas/palestra-metodos.jpg";
import eventoBatePapo from "@/assets/empresas/evento-bate-papo.jpg";
import eventoDemonstracao from "@/assets/empresas/evento-demonstracao.jpg";
import eventoGrupo from "@/assets/empresas/evento-grupo.jpg";
import eventoKrups from "@/assets/empresas/evento-krups.jpg";

export const WHATSAPP_NUMBER = "5511998772919";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function contactMessage(values: {
  name: string;
  city: string;
  interest: string;
  message: string;
}) {
  return `Olá, Cafeística!\nMeu nome é ${values.name}.\nCidade: ${values.city}\nInteresse: ${values.interest}\n\n${values.message}`;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  tag: string;
  date: string | null;
  price: number | null;
  vacancies: number | null;
  photo: string | null;
  active: boolean;
  icon: string;
}

export const courses: Course[] = [
  {
    id: "lab",
    name: "Presencial no Cafeística Lab",
    description: "Aulas práticas em São Paulo, com equipamento profissional e turmas pequenas.",
    tag: "SÃO PAULO · SP",
    date: null,
    price: null,
    vacancies: null,
    photo: labPhoto,
    active: true,
    icon: iconeExtracao,
  },
  {
    id: "online",
    name: "Aulas on-line",
    description: "Café e barismo de onde você estiver, no seu ritmo.",
    tag: "ON-LINE",
    date: null,
    price: null,
    vacancies: null,
    photo: null,
    active: true,
    icon: iconeCappuccino,
  },
  {
    id: "personal",
    name: "Personal Barista Trainer",
    description:
      "Aulas individuais e à domicílio, focadas no que você quer aprender e aperfeiçoar.",
    tag: "DO SEU JEITO",
    date: null,
    price: null,
    vacancies: null,
    photo: null,
    active: true,
    icon: iconeBarista,
  },
  {
    id: "brasil",
    name: "Aulas pelo Brasil",
    description: "Turmas presenciais em outras cidades. Quer levar para a sua?",
    tag: "ITINERANTE",
    date: null,
    price: null,
    vacancies: null,
    photo: null,
    active: true,
    icon: iconeAroma,
  },
];

export const activeCourses = (items: Course[]) => items.filter((course) => course.active);

/* ---------- Catálogo de cursos (fonte: catálogo do WhatsApp da Cafeística) ---------- */

export type CatalogCategory = "rapidos" | "formacao" | "imersoes";

export const catalogCategories: {
  id: CatalogCategory;
  label: string;
  description: string;
  photo: string;
  icon: string;
}[] = [
  {
    id: "rapidos",
    label: "Cursos rápidos",
    description: "Cafeística Lab Express: o primeiro passo no café de qualidade.",
    photo: categoriaRapidos,
    icon: iconeXicara,
  },
  {
    id: "formacao",
    label: "Formação barista",
    description: "Para quem quer trabalhar com café, do básico ao avançado.",
    photo: categoriaFormacao,
    icon: iconeEspresso,
  },
  {
    id: "imersoes",
    label: "Imersões avançadas",
    description: "Um dia inteiro de prática para aprofundar técnica e sensorial.",
    photo: categoriaImersoes,
    icon: iconeLaboratorio,
  },
];

export interface CatalogCourse {
  id: string;
  category: CatalogCategory;
  name: string;
  level: string;
  summary: string;
  highlights: string[];
  duration: string | null;
  price: number | null;
  oldPrice: number | null;
  priceNote: string | null;
  date: string | null;
  vacancies: number | null;
  photo: string | null;
  active: boolean;
}

export const catalog: CatalogCourse[] = [
  {
    id: "cafe-para-iniciantes",
    category: "rapidos",
    name: "Café para Iniciantes",
    level: "Curso rápido",
    summary:
      "Quer aprender a escolher e preparar cafés incríveis de forma descomplicada? Vem descobrir os segredos do café, da semente à xícara.",
    highlights: [
      "A cultura do café no Brasil e seu caminho até a sua mesa",
      "Diferenças entre espécies e categorias de café",
      "Degustação guiada de diferentes cafés e métodos de preparo",
    ],
    duration: null,
    price: 300,
    oldPrice: 350,
    priceNote: null,
    date: null,
    vacancies: null,
    photo: cafeIniciantes,
    active: true,
  },
  {
    id: "metodos-filtrados",
    category: "rapidos",
    name: "Oficina de Métodos Filtrados",
    level: "Curso rápido",
    summary:
      "Para quem quer explorar diferentes formas de extração e entender como cada método influencia no sabor da bebida.",
    highlights: [
      "Diferenças entre imersão e percolação na prática",
      "Variáveis do preparo e ajustes para cada método",
      "V60, Prensa Francesa, Clever, Koar, Aeropress e outros",
    ],
    duration: null,
    price: 300,
    oldPrice: 350,
    priceNote: null,
    date: null,
    vacancies: null,
    photo: metodosFiltrados,
    active: true,
  },
  {
    id: "experiencia-sensorial",
    category: "rapidos",
    name: "Experiência Sensorial",
    level: "Curso rápido · Introdução aos sabores e aromas do café",
    summary:
      "Para quem quer ir além do básico e desenvolver um paladar mais apurado, entusiastas ou profissionais.",
    highlights: [
      "Introdução à análise sensorial e percepção",
      "Exercícios referenciais de gosto, aroma e sabor",
      "Relação entre perfis de sabor, torra, origem e processamento",
    ],
    duration: null,
    price: 350,
    oldPrice: 400,
    priceNote: null,
    date: null,
    vacancies: null,
    photo: experienciaSensorial,
    active: true,
  },
  {
    id: "espresso-cappuccino",
    category: "rapidos",
    name: "Oficina de Espresso e Cappuccino",
    level: "Curso rápido",
    summary: "Prática de espresso e vaporização de leite para preparar um cappuccino de cafeteria.",
    highlights: [],
    duration: null,
    price: 350,
    oldPrice: 400,
    priceNote: null,
    date: null,
    vacancies: null,
    photo: baristaFundamental, // provisória: ainda não há foto própria
    active: true,
  },
  {
    id: "barista-fundamental",
    category: "formacao",
    name: "Barista Fundamental",
    level: "Curso de formação · Nível básico",
    summary:
      "História e cultura do café, técnicas profissionais de preparo e bebidas clássicas de cafeteria, com turmas de até 4 alunos.",
    highlights: [
      "Espresso, métodos filtrados e cappuccino",
      "Formação de sabores e atributos sensoriais",
      "Limpeza, manutenção e fluxo de trabalho",
    ],
    duration: "16 horas · 2 dias",
    price: 990,
    oldPrice: 1250,
    priceNote: "R$ 990 à vista no Pix ou R$ 1.250 em 3x no cartão",
    date: null,
    vacancies: 4,
    photo: baristaFundamental,
    active: true,
  },
  {
    id: "barista-cientifico",
    category: "formacao",
    name: "Formação Barista Científico",
    level: "Nível intermediário / avançado",
    summary:
      "Curso intensivo que combina ciência, técnica e sensorialidade no preparo de cafés, com criação de receitas.",
    highlights: [
      "Análise sensorial, lógica e cinética da extração",
      "Espresso, vaporização de leite e filtrados",
      "Requer formação barista básica",
    ],
    duration: "24 horas · 3 dias",
    price: 2400,
    oldPrice: 2550,
    priceNote: null,
    date: null,
    vacancies: null,
    photo: baristaCientifico,
    active: true,
  },
  {
    id: "ciencia-do-coado",
    category: "imersoes",
    name: "Ciência do Coado",
    level: "Imersão · Nível intermediário / avançado",
    summary:
      "Domine as variáveis e a lógica do preparo para buscar o melhor sabor em qualquer método.",
    highlights: [
      "Cinética, taxa de extração e TDS",
      "Influência do terroir, pós-colheita e torra",
      "Calibração sensorial e criação de receitas",
    ],
    duration: "8 horas · 9h às 17h",
    price: 850,
    oldPrice: 950,
    priceNote: null,
    date: null,
    vacancies: null,
    photo: cienciaCoado,
    active: true,
  },
  {
    id: "oficina-sensorial",
    category: "imersoes",
    name: "Oficina Sensorial para Cafés",
    level: "Imersão · Módulo imersivo",
    summary:
      "Desenvolva a habilidade de perceber, reconhecer e nomear os atributos e as notas sensoriais dos cafés.",
    highlights: [
      "Atributos e formação de sabores",
      "Crossmodalidade e exercícios guiados com kit de aromas",
      "Gostos básicos, acidez e descritores sensoriais",
    ],
    duration: "8 horas · 9h30 às 17h30",
    price: 850,
    oldPrice: 950,
    priceNote: null,
    date: null,
    vacancies: null,
    photo: oficinaSensorial,
    active: true,
  },
  {
    id: "masterclass-espresso",
    category: "imersoes",
    name: "Masterclass Espresso e Bebidas Clássicas",
    level: "Imersão",
    summary: "Para quem quer elevar o nível do seu espresso e das bebidas clássicas de cafeteria.",
    highlights: [],
    duration: null,
    price: 850,
    oldPrice: 950,
    priceNote: null,
    date: null,
    vacancies: null,
    photo: baristaFundamental, // provisória: ainda não há foto própria
    active: true,
  },
];

export const activeCatalog = (items: CatalogCourse[]) => items.filter((item) => item.active);

export const parseCatalogCategory = (value: unknown): CatalogCategory | undefined =>
  catalogCategories.find((category) => category.id === value)?.id;

export const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
  });

/* ---------- Para empresas ---------- */

export interface CompanyService {
  id: string;
  name: string;
  description: string;
  message: string;
  photos: { src: string; alt: string }[];
}

export const companyServices: CompanyService[] = [
  {
    id: "corporativo",
    name: "Experiências corporativas com café",
    description: "Degustações e workshops para equipes, clientes e datas especiais.",
    message: "Olá, Cafeística! Quero uma experiência corporativa com café.",
    photos: [
      {
        src: corporativoPlateia,
        alt: "Andrea ao microfone conduz uma experiência com café para um grupo sentado em U",
      },
      { src: corporativoPratica, alt: "Participantes preparam café coado em uma oficina" },
      { src: corporativoTurma, alt: "Turma acompanha a apresentação da Andrea" },
      { src: corporativoCoado, alt: "Café coado em primeiro plano e grupo preparando café à mesa" },
    ],
  },
  {
    id: "palestras",
    name: "Palestras",
    description: "Sobre café, suas histórias e possibilidades. Conteúdo que inspira e aproxima.",
    message: "Olá, Cafeística! Quero saber mais sobre palestras.",
    photos: [
      { src: palestraMicrofone, alt: "Andrea fala ao microfone durante uma palestra" },
      { src: palestraPalco, alt: "Andrea no palco em palestra sobre a matéria-prima do café" },
      { src: palestraTenda, alt: "Público assiste à palestra da Andrea em uma tenda ao ar livre" },
      {
        src: palestraMetodos,
        alt: "Andrea apresenta métodos de preparo diante de uma mesa de café",
      },
      { src: palestraClassificacao, alt: "Andrea explica a classificação de grãos de café" },
    ],
  },
  {
    id: "eventos",
    name: "Apresentação em eventos",
    description: "O café no centro da conversa. Uma presença que conecta pessoas e marcas.",
    message: "Olá, Cafeística! Quero levar a Cafeística para um evento.",
    photos: [
      { src: eventoBatePapo, alt: "Andrea sorri em um bate-papo com outros convidados" },
      {
        src: eventoDemonstracao,
        alt: "Mesa de preparo de café e Andrea diante do público do evento",
      },
      { src: eventoKrups, alt: "Andrea apresenta cafés em um estande da Krups para convidadas" },
      { src: eventoGrupo, alt: "Andrea e participantes comemoram ao final do evento" },
    ],
  },
];
