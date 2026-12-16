import { METHODOLOGY_STEPS } from "@/data/agencyData";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";

export function MethodologySection() {
  return (
    <section
      id="metodologia"
      className="relative scroll-mt-20 overflow-hidden bg-[#0A1F44] py-24 text-white sm:py-32 lg:py-36"
    >
      {/* Profundidade sutil e grade arquitetônica */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 navy-texture" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-navy-grid opacity-80" />

      {/* Linha diagonal minimalista */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-1/3 text-[#D9E0E9]/[0.05]"
        viewBox="0 0 400 800"
        fill="none"
        preserveAspectRatio="none"
      >
        <line x1="400" y1="0" x2="0" y2="800" stroke="currentColor" strokeWidth="1" />
        <line x1="400" y1="180" x2="120" y2="800" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Cabeçalho */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionEyebrow number="05" label="Metodologia" tone="light" />
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem]">
                Excelência em cada etapa.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <Reveal delay={140}>
              <p className="text-base leading-[1.75] text-[#D9E0E9]">
                Um processo estruturado para transformar objetivos empresariais em soluções
                digitais.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Linha do tempo arquitetônica conectada em quatro etapas */}
        <div className="relative mt-20">
          {/* Linha de conexão contínua no computador */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[26px] hidden h-px bg-[#D9E0E9]/22 lg:block"
          />

          <ol className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {METHODOLOGY_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 100}>
                <li className="group relative flex h-full flex-col border-l border-[#D9E0E9]/22 pl-6 lg:border-l-0 lg:pl-0">
                  {/* Marcador da etapa */}
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] flex h-2.5 w-2.5 items-center justify-center rounded-full border border-[#D9E0E9] bg-[#0A1F44] lg:static lg:h-[52px] lg:w-[52px] lg:rounded-none lg:border-[#D9E0E9]/30 lg:bg-[#0D2550] lg:transition-colors lg:duration-300 lg:group-hover:border-white lg:group-hover:bg-white"
                    >
                      <span className="hidden font-[family-name:var(--font-display)] text-xs font-semibold tabular-nums tracking-[0.14em] text-[#D9E0E9] transition-colors duration-300 group-hover:text-[#0A1F44] lg:inline">
                        {step.number}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden h-px flex-1 bg-gradient-to-r from-[#D9E0E9]/40 to-transparent lg:block"
                    />
                  </div>

                  {/* Numeral arquitetônico de destaque */}
                  <div className="mt-2 font-[family-name:var(--font-display)] text-6xl font-extralight tabular-nums leading-none tracking-[-0.05em] text-[#D9E0E9]/16 transition-colors duration-500 group-hover:text-[#D9E0E9]/35 lg:mt-8 lg:text-[4.5rem]">
                    {step.number}
                  </div>

                  <div className="mt-4 flex items-center gap-2.5">
                    <span className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-[#D9E0E9]/60">
                      {step.focus}
                    </span>
                  </div>

                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold uppercase tracking-[0.06em] text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-[0.9375rem] leading-[1.7] text-[#D9E0E9]/85">
                    {step.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
