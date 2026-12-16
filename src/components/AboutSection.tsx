import aboutImg from "@/assets/about-studio.jpg";
import { ABOUT_PRINCIPLES } from "@/data/agencyData";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="on-light relative scroll-mt-20 overflow-hidden bg-white py-24 text-[#343A40] sm:py-32 lg:py-36"
    >
      {/* Detalhe geométrico sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-40 w-40 bg-navy-dots opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Imagem editorial à esquerda */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative">
                {/* Moldura fina deslocada em azul-marinho */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 -left-5 h-full w-full border border-[#0A1F44]/20"
                />
                <div className="relative overflow-hidden border border-[#D9E0E9] bg-[#F2F4F7]">
                  <img
                    src={aboutImg}
                    alt="Mesa de trabalho executiva minimalista em azul-marinho e alumínio escovado com computador portátil e projetos"
                    className="aspect-[4/4.6] w-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-[#D9E0E9] pt-4 text-[0.65rem] uppercase tracking-[0.24em] text-[#343A40]/65">
                  <span>DR. MARKETING</span>
                  <span>Estratégia e Execução</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Texto editorial e princípios à direita */}
          <div className="lg:col-span-7 lg:pl-6">
            <Reveal>
              <SectionEyebrow number="06" label="Sobre a Dr. Marketing" tone="dark" />
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#0A1F44] sm:text-4xl lg:text-[2.75rem]">
                Pensamento estratégico. Execução inteligente.
              </h2>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-8 space-y-5 text-base leading-[1.8] text-[#343A40] sm:text-[1.0625rem]">
                <p>
                  Acreditamos que uma presença digital bem construída começa muito antes do
                  desenvolvimento de um site.
                </p>
                <p>
                  Por isso, cada projeto parte do entendimento do negócio, de seus objetivos e das
                  oportunidades existentes.
                </p>
                <p>
                  Nossa atuação combina tecnologia, criatividade e planejamento para desenvolver
                  soluções digitais coerentes com a identidade e as ambições de cada empresa.
                </p>
              </div>
            </Reveal>

            {/* Grade de princípios qualitativos — sem métricas inventadas */}
            <Reveal delay={200}>
              <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#D9E0E9] pt-10 sm:grid-cols-2">
                {ABOUT_PRINCIPLES.map((principle) => (
                  <div key={principle.code} className="group">
                    <div className="flex items-center gap-3">
                      <span className="font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.2em] text-[#0A1F44]">
                        {principle.code}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px w-6 bg-[#D9E0E9] transition-all duration-300 group-hover:w-10 group-hover:bg-[#0A1F44]"
                      />
                    </div>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-semibold text-[#0A1F44]">
                      {principle.title}
                    </h3>
                    <p className="mt-1.5 text-[0.875rem] leading-[1.68] text-[#343A40]/85">
                      {principle.text}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
