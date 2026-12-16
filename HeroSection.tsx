import { ArrowDown, ArrowRight } from "lucide-react";
import {
  LaptopFrame,
  PhoneFrame,
  ProjectDesktopPreview,
  ProjectMobilePreview,
  ProjectTabletPreview,
  TabletFrame,
} from "@/components/DeviceMockups";
import { SectionEyebrow } from "@/components/SectionEyebrow";

interface HeroSectionProps {
  onNavigateSection: (href: string) => void;
}

export function HeroSection({ onNavigateSection }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-screen flex-col justify-between overflow-hidden bg-[#0A1F44] pt-28 pb-10 text-white lg:pt-32"
    >
      {/* Fundo arquitetônico em camadas (discreto, em azul-marinho profundo) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 navy-texture" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-navy-grid opacity-90" />

      {/* Arcos geométricos sutis e linha arquitetônica diagonal */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[760px] w-[760px] text-[#D9E0E9]/[0.07]"
        viewBox="0 0 760 760"
        fill="none"
      >
        <circle cx="380" cy="380" r="240" stroke="currentColor" strokeWidth="1" />
        <circle cx="380" cy="380" r="340" stroke="currentColor" strokeWidth="1" strokeDasharray="4 10" />
        <line x1="60" y1="700" x2="700" y2="60" stroke="currentColor" strokeWidth="1" />
      </svg>

      {/* Linha vertical editorial à esquerda */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 top-20 hidden w-px bg-gradient-to-b from-[#D9E0E9]/20 via-[#D9E0E9]/10 to-transparent xl:block"
      />

      {/* Detalhe discreto de matriz de pontos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 left-[4%] h-24 w-24 bg-silver-dots opacity-35"
      />

      {/* Conteúdo principal */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 py-10 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-12">
        {/* Coluna esquerda — Tipografia editorial */}
        <div className="lg:col-span-6">
          <SectionEyebrow number="01" label="Agência Digital e Estratégia" tone="light" />

          <h1 className="mt-7 font-[family-name:var(--font-display)] text-[2.35rem] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.35rem] xl:text-[3.7rem]">
            Sua empresa merece uma presença digital à altura do seu potencial.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-[1.7] text-[#D9E0E9] sm:text-[1.0625rem]">
            Estratégia, tecnologia e criatividade para transformar a maneira como sua empresa se
            apresenta ao mercado.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#solucoes"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection("#solucoes");
              }}
              className="group inline-flex items-center justify-center gap-2.5 bg-white px-7 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#0A1F44] transition-all duration-300 hover:bg-[#F2F4F7]"
            >
              Conheça nossas soluções
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </a>

            <a
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection("#contato");
              }}
              className="inline-flex items-center justify-center gap-2 border border-[#D9E0E9]/35 bg-transparent px-7 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:border-white hover:bg-white/[0.06]"
            >
              Solicite uma proposta
            </a>
          </div>

          {/* Linha minimalista de áreas de atuação (sem métricas inventadas) */}
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#D9E0E9]/15 pt-6 text-[0.7rem] uppercase tracking-[0.22em] text-[#D9E0E9]/70">
            <span>Desenvolvimento Digital</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#D9E0E9]/40" />
            <span>Planejamento Estratégico</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#D9E0E9]/40" />
            <span>Comunicação</span>
          </div>
        </div>

        {/* Coluna direita — Composição realista em múltiplos dispositivos */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[580px] py-8 sm:py-10">
            {/* Moldura técnica e marcas de registro */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 inset-y-2 border border-[#D9E0E9]/12"
            >
              <span className="absolute -left-1.5 -top-1.5 h-3 w-3 border-l border-t border-[#D9E0E9]/50" />
              <span className="absolute -right-1.5 -top-1.5 h-3 w-3 border-r border-t border-[#D9E0E9]/50" />
              <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-b border-l border-[#D9E0E9]/50" />
              <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b border-r border-[#D9E0E9]/50" />
            </div>

            {/* Rótulo técnico discreto no canto superior direito */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-1 right-6 hidden items-center gap-2 text-[0.6rem] uppercase tracking-[0.26em] text-[#D9E0E9]/50 sm:flex"
            >
              <span className="h-px w-6 bg-[#D9E0E9]/30" />
              <span>Arquitetura Responsiva</span>
            </div>

            {/* Matriz de pontos atrás do computador */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 top-6 h-28 w-28 bg-silver-dots opacity-40"
            />

            {/* Computador (dispositivo focal principal) */}
            <div className="relative z-10 mx-auto w-[86%] sm:w-[84%]">
              <LaptopFrame>
                <ProjectDesktopPreview slug="horizon-imoveis" />
              </LaptopFrame>
            </div>

            {/* Tablet (sobreposto no canto inferior esquerdo) */}
            <div className="animate-float-slow absolute -bottom-1 left-0 z-20 w-[31%] sm:left-1 sm:w-[29%]">
              <TabletFrame>
                <ProjectTabletPreview />
              </TabletFrame>
            </div>

            {/* Celular (sobreposto no canto inferior direito) */}
            <div className="animate-float-slower absolute -bottom-3 right-1 z-20 w-[22%] sm:right-2 sm:w-[20.5%]">
              <PhoneFrame>
                <ProjectMobilePreview slug="vertice-engenharia" />
              </PhoneFrame>
            </div>

            {/* Legenda inferior discreta */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2.5 whitespace-nowrap text-[0.58rem] uppercase tracking-[0.24em] text-[#D9E0E9]/45 sm:flex"
            >
              <span>Computador</span>
              <span className="h-0.5 w-0.5 rounded-full bg-[#D9E0E9]/45" />
              <span>Tablet</span>
              <span className="h-0.5 w-0.5 rounded-full bg-[#D9E0E9]/45" />
              <span>Celular</span>
            </div>
          </div>
        </div>
      </div>

      {/* Barra editorial inferior e indicador de rolagem */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 pt-6 lg:px-10">
        <span className="text-[0.65rem] uppercase tracking-[0.26em] text-[#D9E0E9]/50">
          DR. MARKETING · Institucional
        </span>
        <a
          href="#institucional"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection("#institucional");
          }}
          className="group inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.24em] text-[#D9E0E9]/70 transition-colors hover:text-white"
        >
          <span>Explorar</span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
            strokeWidth={1.6}
          />
        </a>
      </div>
    </section>
  );
}
