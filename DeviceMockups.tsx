import type { ReactNode } from "react";
import { MEDIA, type DemoSlug } from "@/data/agencyData";
import { cn } from "@/utils/cn";

/* -------------------------------------------------------------------------- */
/* Molduras realistas de dispositivos                                          */
/* -------------------------------------------------------------------------- */

interface FrameProps {
  children: ReactNode;
  className?: string;
}

export function LaptopFrame({ children, className }: FrameProps) {
  return (
    <div className={cn("relative select-none", className)}>
      {/* Tampa */}
      <div className="relative rounded-t-[14px] border border-[#3B4250] bg-[#161B24] p-[2.2%] pb-[2.8%] shadow-[0_28px_60px_-20px_rgba(3,10,24,0.65)]">
        {/* Câmera */}
        <div className="absolute left-1/2 top-[1%] z-20 flex -translate-x-1/2 items-center justify-center">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2B3342] ring-1 ring-white/10" />
        </div>
        {/* Tela */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-white ring-1 ring-black/40">
          {children}
        </div>
      </div>
      {/* Dobradiça e base metálica */}
      <div className="relative mx-[-4.5%] h-[11px] rounded-b-[10px] rounded-t-[2px] bg-gradient-to-b from-[#D9E0E9] via-[#B4BECB] to-[#8C98A8] shadow-[0_12px_28px_-8px_rgba(3,10,24,0.55)]">
        <div className="absolute left-1/2 top-0 h-[4px] w-[14%] -translate-x-1/2 rounded-b-[4px] bg-[#6E7A8A]/70" />
      </div>
    </div>
  );
}

export function TabletFrame({ children, className }: FrameProps) {
  return (
    <div
      className={cn(
        "relative select-none rounded-[18px] border border-[#454E5E] bg-[#141922] p-[4.2%] shadow-[0_24px_50px_-16px_rgba(3,10,24,0.65)]",
        className
      )}
    >
      <div className="absolute left-1/2 top-[1.8%] h-1 w-1 -translate-x-1/2 rounded-full bg-[#2E3646]" />
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[8px] bg-white ring-1 ring-black/40">
        {children}
      </div>
    </div>
  );
}

