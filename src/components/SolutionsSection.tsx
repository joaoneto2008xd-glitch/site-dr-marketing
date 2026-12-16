import { ArrowUpRight, Compass, Layers, Monitor } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/agencyData";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";

interface SolutionsSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem["icon"] }) {
  const props = { className: "h-5 w-5 text-white", strokeWidth: 1.4 };
  if (name === "monitor") return <Monitor {...props} />;
  if (name === "compass") return <Compass {...props} />;
  return <Layers {...props} />;
}

export function SolutionsSection({ onSelectService }: SolutionsSectionProps) {
  return (
    <section
      id="solucoes"
      className="relative scroll-mt-20 overflow-hidden bg-[#0A1F44] py-24 text-white sm:py-32 lg:py-36"
    >
      {/* Profundidade sutil e grade técnica */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 navy-texture" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-navy-grid-fine" />

      {/* Detalhe geométrico circular minimalista */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] text-[#D9E0E9]/[0.05]"
        viewBox="0 0 420 420"
        fill="none"
      >
        <circle cx="210" cy="210" r="160" stroke="currentColor" strokeWidth="1" />
        <circle cx="210" cy="210" r="205" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Cabeçalho editorial assimétrico */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-[#D9E0E9]/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionEyebrow number="03" label="Soluções" tone="light" />
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem]">
                Inteligência estratégica para impulsionar sua presença digital.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <Reveal delay={140}>
              <p className="text-base leading-[1.75] text-[#D9E0E9]">
                Soluções desenvolvidas para fortalecer sua marca, aprimorar sua comunicação e
                ampliar suas oportunidades digitais.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Três cartões sofisticados de serviços */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 100} className="h-full">
              <article className="group relative flex h-full flex-col justify-between border border-[#D9E0E9]/16 bg-[#0D2550]/80 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-[#D9E0E9]/45 hover:bg-[#0F2A5B] sm:p-9">
                {/* Marcas decorativas de registro nos cantos */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r border-t border-[#D9E0E9]/0 transition-all duration-500 group-hover:border-[#D9E0E9]/70"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[#D9E0E9]/0 transition-all duration-500 group-hover:border-[#D9E0E9]/70"
                />

                <div>
                  {/* Topo do cartão: ícone e numeração */}
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center border border-[#D9E0E9]/22 bg-[#0A1F44]/70 transition-colors duration-300 group-hover:border-[#D9E0E9]/50">
                      <ServiceIcon name={service.icon} />
                    </div>
                    <span className="font-[family-name:var(--font-display)] text-3xl font-light tabular-nums tracking-[-0.04em] text-[#D9E0E9]/30 transition-colors duration-300 group-hover:text-[#D9E0E9]/65">
                      {service.number}
                    </span>
                  </div>

                  {/* Linha decorativa sutil */}
                  <div className="mt-8 flex items-center gap-3">
                    <span className="text-[0.62rem] font-medium uppercase tracking-[0.26em] text-[#D9E0E9]/60">
                      Serviço {service.number}
                    </span>
                    <span className="h-px flex-1 bg-[#D9E0E9]/15 transition-colors duration-300 group-hover:bg-[#D9E0E9]/35" />
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-[1.4rem] font-semibold leading-snug tracking-[-0.015em] text-white">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-[0.9375rem] leading-[1.7] text-[#D9E0E9]/88">
                    {service.description}
                  </p>

                  {/* Entregáveis */}
                  <div className="mt-8 border-t border-[#D9E0E9]/14 pt-6">
                    <span className="block text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-[#D9E0E9]/60">
                      Entregáveis
                    </span>
                    <ul className="mt-4 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-[0.875rem] text-[#D9E0E9]"
                        >
                          <span
                            aria-hidden="true"
                            className="h-px w-3 bg-[#D9E0E9]/50 transition-all duration-300 group-hover:w-4 group-hover:bg-white"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Ação no rodapé do cartão */}
                <div className="mt-9 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:text-[#D9E0E9] cursor-pointer"
                  >
                    <span>Solicitar proposta</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.8}
                    />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
