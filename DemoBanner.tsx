import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS, type DemoSlug } from "@/data/agencyData";
import { BrandLogo, BrandMark } from "@/components/BrandLogo";
import { cn } from "@/utils/cn";

interface DemoBannerProps {
  activeSlug: DemoSlug;
  onBackToPortfolio: () => void;
  onSwitchDemo: (slug: DemoSlug) => void;
  onRequestProposal: () => void;
}

export function DemoBanner({
  activeSlug,
  onBackToPortfolio,
  onSwitchDemo,
  onRequestProposal,
}: DemoBannerProps) {
  return (
    <div className="sticky top-0 z-50 border-b border-[#D9E0E9]/15 bg-[#0A1F44] text-white">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#D9E0E9] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            <span className="sm:hidden">Voltar</span>
            <span className="hidden sm:inline">Voltar ao portfólio</span>
          </button>

          <span aria-hidden="true" className="hidden h-4 w-px shrink-0 bg-[#D9E0E9]/25 sm:block" />

          {/* Símbolo compacto em telas médias */}
          <BrandMark className="h-6 shrink-0 text-white md:block lg:hidden" />

          {/* Lockup completo apenas em telas grandes */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <BrandLogo variant="light" layout="horizontal" size="sm" />
            <span className="hidden border border-[#D9E0E9]/30 px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-[#D9E0E9] 2xl:inline">
              Demonstração conceitual
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-1 lg:flex" aria-label="Alternar demonstração">
            {PORTFOLIO_PROJECTS.map((project) => (
              <button
                key={project.slug}
                type="button"
                onClick={() => onSwitchDemo(project.slug)}
                className={cn(
                  "cursor-pointer px-2.5 py-1 text-[0.64rem] font-medium uppercase tracking-[0.14em] transition-colors",
                  project.slug === activeSlug
                    ? "bg-white text-[#0A1F44]"
                    : "text-[#D9E0E9]/75 hover:bg-white/10 hover:text-white"
                )}
              >
                {project.number} · {project.name.split(" ")[0]}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onRequestProposal}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap bg-white px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[#0A1F44] transition-colors hover:bg-[#F2F4F7]"
          >
            <span>Solicitar proposta</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