export function PhoneFrame({ children, className }: FrameProps) {
  return (
    <div
      className={cn(
        "relative select-none rounded-[24px] border border-[#4A5364] bg-[#11161F] p-[5.2%] shadow-[0_22px_48px_-14px_rgba(3,10,24,0.7)]",
        className
      )}
    >
      {/* Recorte superior da câmera */}
      <div className="absolute left-1/2 top-[3.4%] z-20 h-[10px] w-[30%] -translate-x-1/2 rounded-full bg-[#090C12]" />
      <div className="relative aspect-[9/19.2] w-full overflow-hidden rounded-[17px] bg-white ring-1 ring-black/40">
        {children}
      </div>
      {/* Indicador inferior discreto */}
      <div className="absolute bottom-[2.2%] left-1/2 h-[2px] w-[34%] -translate-x-1/2 rounded-full bg-white/25" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Prévias em miniatura dos sites (computador e celular)                      */
/* -------------------------------------------------------------------------- */

export function ProjectDesktopPreview({ slug }: { slug: DemoSlug }) {
  if (slug === "clinica-prime") {
    return (
      <div className="flex h-full w-full flex-col bg-[#F9FBFD] text-[#17324D]">
        {/* Barra superior */}
        <div className="flex items-center justify-between border-b border-[#E3EAF2] bg-white px-[5%] py-[2.8%]">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#1E4E79]" />
            <span className="font-[family-name:var(--font-display)] text-[9px] font-bold tracking-[0.14em] uppercase sm:text-[10px]">
              Clínica Prime
            </span>
          </div>
          <div className="hidden items-center gap-3 text-[7px] font-medium text-[#52657A] sm:flex">
            <span>Especialidades</span>
            <span>A Clínica</span>
            <span>Equipe</span>
            <span className="bg-[#1E4E79] px-2 py-0.5 text-white">Agendar</span>
          </div>
        </div>
        {/* Abertura em duas colunas */}
        <div className="grid flex-1 grid-cols-12 overflow-hidden">
          <div className="col-span-6 flex flex-col justify-center px-[9%] py-[6%]">
            <span className="text-[6px] font-semibold uppercase tracking-[0.22em] text-[#1E4E79]/75 sm:text-[7px]">
              Odontologia de Precisão
            </span>
            <p className="mt-1.5 font-[family-name:var(--font-display)] text-[12px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#102A43] sm:text-[15px] md:text-[17px]">
              Cuidado clínico e estética em equilíbrio.
            </p>
            <p className="mt-1.5 line-clamp-2 text-[6.5px] leading-relaxed text-[#52657A] sm:text-[7.5px]">
              Atendimento individualizado em ambiente sereno, com planejamento digital e rigor técnico.
            </p>
            <div className="mt-3 flex items-center gap-1.5">
              <span className="bg-[#1E4E79] px-2.5 py-1 text-[6px] font-semibold uppercase tracking-[0.14em] text-white sm:text-[6.5px]">
                Agendar avaliação
              </span>
              <span className="border border-[#CBD6E2] px-2 py-1 text-[6px] font-medium text-[#17324D] sm:text-[6.5px]">
                Especialidades
              </span>
            </div>
          </div>
          <div className="relative col-span-6 h-full overflow-hidden">
            <img
              src={MEDIA.clinica.hero}
              alt="Prévia visual do conceito Clínica Prime"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F9FBFD]/35 to-transparent" />
          </div>
        </div>
        {/* Faixa inferior */}
        <div className="grid grid-cols-3 divide-x divide-[#E3EAF2] border-t border-[#E3EAF2] bg-white px-[5%] py-[2.5%] text-[6.5px] text-[#52657A]">
          <div className="pr-2">
            <span className="block font-semibold text-[#102A43]">Reabilitação Oral</span>
            <span className="hidden sm:block text-[5.8px]">Planejamento funcional</span>
          </div>
          <div className="px-2">
            <span className="block font-semibold text-[#102A43]">Estética Dental</span>
            <span className="hidden sm:block text-[5.8px]">Naturalidade e harmonia</span>
          </div>
          <div className="pl-2">
            <span className="block font-semibold text-[#102A43]">Implantodontia</span>
            <span className="hidden sm:block text-[5.8px]">Tecnologia e precisão</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "horizon-imoveis") {
    return (
      <div className="relative flex h-full w-full flex-col bg-[#16181B] text-white">
        <img
          src={MEDIA.horizon.hero}
          alt="Prévia visual do conceito Horizon Imóveis"
          className="absolute inset-0 h-full w-full object-cover opacity-85"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111316]/90 via-[#111316]/35 to-[#111316]/55" />
        {/* Barra superior */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/15 px-[5%] py-[2.8%]">
          <span className="font-[family-name:var(--font-display)] text-[9px] font-semibold uppercase tracking-[0.28em] sm:text-[10px]">
            Horizon
          </span>
          <div className="hidden items-center gap-3 text-[6.5px] uppercase tracking-[0.16em] text-white/80 sm:flex">
            <span>Imóveis</span>
            <span>Sobre</span>
            <span>Serviços</span>
            <span className="border border-white/40 px-2 py-0.5 text-white">Contato</span>
          </div>
        </div>
        {/* Conteúdo de abertura */}
        <div className="relative z-10 mt-auto flex flex-col justify-end px-[6%] pb-[6%]">
          <span className="text-[6px] uppercase tracking-[0.26em] text-white/75 sm:text-[7px]">
            Curadoria Imobiliária Contemporânea
          </span>
          <p className="mt-1 max-w-[78%] font-[family-name:var(--font-display)] text-[13px] font-medium leading-[1.12] tracking-[-0.02em] sm:text-[17px] md:text-[19px]">
            Arquitetura pensada para viver com amplitude.
          </p>
          <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-2.5 text-[6px] text-white/80 sm:text-[6.5px]">
            <div className="flex items-center gap-4">
              <span>Residências</span>
              <span>Coberturas</span>
              <span>Apartamentos</span>
            </div>
            <span className="bg-white px-2.5 py-1 font-semibold uppercase tracking-[0.14em] text-[#16181B]">
              Explorar seleção
            </span>
          </div>
        </div>
      </div>
    );
  }

  // vertice-engenharia
  return (
    <div className="flex h-full w-full flex-col bg-[#F5F7FA] text-[#1A2430]">
      <div className="flex items-center justify-between bg-[#141E2B] px-[5%] py-[2.8%] text-white">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 border border-white/80" />
          <span className="font-[family-name:var(--font-display)] text-[9px] font-bold uppercase tracking-[0.18em] sm:text-[10px]">
            Vértice
          </span>
        </div>
        <div className="hidden items-center gap-3 text-[6.5px] uppercase tracking-[0.15em] text-white/75 sm:flex">
          <span>Institucional</span>
          <span>Serviços</span>
          <span>Projetos</span>
          <span className="bg-white px-2 py-0.5 font-semibold text-[#141E2B]">Contato</span>
        </div>
      </div>
      <div className="grid flex-1 grid-cols-12 overflow-hidden bg-[#141E2B]">
        <div className="col-span-5 flex flex-col justify-between p-[8%] text-white">
          <span className="text-[6px] uppercase tracking-[0.24em] text-[#C4CEDB] sm:text-[6.5px]">
            Engenharia e Construção
          </span>
          <div>
            <p className="font-[family-name:var(--font-display)] text-[12px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[15px] md:text-[17px]">
              Rigor técnico em cada estrutura.
            </p>
            <span className="mt-2.5 inline-block border border-white/40 px-2.5 py-1 text-[6px] uppercase tracking-[0.16em] text-white">
              Ver atuação
            </span>
          </div>
          <div className="flex items-center gap-2 text-[5.8px] uppercase tracking-[0.16em] text-white/55">
            <span className="h-px w-4 bg-white/40" />
            <span>Projeto Conceitual</span>
          </div>
        </div>
        <div className="relative col-span-7 h-full overflow-hidden">
          <img
            src={MEDIA.vertice.hero}
            alt="Prévia visual do conceito Vértice Engenharia"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#141E2B]/15" />
          <div className="absolute bottom-2 right-2 border border-white/40 bg-[#141E2B]/75 px-2 py-1 text-[5.8px] uppercase tracking-[0.18em] text-white">
            Obras Corporativas
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectMobilePreview({ slug }: { slug: DemoSlug }) {
  if (slug === "clinica-prime") {
    return (
      <div className="flex h-full w-full flex-col bg-white pt-[14%] text-[#102A43]">
        <div className="flex items-center justify-between px-3 pb-2 border-b border-[#E3EAF2]">
          <span className="font-[family-name:var(--font-display)] text-[6.5px] font-bold uppercase tracking-[0.14em]">
            Clínica Prime
          </span>
          <span className="h-1.5 w-3 border-y border-[#1E4E79]" />
        </div>
        <div className="relative h-[44%] w-full overflow-hidden">
          <img
            src={MEDIA.clinica.interior}
            alt="Versão móvel Clínica Prime"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="flex flex-1 flex-col justify-between p-3">
          <div>
            <span className="text-[5px] font-semibold uppercase tracking-[0.2em] text-[#1E4E79]">
              Odontologia
            </span>
            <p className="mt-1 font-[family-name:var(--font-display)] text-[9px] font-semibold leading-tight">
              Excelência clínica e acolhimento.
            </p>
            <div className="mt-2 space-y-1">
              <div className="h-1 w-full bg-[#E3EAF2]" />
              <div className="h-1 w-4/5 bg-[#E3EAF2]" />
            </div>
          </div>
          <span className="block bg-[#1E4E79] py-1.5 text-center text-[5.5px] font-semibold uppercase tracking-[0.16em] text-white">
            Agendar
          </span>
        </div>
      </div>
    );
  }

  if (slug === "horizon-imoveis") {
    return (
      <div className="flex h-full w-full flex-col bg-[#F7F6F3] pt-[14%] text-[#1A1C1E]">
        <div className="flex items-center justify-between px-3 pb-2">
          <span className="font-[family-name:var(--font-display)] text-[6.5px] font-semibold uppercase tracking-[0.24em]">
            Horizon
          </span>
          <span className="h-1.5 w-3 border-y border-[#1A1C1E]" />
        </div>
        <div className="relative mx-2.5 h-[48%] overflow-hidden">
          <img
            src={MEDIA.horizon.living2}
            alt="Versão móvel Horizon Imóveis"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <span className="absolute bottom-1.5 left-1.5 bg-white/95 px-1.5 py-0.5 text-[4.8px] font-semibold uppercase tracking-[0.14em] text-[#1A1C1E]">
            Destaque
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-between p-3">
          <div>
            <p className="font-[family-name:var(--font-display)] text-[8.5px] font-semibold leading-tight">
              Residência Jardim Alto
            </p>
            <p className="mt-0.5 text-[5.5px] text-[#5C6268]">340 m² · 4 suítes · Ilustrativo</p>
            <div className="mt-2 h-px w-full bg-[#DDD9D2]" />
          </div>
          <span className="block bg-[#1A1C1E] py-1.5 text-center text-[5.5px] font-semibold uppercase tracking-[0.16em] text-white">
            Ver detalhes
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col bg-[#141E2B] pt-[14%] text-white">
      <div className="flex items-center justify-between border-b border-white/15 px-3 pb-2">
        <span className="font-[family-name:var(--font-display)] text-[6.5px] font-bold uppercase tracking-[0.2em]">
          Vértice
        </span>
        <span className="h-1.5 w-3 border-y border-white/80" />
      </div>
      <div className="relative h-[46%] w-full overflow-hidden">
        <img
          src={MEDIA.vertice.facade}
          alt="Versão móvel Vértice Engenharia"
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141E2B] via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col justify-between p-3">
        <div>
          <span className="text-[4.8px] uppercase tracking-[0.2em] text-[#C4CEDB]">
            Engenharia
          </span>
          <p className="mt-1 font-[family-name:var(--font-display)] text-[8.5px] font-semibold leading-tight">
            Precisão construtiva e gestão.
          </p>
        </div>
        <span className="block border border-white/40 py-1.5 text-center text-[5.5px] font-semibold uppercase tracking-[0.16em] text-white">
          Projetos
        </span>
      </div>
    </div>
  );
}

export function ProjectTabletPreview() {
  return (
    <div className="flex h-full w-full flex-col bg-[#F9FBFD] text-[#102A43]">
      <div className="flex items-center justify-between border-b border-[#E3EAF2] bg-white px-3.5 py-2.5">
        <span className="font-[family-name:var(--font-display)] text-[7px] font-bold uppercase tracking-[0.14em]">
          Clínica Prime
        </span>
        <span className="bg-[#1E4E79] px-1.5 py-0.5 text-[5px] font-semibold uppercase tracking-[0.12em] text-white">
          Agendar
        </span>
      </div>
      <div className="relative h-[46%] w-full overflow-hidden">
        <img
          src={MEDIA.clinica.hero}
          alt="Prévia em tablet do conceito Clínica Prime"
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-3.5">
        <div>
          <span className="text-[5.5px] font-semibold uppercase tracking-[0.2em] text-[#1E4E79]">
            Especialidades
          </span>
          <p className="mt-1 font-[family-name:var(--font-display)] text-[10px] font-semibold leading-snug">
            Odontologia integrada com padrão de excelência.
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            <div className="border border-[#E3EAF2] bg-white p-1.5">
              <div className="text-[5.5px] font-semibold text-[#102A43]">Estética</div>
              <div className="mt-1 h-0.5 w-8 bg-[#1E4E79]/40" />
            </div>
            <div className="border border-[#E3EAF2] bg-white p-1.5">
              <div className="text-[5.5px] font-semibold text-[#102A43]">Implantes</div>
              <div className="mt-1 h-0.5 w-8 bg-[#1E4E79]/40" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#E3EAF2] pt-2 text-[5px] uppercase tracking-[0.16em] text-[#52657A]">
          <span>Demonstração</span>
          <span>01</span>
        </div>
      </div>
    </div>
  );
}
