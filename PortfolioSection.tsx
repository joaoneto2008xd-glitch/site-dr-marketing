import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS, type DemoSlug } from "@/data/agencyData";
import {
  LaptopFrame,
  PhoneFrame,
  ProjectDesktopPreview,
  ProjectMobilePreview,
} from "@/components/DeviceMockups";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { cn } from "@/utils/cn";

interface PortfolioSectionProps {
  onOpenDemo: (slug: DemoSlug) => void;
}

export function PortfolioSection({ onOpenDemo }: PortfolioSectionProps) {
  return (
    <section
      id="portfolio"
      className="on-light relative scroll-mt-20 overflow-hidden bg-white py-24 text-[#343A40] sm:py-32 lg:py-36"
    >
      {/* Guia vertical sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-[#D9E0E9]/35 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Cabeçalho da seção */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-[#D9E0E9] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionEyebrow number="04" label="Portfólio" tone="dark" />
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#0A1F44] sm:text-4xl lg:text-[2.75rem]">
                Projetos que traduzem estratégia em experiência.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <Reveal delay={140}>
              <p className="text-base leading-[1.75] text-[#343A40]">
                Conheça algumas demonstrações de soluções digitais desenvolvidas pela Dr. Marketing.
              </p>
              <p className="mt-3 inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#343A40]/65">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#0A1F44]" />
                Demonstrações conceituais navegáveis
              </p>
            </Reveal>
          </div>
        </div>

        {/* Apresentações editoriais alternadas dos projetos */}
        <div className="mt-16 divide-y divide-[#D9E0E9] lg:mt-20">
          {PORTFOLIO_PROJECTS.map((project, index) => {
            const reversed = index % 2 === 1;
            return (
              <Reveal key={project.slug} delay={80}>
                <article className="grid grid-cols-1 items-center gap-10 py-14 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-14 lg:py-20">
                  {/* Palco de exibição dos dispositivos */}
                  <div
                    className={cn(
                      "lg:col-span-7",
                      reversed && "lg:order-2"
                    )}
                  >
                    <div className="group relative overflow-hidden border border-[#D9E0E9] bg-[#F2F4F7] px-6 pb-12 pt-10 sm:px-10 sm:pb-14 sm:pt-12">
                      {/* Linhas técnicas sutis no interior da área de exibição */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-light-grid opacity-80"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-5 top-4 flex items-center gap-2 text-[0.6rem] font-medium uppercase tracking-[0.24em] text-[#0A1F44]/45"
                      >
                        <span>Projeto {project.number}</span>
                        <span className="h-px w-5 bg-[#0A1F44]/25" />
                        <span>Conceito</span>
                      </div>

                      {/* Composição de computador e celular */}
                      <div className="relative z-10 mx-auto max-w-[540px] pt-4">
                        <div className="w-[90%] transition-transform duration-500 group-hover:-translate-y-1">
                          <LaptopFrame>
                            <ProjectDesktopPreview slug={project.slug} />
                          </LaptopFrame>
                        </div>
                        <div className="absolute -bottom-5 right-0 z-20 w-[23%] transition-transform duration-500 group-hover:-translate-y-2 sm:w-[21%]">
                          <PhoneFrame>
                            <ProjectMobilePreview slug={project.slug} />
                          </PhoneFrame>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Descrição editorial */}
                  <div
                    className={cn(
                      "lg:col-span-5",
                      reversed ? "lg:order-1 lg:pr-6" : "lg:pl-6"
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-[family-name:var(--font-display)] text-sm font-semibold tabular-nums tracking-[0.16em] text-[#0A1F44]">
                        {project.number}
                      </span>
                      <span aria-hidden="true" className="h-px w-6 bg-[#D9E0E9]" />
                      <span className="border border-[#D9E0E9] bg-[#F2F4F7] px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#343A40]">
                        Demonstração conceitual
                      </span>
                    </div>

                    <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-[#0A1F44] sm:text-3xl">
                      {project.name}
                    </h3>

                    <p className="mt-1.5 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[#343A40]/70">
                      {project.segment}
                    </p>

                    <p className="mt-5 text-[0.95rem] leading-[1.75] text-[#343A40]">
                      {project.description}
                    </p>

                    <div className="mt-6 border-t border-[#D9E0E9] pt-5">
                      <span className="block text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[#0A1F44]/60">
                        Estrutura demonstrativa
                      </span>
                      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.8125rem] text-[#343A40]/85">
                        {project.highlights.map((item) => (
                          <li key={item} className="inline-flex items-center gap-2">
                            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#0A1F44]/50" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <button
                        type="button"
                        onClick={() => onOpenDemo(project.slug)}
                        className="group inline-flex cursor-pointer items-center gap-2.5 bg-[#0A1F44] px-6 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#0E2856]"
                      >
                        <span>Visualizar projeto</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.8}
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
