import { createFileRoute, useRouter } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Droplet,
  Instagram,
  Menu,
  X,
  Coffee,
  MapPin,
  Award,
  Tag,
  Trophy,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand, WhatsAppIcon } from "@/components/cafeistica-brand";
import {
  activeCatalog,
  activeCourses,
  catalog,
  catalogCategories,
  contactMessage,
  courses,
  formatBRL,
  parseCatalogCategory,
  whatsappUrl,
  type CatalogCategory,
} from "@/lib/cafeistica";
import iconeCoador from "@/assets/icones/coador.webp";
import iconeRoda from "@/assets/icones/roda-sensorial.webp";
import iconeXicara from "@/assets/icones/xicara.webp";
import workshopPhoto from "@/assets/coffee-workshop.jpg";
import educatorPhoto from "@/assets/coffee-educator.jpg";
import labPhoto from "@/assets/coffee-lab.jpg";

export const Route = createFileRoute("/")({
  // ?cursos=formacao abre a janela da categoria: permite link direto e o "voltar" do celular.
  validateSearch: (search: Record<string, unknown>): { cursos?: CatalogCategory } => {
    const cursos = parseCatalogCategory(search["cursos"]);
    return cursos ? { cursos } : {};
  },
  head: () => ({
    meta: [
      { title: "Cafeística | Cursos de café, rotulagem e experiências" },
      {
        name: "description",
        content:
          "Aprenda café com quem vive o café. Cursos para baristas e coffee lovers, consultoria em rotulagem e experiências corporativas em São Paulo e pelo Brasil.",
      },
      { property: "og:title", content: "Cafeística | Aprenda café com quem vive o café" },
      {
        property: "og:description",
        content:
          "Educação em café com técnica e propósito: aulas presenciais e on-line, consultoria técnica em rotulagem e experiências para empresas e eventos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Av. do Cursino, 131, São Paulo - SP, 04133-000");

const navigation = [
  { label: "Cursos", id: "cursos" },
  { label: "Rotulagem", id: "rotulagem" },
  { label: "Empresas", id: "empresas" },
  { label: "Lab", id: "lab" },
  { label: "Contato", id: "contato" },
];

function Kicker({ children, orange = false }: { children: ReactNode; orange?: boolean }) {
  return (
    <p className={`kicker${orange ? " kicker-orange" : ""}`}>
      <Droplet aria-hidden="true" />
      {children}
    </p>
  );
}

function WhatsAppLink({
  children,
  message,
  variant = "brand",
  className = "",
}: {
  children: ReactNode;
  message: string;
  variant?: "brand" | "orange" | "lightOutline";
  className?: string;
}) {
  return (
    <Button variant={variant} asChild className={className}>
      <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    </Button>
  );
}

function CourseCatalog() {
  const { cursos: category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const router = useRouter();
  const openedHere = useRef(false);

  function openCategory(id: CatalogCategory) {
    openedHere.current = true;
    void navigate({ search: { cursos: id }, resetScroll: false });
  }

  function closeCategory() {
    if (openedHere.current) {
      openedHere.current = false;
      router.history.back();
      return;
    }
    void navigate({ search: {}, replace: true, resetScroll: false });
  }

  return (
    <div className="catalog reveal" id="catalogo">
      <span className="catalog-script">escolha o seu curso</span>
      <h3 className="catalog-title">Catálogo de cursos</h3>
      <div className="category-grid">
        {catalogCategories.map((item) => {
          const items = activeCatalog(catalog).filter((course) => course.category === item.id);
          return (
            <button
              key={item.id}
              type="button"
              className={`category-card category-${item.id}`}
              aria-haspopup="dialog"
              onClick={() => openCategory(item.id)}
            >
              <span className="category-copy">
                <strong>{item.label}</strong>
                <span className="category-description">{item.description}</span>
                <span className="category-cta">
                  Ver {items.length} {items.length === 1 ? "curso" : "cursos"}
                  <ArrowRight aria-hidden="true" />
                </span>
              </span>
              <img src={item.photo} alt="" width={520} height={520} loading="lazy" />
            </button>
          );
        })}
      </div>
      <Dialog.Root open={category !== undefined} onOpenChange={(open) => !open && closeCategory()}>
        {category && <CategoryDialog category={category} />}
      </Dialog.Root>
    </div>
  );
}

function CategoryDialog({ category }: { category: CatalogCategory }) {
  const items = activeCatalog(catalog).filter((item) => item.category === category);
  const current = catalogCategories.find((item) => item.id === category);

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="catalog-overlay" />
      <Dialog.Content className="catalog-dialog">
        <div className="catalog-dialog-head">
          <img src={current?.icon} alt="" width={360} height={360} />
          <div>
            <Dialog.Title>{current?.label}</Dialog.Title>
            <Dialog.Description>{current?.description}</Dialog.Description>
          </div>
          <Dialog.Close className="catalog-close" aria-label="Fechar">
            <X aria-hidden="true" />
          </Dialog.Close>
        </div>
        <div className="catalog-dialog-body">
          <div className={`catalog-grid count-${items.length}`}>
            {items.map((item) => (
              <article key={item.id} className="catalog-card">
                <div className="catalog-photo">
                  {item.photo ? (
                    <img src={item.photo} alt="" width={520} height={520} loading="lazy" />
                  ) : (
                    <div className="catalog-photo-fallback">
                      <Coffee aria-hidden="true" />
                      <span>Cafeística Lab</span>
                    </div>
                  )}
                </div>
                <div className="catalog-body">
                  <span className="catalog-level">{item.level}</span>
                  <h4>{item.name}</h4>
                  <p>{item.summary}</p>
                  {item.highlights.length > 0 && (
                    <ul>
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>
                          <Check aria-hidden="true" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                  {(item.duration || item.date || item.vacancies !== null) && (
                    <div className="catalog-meta">
                      {item.duration && <span>{item.duration}</span>}
                      {item.date && <span>{item.date}</span>}
                      {item.vacancies !== null && <span>Até {item.vacancies} alunos</span>}
                    </div>
                  )}
                  <div className="catalog-foot">
                    {item.price !== null && (
                      <div className="catalog-price">
                        {item.oldPrice !== null && <s>{formatBRL(item.oldPrice)}</s>}
                        <strong>{formatBRL(item.price)}</strong>
                        {item.priceNote && <small>{item.priceNote}</small>}
                      </div>
                    )}
                    <a
                      className="catalog-cta"
                      href={whatsappUrl(
                        `Olá, Cafeística! Tenho interesse no curso ${item.name}. Quais são as próximas turmas?`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Quero me inscrever <ArrowRight aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

function CoffeePackage() {
  return (
    <div
      className="package-scene"
      aria-label="Pacote de café especial com rótulo e informações sensoriais"
    >
      <div className="coffee-package">
        <div className="package-seal" />
        <div className="package-label">
          <span className="package-kicker">CAFÉ ESPECIAL</span>
          <strong>Sua marca</strong>
          <div className="label-lines">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="flavors">
            <span>chocolate</span>
            <span>caramelo</span>
            <span>frutas amarelas</span>
          </div>
        </div>
      </div>
      {[
        ["Informações obrigatórias", null],
        ["Adequação às normas", "Anvisa, MAPA e Inmetro"],
        ["Comunicação estratégica", "para cafés especiais"],
      ].map(([title, detail], index) => (
        <div className={`package-badge package-badge-${index + 1}`} key={title}>
          <span>
            <Check />
          </span>
          <div>
            {title}
            {detail && <small>{detail}</small>}
          </div>
        </div>
      ))}
    </div>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => {
      window.removeEventListener("scroll", updateScroll);
      observer.disconnect();
    };
  }, []);

  function sendContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = contactMessage({
      name: String(data.get("name") ?? "").trim(),
      city: String(data.get("city") ?? "").trim(),
      interest: String(data.get("interest") ?? ""),
      message: String(data.get("message") ?? "").trim(),
    });
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <header className={`site-header${scrolled || menuOpen ? " is-scrolled" : ""}`}>
        <div className="container header-inner">
          <a
            href="#inicio"
            className="brand-link"
            aria-label="Cafeística — início"
            onClick={() => setMenuOpen(false)}
          >
            <Brand />
          </a>
          <nav className="desktop-nav" aria-label="Menu principal">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <WhatsAppLink
            className="header-contact"
            message="Olá, Cafeística! Quero saber mais sobre vocês."
          >
            Fale conosco <ArrowRight />
          </WhatsAppLink>
          <Button
            variant="menu"
            size="icon"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Menu no celular">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                {item.label}
                <ChevronRight />
              </a>
            ))}
            <WhatsAppLink message="Olá, Cafeística! Quero saber mais sobre vocês.">
              Fale conosco <ArrowRight />
            </WhatsAppLink>
          </nav>
        )}
      </header>
      <main>
        <section id="inicio" className="hero">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="handwritten hero-eyebrow">experiências educativas</p>
              <h1>
                Aprenda café com quem <span className="gradient-text">vive o café.</span>
              </h1>
              <p className="hero-description">Educação, consultoria e experiências com café.</p>
              <ul className="hero-services">
                <li>Formação completa para baristas</li>
                <li>Cursos livres para apreciadores</li>
                <li>Consultoria técnica em rotulagem para marcas de café</li>
              </ul>
              <p className="hero-reach">Atuação presencial, on-line e pelo Brasil.</p>
              <div className="hero-actions">
                <Button variant="brand" asChild>
                  <a href="#cursos">
                    Ver cursos <ArrowRight />
                  </a>
                </Button>
                <WhatsAppLink
                  variant="lightOutline"
                  message="Olá, Cafeística! Gostaria de saber mais sobre cursos e serviços."
                >
                  Falar no WhatsApp <WhatsAppIcon />
                </WhatsAppLink>
              </div>
              <div className="credibility">
                <span>
                  <Award /> Certificada <strong>BSCA Academy</strong>
                </span>
                <span>
                  <Trophy /> Juíza de <strong>campeonatos de barismo</strong>
                </span>
                <span>
                  <Users />
                  <strong>13 mil</strong> coffee lovers
                </span>
              </div>
            </div>
            <div className="hero-art">
              <Brand markOnly />
              <a className="hero-label hero-label-top" href="#lab">
                <span className="icon-tile icon-brand">
                  <img src={iconeXicara} alt="" width={360} height={360} />
                </span>
                <span>
                  <strong>Lab Escola de Café</strong>
                  <small>aulas presenciais em SP</small>
                </span>
              </a>
              <a className="hero-label hero-label-bottom" href="#rotulagem">
                <span className="icon-tile icon-orange">
                  <Tag aria-hidden="true" />
                </span>
                <span>
                  <strong>Rotulagem</strong>
                  <small>adequação às normas e comunicação estratégica</small>
                </span>
              </a>
            </div>
          </div>
        </section>

        <section id="cursos" className="courses-section section-space">
          <div className="container">
            <div className="section-heading reveal">
              <Kicker>Cursos</Kicker>
              <h2>
                Do café de casa à<br className="desktop-break" />{" "}
                <span className="gradient-text">bancada profissional.</span>
              </h2>
              <p>Domine as técnicas de extração e aprenda a ciência do café na prática.</p>
            </div>
            <div className="course-grid">
              {activeCourses(courses).map((course) => (
                <a
                  key={course.id}
                  className="course-card reveal"
                  href={whatsappUrl(`Olá, Cafeística! Quero saber mais sobre ${course.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="course-icon"
                    src={course.icon}
                    alt=""
                    width={360}
                    height={360}
                    loading="lazy"
                  />
                  <h3>{course.name}</h3>
                  <p>{course.description}</p>
                  {(course.date || course.price !== null || course.vacancies !== null) && (
                    <div className="course-details">
                      {course.date && <span>{course.date}</span>}
                      {course.price !== null && (
                        <span>
                          {course.price.toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                          })}
                        </span>
                      )}
                      {course.vacancies !== null && <span>{course.vacancies} vagas</span>}
                    </div>
                  )}
                  <span className="course-tag">
                    {course.tag}
                    <ArrowRight aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
            <CourseCatalog />
            <div className="agenda reveal">
              <div>
                <h3>Agenda de cursos</h3>
                <p>Confira as próximas turmas e garanta sua vaga.</p>
              </div>
              <WhatsAppLink
                variant="orange"
                message="Olá, Cafeística! Quero conferir as próximas turmas e garantir minha vaga."
              >
                Ver próximas turmas <ArrowRight />
              </WhatsAppLink>
            </div>
          </div>
        </section>

        <section id="rotulagem" className="label-section section-space">
          <div className="container two-column">
            <div className="reveal">
              <CoffeePackage />
            </div>
            <div className="label-copy reveal">
              <Kicker>Consultoria em rotulagem</Kicker>
              <h2>
                O rótulo é o primeiro <span className="gradient-text">gole do seu café.</span>
              </h2>
              <p className="section-description">
                Ajudamos torrefações e marcas a criar rótulos corretos, claros e que valorizam o
                café e a embalagem.
              </p>
              <ol className="label-benefits">
                {[
                  [
                    "Informações certas",
                    "O que o seu rótulo deve informar e a posição correta de cada informação, segundo as normas.",
                  ],
                  [
                    "A história do café",
                    "Seu café conta uma história. Use a embalagem de forma estratégica.",
                  ],
                  ["Linguagem que vende", "Notas sensoriais e descrições que o cliente entende."],
                ].map(([title, text], index) => (
                  <li key={title}>
                    <span className="benefit-number">{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <WhatsAppLink message="Olá, Cafeística! Quero revisar o rótulo do meu café.">
                Quero revisar meu rótulo <ArrowRight />
              </WhatsAppLink>
            </div>
          </div>
        </section>

        <section id="empresas" className="companies-section section-space">
          <div className="container">
            <div className="section-heading reveal">
              <Kicker orange>Para empresas</Kicker>
              <h2>
                Café como <span className="handwritten text-orange">experiência</span>
                <br className="desktop-break" /> para o seu time e seus clientes.
              </h2>
              <p>
                Conteúdo, descompressão e entretenimento: o café como fio condutor em degustações,
                oficinas, team building e experiências sensoriais que conectam. Levamos para
                empresas e eventos sociais.
              </p>
            </div>
            <div className="company-grid">
              <a
                className="company-card company-photo reveal"
                href={whatsappUrl("Olá, Cafeística! Quero uma experiência corporativa com café.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={workshopPhoto}
                  alt="Andrea em uma conversa sobre café"
                  width={1200}
                  height={800}
                  loading="lazy"
                />
                <div>
                  <span className="handwritten company-number">01</span>
                  <h3>Experiências corporativas com café</h3>
                  <p>Degustações e workshops para equipes, clientes e datas especiais.</p>
                  <ArrowRight className="company-arrow" />
                </div>
              </a>
              <a
                className="company-card reveal"
                href={whatsappUrl("Olá, Cafeística! Quero saber mais sobre palestras.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="handwritten company-number">02</span>
                <h3>Palestras</h3>
                <p>Sobre café, suas histórias e possibilidades. Conteúdo que inspira e aproxima.</p>
                <ArrowRight className="company-arrow" />
              </a>
              <a
                className="company-card reveal"
                href={whatsappUrl("Olá, Cafeística! Quero levar a Cafeística para um evento.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="handwritten company-number">03</span>
                <h3>Apresentação em eventos</h3>
                <p>O café no centro da conversa. Uma presença que conecta pessoas e marcas.</p>
                <ArrowRight className="company-arrow" />
              </a>
            </div>
          </div>
        </section>

        <section id="lab" className="about-section section-space">
          <div className="container two-column">
            <div className="about-photos reveal">
              <img
                className="educator-photo"
                src={educatorPhoto}
                alt="Andrea, fundadora da Cafeística"
                width={800}
                height={1008}
                loading="lazy"
              />
              <img
                className="lab-photo"
                src={labPhoto}
                alt="Andrea no Cafeística Lab"
                width={1008}
                height={752}
                loading="lazy"
              />
              <span className="about-photo-tag">
                <Coffee /> técnica + propósito
              </span>
            </div>
            <div className="about-copy reveal">
              <p className="handwritten about-eyebrow">o que é a cafeística?</p>
              <h2>
                Educação em café com <span className="gradient-text">técnica e propósito.</span>
              </h2>
              <p className="section-description">
                Acreditamos que o café é um caminho para aprender, compartilhar e se conectar. Da
                primeira xícara à bancada profissional, cada experiência é feita com conhecimento,
                cuidado e paixão.
              </p>
              <p className="section-description">
                No Cafeística Lab, em São Paulo, on-line ou pelo Brasil, nós transformamos
                curiosidade em prática — e café em encontro.
              </p>
              <div className="about-stats">
                <div>
                  <strong className="gradient-text">13 mil</strong>
                  <span>seguidores no Instagram</span>
                </div>
                <div>
                  <strong className="gradient-text">BSCA</strong>
                  <span>Academy certificada</span>
                </div>
                <div>
                  <strong className="gradient-text">Juíza</strong>
                  <span>campeonatos de barismo</span>
                </div>
              </div>
              <a
                className="instagram-text"
                href="https://www.instagram.com/cafeistica/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram /> Acompanhe a @cafeistica <ArrowRight />
              </a>
            </div>
          </div>
        </section>

        <section id="andrea" className="bio-section section-space">
          <div className="container bio-layout">
            <div className="bio-heading reveal">
              <Kicker>Quem ensina</Kicker>
              <h2>
                Andrea <span className="gradient-text">Menocci</span>
              </h2>
              <p className="bio-role">Fundadora da Cafeística</p>
              <ul className="bio-highlights">
                <li>Instrutora certificada BSCA Academy e SCA</li>
                <li>Juíza certificada pela SCA</li>
                <li>Rotulagem de mais de 100 marcas</li>
              </ul>
              <img
                className="bio-icon"
                src={iconeRoda}
                alt="Ilustração da roda sensorial do café: acidez, doçura, corpo e amargor"
                width={640}
                height={640}
                loading="lazy"
              />
            </div>
            <div className="bio-copy reveal">
              <p>
                Andrea Menocci é nutricionista, barista e pós-graduada em Gastronomia e Docência do
                Ensino Superior. Barista e criadora de conteúdo desde 2017, é instrutora de Barismo
                certificada pela BSCA Academy e pela SCA (Specialty Coffee Association), além de
                docente em cursos do Sindicafé-SP e do Cult SP Pró.
              </p>
              <p>
                Com atuação no cenário competitivo do café, é juíza certificada pela SCA e integra
                equipes de julgamento dos Campeonatos Brasileiros de Barismo, nas modalidades
                Barista, Brewers, Latte Art e Coffee in Good Spirits. Também atua como juíza em
                competições como Copa Barista, Campeonato Brasileiro de Aeropress, entre outros
                eventos do setor.
              </p>
              <p>
                Especialista em rotulagem de cafés, atua como consultora técnica e já contribuiu
                para a adequação de embalagens de mais de 100 marcas, auxiliando empresas a
                comunicar seus produtos com clareza, responsabilidade e conformidade regulatória.
              </p>
              <p>
                À frente da Cafeística, atua na interseção entre educação, conhecimento técnico e
                experiências com café. Forma baristas, compartilha conhecimento e desenvolve
                projetos educativos e criativos que ampliam a compreensão sobre o universo do café.
              </p>
              <p>
                É reconhecida pela excelência didática e pela capacidade de traduzir conhecimentos
                técnicos e científicos em uma comunicação clara, acessível e envolvente.
              </p>
            </div>
          </div>
        </section>

        <section id="comunidade" className="community-section">
          <div className="container community-inner reveal">
            <span className="community-icon">
              <img src={iconeCoador} alt="" width={360} height={360} loading="lazy" />
            </span>
            <div>
              <p className="handwritten">comunidade</p>
              <h2>Cafeística em Gotas</h2>
              <p>
                Uma dose de café, conhecimento e boas conversas.
                <br /> Vem fazer parte da nossa comunidade.
              </p>
            </div>
            <WhatsAppLink
              variant="lightOutline"
              message="Olá, Cafeística! Quero participar da comunidade Cafeística em Gotas."
            >
              Quero participar <ArrowRight />
            </WhatsAppLink>
          </div>
        </section>

        <section id="contato" className="contact-section section-space">
          <div className="container two-column">
            <div className="contact-copy reveal">
              <Kicker>Contato</Kicker>
              <h2>
                Vamos conversar <span className="gradient-text">sobre café?</span>
              </h2>
              <p className="section-description">
                Conte o que você tem em mente. Nós encontramos a melhor experiência para você.
              </p>
              <div className="contact-links">
                <a
                  href="https://www.instagram.com/cafeistica/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-icon">
                    <Instagram />
                  </span>
                  <span>
                    <small>Instagram</small>
                    <strong>@cafeistica</strong>
                  </span>
                  <ArrowRight />
                </a>
                <a
                  href={whatsappUrl("Olá, Cafeística! Vamos conversar sobre café?")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-icon">
                    <WhatsAppIcon />
                  </span>
                  <span>
                    <small>WhatsApp</small>
                    <strong>+55 11 99877-2919</strong>
                  </span>
                  <ArrowRight />
                </a>
              </div>
              <a className="location" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                <MapPin />
                <span>
                  <strong>Cafeística Lab</strong>
                  Av. do Cursino, 131, sala 4 · Metrô Alto do Ipiranga
                  <br />
                  São Paulo · SP · CEP 04133-000
                </span>
              </a>
            </div>
            <form className="contact-form reveal" onSubmit={sendContact}>
              <div className="form-row">
                <label htmlFor="name">
                  Seu nome
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="Como podemos te chamar?"
                    required
                    maxLength={100}
                  />
                </label>
                <label htmlFor="city">
                  Sua cidade
                  <input
                    id="city"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="Cidade / UF"
                    required
                    maxLength={100}
                  />
                </label>
              </div>
              <label htmlFor="interest">
                Tenho interesse em
                <select id="interest" name="interest" required defaultValue="">
                  <option value="" disabled>
                    Selecione uma opção
                  </option>
                  <option>Cursos</option>
                  <option>Rotulagem</option>
                  <option>Eventos</option>
                  <option>Outro</option>
                </select>
              </label>
              <label htmlFor="message">
                Sua mensagem
                <textarea
                  id="message"
                  name="message"
                  placeholder="Conta um pouco sobre o que você procura…"
                  rows={5}
                  required
                  maxLength={2000}
                />
              </label>
              <Button variant="brand" type="submit">
                Enviar pelo WhatsApp <WhatsAppIcon />
              </Button>
            </form>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <a href="#inicio" aria-label="Cafeística — início">
                <Brand />
              </a>
              <p>
                Educação em café com técnica e propósito.
                <br />
                Uma boa xícara começa com uma boa história.
              </p>
            </div>
            <div className="footer-column">
              <h3>Explore</h3>
              {navigation.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </div>
            <div className="footer-column">
              <h3>Vamos conversar</h3>
              <a
                href="https://www.instagram.com/cafeistica/"
                target="_blank"
                rel="noopener noreferrer"
              >
                @cafeistica
              </a>
              <a href={whatsappUrl("Olá, Cafeística!")} target="_blank" rel="noopener noreferrer">
                +55 11 99877-2919
              </a>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                Av. do Cursino, 131, sala 4 · São Paulo · SP
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Cafeística. Todos os direitos reservados.</span>
            <span>
              Site por <strong>LYDE</strong>
            </span>
          </div>
        </div>
      </footer>
      <Button variant="whatsapp" size="icon" asChild>
        <a
          href={whatsappUrl("Olá, Cafeística! Vamos conversar sobre café?")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Cafeística no WhatsApp"
          title="Falar no WhatsApp"
        >
          <WhatsAppIcon />
        </a>
      </Button>
    </>
  );
}
