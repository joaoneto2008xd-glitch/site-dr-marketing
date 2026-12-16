import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Car,
  Maximize2,
  Menu,
  X,
} from "lucide-react";
import { MEDIA } from "@/data/agencyData";
import { cn } from "@/utils/cn";

type Category = "Todos" | "Residências" | "Apartamentos" | "Coberturas";

interface Property {
  id: string;
  title: string;
  category: Exclude<Category, "Todos">;
  location: string;
  area: string;
  suites: number;
  parking: number;
  priceLabel: string;
  image: string;
  summary: string;
}

const PROPERTIES: Property[] = [
  {
    id: "hz-01",
    title: "Residência Jardim Alto",
    category: "Residências",
    location: "Bairro Ilustrativo · Zona Sul",
    area: "380 m²",
    suites: 4,
    parking: 4,
    priceLabel: "Valor ilustrativo sob consulta",
    image: MEDIA.horizon.hero,
    summary:
      "Projeto residencial contemporâneo com linhas horizontais puras, integração entre estar e jardim e iluminação natural generosa.",
  },
  {
    id: "hz-02",
    title: "Casa Branca Mirante",
    category: "Residências",
    location: "Condomínio Ilustrativo · Oeste",
    area: "420 m²",
    suites: 4,
    parking: 4,
    priceLabel: "Valor ilustrativo sob consulta",
    image: MEDIA.horizon.villa,
    summary:
      "Arquitetura minimalista em volumes brancos e guarda-corpos em vidro, pensada para privacidade e fluidez espacial.",
  },
  {
    id: "hz-03",
    title: "Apartamento Galeria",
    category: "Apartamentos",
    location: "Região Central Ilustrativa",
    area: "210 m²",
    suites: 3,
    parking: 3,
    priceLabel: "Valor ilustrativo sob consulta",
    image: MEDIA.horizon.living2,
    summary:
      "Planta aberta com sala de estar ampla, marcenaria neutra e varanda integrada em edifício de estética atemporal.",
  },
  {
    id: "hz-04",
    title: "Cobertura Horizonte",
    category: "Coberturas",
    location: "Avenida Ilustrativa · Alto Padrão",
    area: "310 m²",
    suites: 3,
    parking: 4,
    priceLabel: "Valor ilustrativo sob consulta",
    image: MEDIA.horizon.apartment,
    summary:
      "Dúplex conceitual com cozinha integrada ao estar, acabamentos em pedra natural e vista panorâmica urbana.",
  },
  {
    id: "hz-05",
    title: "Residência Pátio Noturno",
    category: "Residências",
    location: "Bairro Ilustrativo · Jardins",
    area: "460 m²",
    suites: 5,
    parking: 5,
    priceLabel: "Valor ilustrativo sob consulta",
    image: MEDIA.horizon.night,
    summary:
      "Implantação voltada para paisagismo interno, com projeto luminotécnico acolhedor e grandes planos envidraçados.",
  },
  {
    id: "hz-06",
    title: "Apartamento Ateliê",
    category: "Apartamentos",
    location: "Eixo Cultural Ilustrativo",
    area: "175 m²",
    suites: 2,
    parking: 2,
    priceLabel: "Valor ilustrativo sob consulta",
    image: MEDIA.horizon.living1,
    summary:
      "Unidade contemporânea com curadoria de materiais sóbrios, excelente orientação solar e circulação inteligente.",
  },
];

const SERVICES = [
  {
    number: "01",
    title: "Consultoria de Aquisição",
    text: "Seleção criteriosa de imóveis alinhados ao perfil arquitetônico, localização e objetivo patrimonial.",
  },
  {
    number: "02",
    title: "Comercialização Exclusiva",
    text: "Apresentação editorial, fotografia dedicada e estratégia discreta para valorizar cada propriedade.",
  },
  {
    number: "03",
    title: "Avaliação e Posicionamento",
    text: "Leitura comparativa de mercado para orientar decisões de venda ou locação com clareza.",
  },
  {
    number: "04",
    title: "Acompanhamento Documental",
    text: "Suporte organizado durante as etapas de análise, proposta e formalização da negociação.",
  },
];

