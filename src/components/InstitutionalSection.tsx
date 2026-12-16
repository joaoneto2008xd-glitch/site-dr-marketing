import institutionalImg from "@/assets/institutional-office.jpg";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";

const PILLARS = [
  {
    index: "01",
    title: "Planejamento",
    detail: "Direção clara antes de cada decisão visual ou técnica.",
  },
  {
    index: "02",
    title: "Tecnologia",
    detail: "Experiências digitais modernas, rápidas e responsivas.",
  },
  {
    index: "03",
    title: "Comunicação",
    detail: "Posicionamento coerente que valoriza a percepção da marca.",
  },
];

export function InstitutionalSection() {
  return (
    <section
      id="institucional"
      className="on-light relative scroll-mt-20 overflow-hidden bg-white py-24 text-[#343A40] sm:py-32 lg:py-36"
    >
      {/* Grade arquitetônica sutil de fundo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-light-grid opacity-70" />

      {/* Filete geométrico discreto no canto superior direito */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 hidden h-px w-48 bg-[#D9E0E9] lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Coluna editorial esquerda */}
          <div className="lg:col-span-6">
            <Reveal>
              <SectionEyebrow number="02" label="Apresentação Institucional" tone="dark" />
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#0A1F44] sm:text-4xl lg:text-[2.75rem]">
                Mais do que presença digital. Uma estratégia para evoluir.
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-8 space-y-5 text-base leading-[1.8] text-[#343A40] sm:text-[1.0625rem]">
                <p>
                  A Dr. Marketing nasceu com o propósito de ajudar empresas a construírem uma
                  presença digital mais profissional, estratégica e alinhada aos seus objetivos.
                </p>
                <p>
                  Unimos planejamento, tecnologia e comunicação para desenvolver soluções que
                  valorizam marcas e criam novas possibilidades de crescimento.
                </p>
              </div>
            </Reveal>

            {/* Três pilares qualitativos com divisórias finas */}
            <Reveal delay={220}>
              <div className="mt-12 grid grid-cols-1 divide-y divide-[#D9E0E9] border-y border-[#D9E0E9] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {PILLARS.map((pillar) => (
                  <div key={pillar.index} className="py-5 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                    <span className="text-[0.68rem] font-semibold tabular-nums tracking-[0.22em] text-[#0A1F44]/60">
                      {pillar.index}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.08em] text-[#0A1F44]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-[#343A40]/80">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Composição de imagem editorial à direita */}
          <div className="lg:col-span-6">
            <Reveal delay={140}>
              <div className="relative mx-auto max-w-xl lg:ml-auto lg:mr-0">
                {/* Moldura arquitetônica deslocada em prata */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 -top-4 h-full w-full border border-[#D9E0E9] sm:-right-6 sm:-top-6"
                />
                {/* Detalhe discreto de canto em azul-marinho */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 -left-5 h-24 w-24 bg-navy-dots opacity-70"
                />

                <div className="relative overflow-hidden border border-[#D9E0E9] bg-[#F2F4F7]">
                  <img
                    src={institutionalImg}
                    alt="Sala de reuniões corporativa minimalista em tons de azul-marinho, grafite e vidro"
                    className="aspect-[4/4.2] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>

                {/* Placa minimalista de legenda editorial */}
                <div className="relative -mt-10 ml-6 mr-6 border border-[#D9E0E9] bg-[#0A1F44] px-6 py-5 text-white sm:ml-10 sm:mr-0 sm:max-w-sm">
                  <div className="flex items-center gap-3 text-[0.62rem] uppercase tracking-[0.26em] text-[#D9E0E9]/75">
                    <span className="h-px w-6 bg-[#D9E0E9]/45" />
                    <span>Visão Estratégica</span>
                  </div>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-sm font-medium leading-relaxed text-white">
                    Posicionamento sólido, estética refinada e execução orientada à excelência.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
