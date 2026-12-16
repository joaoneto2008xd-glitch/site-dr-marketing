import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Compass,
  HardHat,
  Menu,
  Ruler,
  X,
} from "lucide-react";
import { MEDIA } from "@/data/agencyData";

const SERVICES = [
  {
    icon: Building2,
    code: "01",
    title: "Edificações Corporativas",
    description:
      "Execução e gestão de obras comerciais e institucionais com foco em qualidade construtiva e previsibilidade.",
  },
  {
    icon: Ruler,
    code: "02",
    title: "Projetos Estruturais",
    description:
      "Concepção e compatibilização técnica para estruturas em concreto, aço e sistemas mistos.",
  },
  {
    icon: HardHat,
    code: "03",
    title: "Gerenciamento de Obras",
    description:
      "Coordenação de cronogramas, fornecedores, segurança e controle técnico em todas as etapas.",
  },
  {
    icon: Compass,
    code: "04",
    title: "Consultoria de Engenharia",
    description:
      "Estudos de viabilidade, diagnósticos construtivos e apoio técnico para tomada de decisão.",
  },
];

const CONCEPT_PROJECTS = [
  {
    code: "PROJ-01",
    title: "Edifício Norte Corporativo",
    category: "Torre Comercial · Conceitual",
    image: MEDIA.vertice.tower,
    description:
      "Estudo conceitual de edificação corporativa em concreto aparente e pele de vidro de alta eficiência.",
  },
  {
    code: "PROJ-02",
    title: "Complexo Geométrico Sul",
    category: "Arquitetura e Fachada · Conceitual",
    image: MEDIA.vertice.facade,
    description:
      "Proposta de fachada modular com modulação estrutural precisa e identidade institucional marcante.",
  },
  {
    code: "PROJ-03",
    title: "Viaduto Eixo Metropolitano",
    category: "Infraestrutura · Conceitual",
    image: MEDIA.vertice.bridge,
    description:
      "Conceito ilustrativo de obra de arte especial em concreto protendido com linhas limpas e robustez.",
  },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function VerticeEngenhariaDemo() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", scope: "" });
  const [error, setError] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2 || form.company.trim().length < 2 || !form.email.includes("@")) {
      setError("Informe nome, empresa e um e-mail válido para testar a validação.");
      setSubmittedNotice(false);
      return;
    }
    setError("");
    setSubmittedNotice(true);
  };

  const nav = [
    { label: "Início", id: "vt-inicio" },
    { label: "Institucional", id: "vt-institucional" },
    { label: "Serviços", id: "vt-servicos" },
    { label: "Projetos", id: "vt-projetos" },
    { label: "Contato", id: "vt-contato" },
  ];

  return (
    <div className="on-light min-h-screen bg-[#F4F6F9] text-[#1A2430]">
      {/* Cabeçalho */}
      <header className="sticky top-12 z-40 border-b border-white/10 bg-[#141E2B] text-white">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
          <button
            type="button"
            onClick={() => scrollToId("vt-inicio")}
            className="flex cursor-pointer items-center gap-3"
          >
            <span className="flex h-7 w-7 items-center justify-center border border-white/70">
              <span className="h-2.5 w-2.5 bg-white" />
            </span>
            <span className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.22em]">
              Vértice <span className="font-normal text-[#C4CEDB]">Engenharia</span>
            </span>
          </button>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Navegação Vértice Engenharia">
            {nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToId(item.id)}
                className="cursor-pointer text-xs font-medium uppercase tracking-[0.16em] text-[#C4CEDB] transition-colors hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToId("vt-contato")}
              className="cursor-pointer bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#141E2B] transition-colors hover:bg-[#E7ECF2]"
            >
              Contato técnico
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#141E2B] px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {nav.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    scrollToId(item.id);
                  }}
                  className="py-1.5 text-left text-xs font-medium uppercase tracking-[0.16em] text-[#C4CEDB]"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Apresentação principal */}
      <section id="vt-inicio" className="scroll-mt-32 bg-[#141E2B] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-16 lg:col-span-6 lg:px-10 lg:py-28">
            <span className="inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#C4CEDB]">
              <span className="h-px w-8 bg-[#C4CEDB]/60" />
              Engenharia e Construção
            </span>
            <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
              Rigor técnico e precisão em cada estrutura.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#C4CEDB]">
              Demonstração conceitual de presença digital corporativa para o setor de engenharia e
              construção, combinando sobriedade visual, hierarquia clara e autoridade técnica.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => scrollToId("vt-projetos")}
                className="inline-flex cursor-pointer items-center gap-2 bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#141E2B] transition-colors hover:bg-[#E7ECF2]"
              >
                Projetos conceituais
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToId("vt-servicos")}
                className="cursor-pointer border border-white/35 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
              >
                Áreas de atuação
              </button>
            </div>
          </div>

          <div className="relative min-h-[340px] lg:col-span-6">
            <img
              src={MEDIA.vertice.hero}
              alt="Edifício corporativo moderno em concreto e vidro (ilustrativo)"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#141E2B]/20" />
          </div>
        </div>
      </section>

      {/* Institucional */}
      <section id="vt-institucional" className="scroll-mt-32 bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <div className="border border-[#D7DEE7] p-3">
              <img
                src={MEDIA.vertice.mono}
                alt="Perspectiva arquitetônica monocromática (ilustrativa)"
                className="aspect-[4/4.4] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-10">
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#4C5D70]">
              Apresentação Institucional
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.02em] text-[#141E2B] sm:text-4xl">
              Solidez construtiva guiada por método e planejamento.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#435060]">
              A proposta institucional da Vértice Engenharia ilustra como organizar a comunicação de
              uma empresa técnica com clareza: apresentação direta das frentes de serviço,
              transparência de processo e destaque visual para obras e estudos conceituais.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#D7DEE7] pt-8 sm:grid-cols-3">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#141E2B]">
                  Precisão
                </h3>
                <p className="mt-2 text-sm text-[#435060]">
                  Compatibilização e atenção rigorosa a cada especificação.
                </p>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#141E2B]">
                  Governança
                </h3>
                <p className="mt-2 text-sm text-[#435060]">
                  Processos estruturados, comunicação objetiva e rastreabilidade.
                </p>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#141E2B]">
                  Segurança
                </h3>
                <p className="mt-2 text-sm text-[#435060]">
                  Compromisso com boas práticas técnicas e responsabilidade operacional.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="vt-servicos" className="scroll-mt-32 border-t border-[#D7DEE7] bg-[#F4F6F9] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#4C5D70]">
            Serviços
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.02em] text-[#141E2B] sm:text-4xl">
            Frentes de engenharia e construção.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.code}
                  className="border border-[#D7DEE7] bg-white p-7 transition-colors hover:border-[#141E2B]"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#141E2B]" strokeWidth={1.6} />
                    <span className="text-xs font-semibold tabular-nums tracking-[0.2em] text-[#4C5D70]">
                      {service.code}
                    </span>
                  </div>
                  <h3 className="mt-6 font-[family-name:var(--font-display)] text-lg font-semibold text-[#141E2B]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#435060]">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projetos conceituais */}
      <section id="vt-projetos" className="scroll-mt-32 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#D7DEE7] pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#4C5D70]">
                Portfólio Ilustrativo
              </span>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.02em] text-[#141E2B] sm:text-4xl">
                Projetos conceituais
              </h2>
            </div>
            <p className="text-xs text-[#4C5D70]">
              Estudos fictícios exibidos apenas para demonstração de interface.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {CONCEPT_PROJECTS.map((project) => (
              <article key={project.code} className="group border border-[#D7DEE7] bg-[#F4F6F9]">
                <div className="aspect-[16/11] overflow-hidden bg-[#141E2B]">
                  <img
                    src={project.image}
                    alt={`${project.title} (ilustrativo)`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#4C5D70]">
                    <span>{project.code}</span>
                    <span>{project.category}</span>
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold text-[#141E2B]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#435060]">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="vt-contato" className="scroll-mt-32 bg-[#141E2B] py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#C4CEDB]">
              Contato
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.02em]">
              Apresente o escopo do seu empreendimento.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#C4CEDB]">
              Formulário demonstrativo para captação de solicitações técnicas e corporativas.
            </p>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 border border-white/15 bg-white/[0.03] p-7 sm:p-9"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#C4CEDB]">
                    Nome *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Responsável pelo contato"
                    className="w-full border border-white/20 bg-[#0F1722] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#C4CEDB]">
                    Empresa *
                  </label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Nome da organização"
                    className="w-full border border-white/20 bg-[#0F1722] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#C4CEDB]">
                  E-mail corporativo *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="nome@empresa.com.br"
                  className="w-full border border-white/20 bg-[#0F1722] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#C4CEDB]">
                  Resumo do projeto
                </label>
                <textarea
                  rows={3}
                  value={form.scope}
                  onChange={(e) => setForm({ ...form, scope: e.target.value })}
                  placeholder="Tipo de obra, localidade e necessidades principais"
                  className="w-full border border-white/20 bg-[#0F1722] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                />
              </div>

              {error && <p className="text-xs text-red-200">{error}</p>}

              <button
                type="submit"
                className="cursor-pointer bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#141E2B] transition-colors hover:bg-[#E7ECF2]"
              >
                Testar envio técnico
              </button>

              {submittedNotice && (
                <div className="flex items-start gap-3 border border-white/25 bg-[#0F1722] p-4 text-xs leading-relaxed text-[#C4CEDB]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span>
                    Validação concluída. Esta é uma demonstração conceitual da{" "}
                    <strong className="text-white">DR. MARKETING</strong> — nenhuma solicitação real
                    foi enviada.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0E151F] py-8 text-center text-xs text-[#8C9BB0]">
        Vértice Engenharia — Projeto conceitual e ilustrativo desenvolvido por DR. MARKETING.
      </footer>
    </div>
  );
}