const CATEGORIES: Category[] = ["Todos", "Residências", "Apartamentos", "Coberturas"];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function HorizonImoveisDemo() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState<Category>("Todos");
  const [selected, setSelected] = useState<Property | null>(null);
  const [form, setForm] = useState({ name: "", contact: "", interest: "", message: "" });
  const [error, setError] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const filtered =
    category === "Todos" ? PROPERTIES : PROPERTIES.filter((p) => p.category === category);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2 || form.contact.trim().length < 6) {
      setError("Informe seu nome e um canal de contato válido para testar a validação.");
      setSubmittedNotice(false);
      return;
    }
    setError("");
    setSubmittedNotice(true);
  };

  const nav = [
    { label: "Início", id: "hz-inicio" },
    { label: "Imóveis", id: "hz-imoveis" },
    { label: "A Horizon", id: "hz-sobre" },
    { label: "Serviços", id: "hz-servicos" },
    { label: "Contato", id: "hz-contato" },
  ];

  return (
    <div className="on-light min-h-screen bg-[#F7F6F3] text-[#1A1C1E]">
      {/* Cabeçalho */}
      <header className="sticky top-12 z-40 border-b border-[#E2DFD9] bg-[#F7F6F3]/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
          <button
            type="button"
            onClick={() => scrollToId("hz-inicio")}
            className="cursor-pointer font-[family-name:var(--font-display)] text-base font-semibold uppercase tracking-[0.3em] text-[#1A1C1E]"
          >
            Horizon
            <span className="ml-2 hidden text-[0.62rem] font-normal tracking-[0.26em] text-[#6A6D70] sm:inline">
              Imóveis
            </span>
          </button>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação Horizon Imóveis">
            {nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToId(item.id)}
                className="cursor-pointer text-xs font-medium uppercase tracking-[0.18em] text-[#55595D] transition-colors hover:text-[#1A1C1E]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#D5D1C8] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-[#E2DFD9] bg-[#F7F6F3] px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {nav.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    scrollToId(item.id);
                  }}
                  className="py-1.5 text-left text-xs font-medium uppercase tracking-[0.18em]"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Apresentação principal */}
      <section id="hz-inicio" className="relative scroll-mt-32 bg-[#16181B] text-white">
        <img
          src={MEDIA.horizon.hero}
          alt="Residência contemporânea minimalista (imagem ilustrativa)"
          className="h-[72vh] min-h-[480px] w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111316]/90 via-[#111316]/30 to-[#111316]/40" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-14 lg:px-10 lg:pb-20">
          <span className="text-[0.68rem] uppercase tracking-[0.28em] text-white/75">
            Curadoria Imobiliária · Demonstração Conceitual
          </span>
          <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.08] tracking-[-0.025em] sm:text-5xl lg:text-6xl">
            Arquitetura pensada para viver com amplitude.
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToId("hz-imoveis")}
              className="inline-flex cursor-pointer items-center gap-2 bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#16181B] transition-colors hover:bg-[#ECEAE4]"
            >
              Explorar imóveis
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToId("hz-contato")}
              className="cursor-pointer border border-white/40 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-white"
            >
              Falar com consultor
            </button>
          </div>
        </div>
      </section>

      {/* Imóveis em destaque */}
      <section id="hz-imoveis" className="scroll-mt-32 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#DDD9D2] pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#6A6D70]">
                Seleção Ilustrativa
              </span>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.02em] sm:text-4xl">
                Imóveis em destaque
              </h2>
              <p className="mt-2 text-xs text-[#6A6D70]">
                Todas as propriedades, metragens e localizações abaixo são fictícias e ilustrativas.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar categoria">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "cursor-pointer border px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-colors",
                    category === cat
                      ? "border-[#1A1C1E] bg-[#1A1C1E] text-white"
                      : "border-[#D5D1C8] bg-transparent text-[#55595D] hover:border-[#1A1C1E] hover:text-[#1A1C1E]"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((property) => (
              <article
                key={property.id}
                className="group flex flex-col border border-[#E2DFD9] bg-white transition-colors hover:border-[#1A1C1E]/40"
              >
                <div className="relative aspect-[16/11] overflow-hidden bg-[#ECEAE4]">
                  <img
                    src={property.image}
                    alt={`${property.title} (imagem ilustrativa)`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 bg-white/95 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#1A1C1E]">
                    {property.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[0.68rem] uppercase tracking-[0.18em] text-[#6A6D70]">
                      {property.location}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-medium text-[#1A1C1E]">
                      {property.title}
                    </h3>
                    <div className="mt-4 flex items-center gap-5 border-y border-[#ECEAE4] py-3 text-xs text-[#55595D]">
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                        {property.area}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5" strokeWidth={1.6} />
                        {property.suites} suítes
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Car className="h-3.5 w-3.5" strokeWidth={1.6} />
                        {property.parking} vagas
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs text-[#6A6D70]">{property.priceLabel}</span>
                    <button
                      type="button"
                      onClick={() => setSelected(property)}
                      className="inline-flex cursor-pointer items-center gap-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#1A1C1E] hover:underline"
                    >
                      Detalhes
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Apresentação */}
      <section id="hz-sobre" className="scroll-mt-32 border-t border-[#E2DFD9] bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <img
              src={MEDIA.horizon.living2}
              alt="Interior residencial minimalista (ilustrativo)"
              className="aspect-[16/11] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="lg:col-span-6 lg:pl-8">
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#6A6D70]">
              A Horizon Imóveis
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.02em] sm:text-4xl">
              Minimalismo, critério e discrição em cada apresentação.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4F5357]">
              Este conceito digital demonstra como uma imobiliária contemporânea pode apresentar seu
              portfólio com linguagem editorial, valorizando fotografia, proporção e clareza
              informacional sem excessos visuais.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#6A6D70]">
              Marca, textos e catálogo exibidos exclusivamente como demonstração conceitual.
            </p>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="hz-servicos" className="scroll-mt-32 border-t border-[#E2DFD9] bg-[#F7F6F3] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#6A6D70]">
            Serviços
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.02em] sm:text-4xl">
            Atuação consultiva de ponta a ponta.
          </h2>

          <div className="mt-12 grid grid-cols-1 divide-y divide-[#DDD9D2] border-y border-[#DDD9D2] md:grid-cols-2 md:divide-y-0">
            {SERVICES.map((s, idx) => (
              <div
                key={s.number}
                className={cn(
                  "py-8 md:p-8",
                  idx % 2 === 0 && "md:border-r md:border-[#DDD9D2] md:pl-0",
                  idx < 2 && "md:border-b md:border-[#DDD9D2]"
                )}
              >
                <span className="text-xs font-semibold tabular-nums tracking-[0.22em] text-[#6A6D70]">
                  {s.number}
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-medium text-[#1A1C1E]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55595D]">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="hz-contato" className="scroll-mt-32 bg-[#1A1C1E] py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <span className="text-[0.68rem] uppercase tracking-[0.26em] text-white/60">
              Contato
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.02em]">
              Inicie uma conversa reservada.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Formulário ilustrativo para demonstração de fluxo de contato em site imobiliário.
            </p>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Nome completo *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="border-b border-white/25 bg-transparent py-3 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="E-mail ou telefone *"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  className="border-b border-white/25 bg-transparent py-3 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
                />
              </div>
              <input
                type="text"
                placeholder="Imóvel ou perfil de interesse"
                value={form.interest}
                onChange={(e) => setForm({ ...form, interest: e.target.value })}
                className="w-full border-b border-white/25 bg-transparent py-3 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
              />
              <textarea
                rows={3}
                placeholder="Mensagem"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full border-b border-white/25 bg-transparent py-3 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
              />
              {error && <p className="text-xs text-red-200">{error}</p>}
              <button
                type="submit"
                className="cursor-pointer bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1A1C1E] transition-colors hover:bg-[#ECEAE4]"
              >
                Testar envio de contato
              </button>
              {submittedNotice && (
                <div className="flex items-start gap-3 border border-white/25 bg-white/[0.04] p-4 text-xs leading-relaxed text-white/80">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Validação concluída. Esta página é uma demonstração conceitual da{" "}
                    <strong className="text-white">DR. MARKETING</strong> — nenhuma mensagem real
                    foi enviada.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#131517] py-8 text-center text-xs text-white/50">
        Horizon Imóveis — Projeto conceitual e ilustrativo desenvolvido por DR. MARKETING.
      </footer>

      {/* Janela de detalhes do imóvel */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="hz-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white text-[#1A1C1E]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#ECEAE4]">
              <img
                src={selected.image}
                alt={selected.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fechar detalhes"
                className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center bg-white text-[#1A1C1E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-7 sm:p-9">
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#6A6D70]">
                {selected.category} · Informação ilustrativa
              </span>
              <h3
                id="hz-modal-title"
                className="mt-2 font-[family-name:var(--font-display)] text-2xl font-medium"
              >
                {selected.title}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#6A6D70]">
                {selected.location}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-[#4F5357]">{selected.summary}</p>
              <div className="mt-6 flex flex-wrap gap-6 border-y border-[#E2DFD9] py-4 text-sm text-[#1A1C1E]">
                <span>Área: {selected.area}</span>
                <span>Suítes: {selected.suites}</span>
                <span>Vagas: {selected.parking}</span>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#6A6D70]">{selected.priceLabel}</span>
                <button
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, interest: selected.title }));
                    setSelected(null);
                    scrollToId("hz-contato");
                  }}
                  className="cursor-pointer bg-[#1A1C1E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white"
                >
                  Solicitar informações
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
