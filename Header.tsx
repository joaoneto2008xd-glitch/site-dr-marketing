import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/data/agencyData";
import { BrandLogo } from "@/components/BrandLogo";
import { cn } from "@/utils/cn";

interface HeaderProps {
  onNavigateSection?: (href: string) => void;
}

export function Header({ onNavigateSection }: HeaderProps) {
  const [pastHero, setPastHero] = useState(false);
  const [scrolledSlightly, setScrolledSlightly] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#inicio");

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolledSlightly(y > 24);

      const hero = document.getElementById("inicio");
      if (hero) {
        const heroBottom = hero.offsetTop + hero.offsetHeight;
        setPastHero(y >= heroBottom - 88);
      } else {
        setPastHero(y > 120);
      }

      // Acompanhamento da seção ativa
      const sections = NAV_LINKS.map((item) => item.href.slice(1));
      const probe = y + 160;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= probe) {
          setActiveHref(`#${sections[i]}`);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigateSection) {
      onNavigateSection(href);
    } else {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isLightSurface = pastHero || mobileOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        isLightSurface
          ? "on-light bg-white/95 backdrop-blur-md border-b border-[#D9E0E9] shadow-[0_6px_28px_-14px_rgba(10,31,68,0.16)]"
          : scrolledSlightly
            ? "bg-[#0A1F44]/85 backdrop-blur-md border-b border-[#D9E0E9]/12"
            : "bg-transparent border-b border-[#D9E0E9]/10"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a
          href="#inicio"
          onClick={(e) => handleLinkClick(e, "#inicio")}
          className="group relative z-50 inline-flex items-center py-1"
          aria-label="DR. MARKETING — Ir para o início"
        >
          <BrandLogo variant={isLightSurface ? "dark" : "light"} layout="horizontal" size="md" />
        </a>

        {/* Navegação para computador */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={cn(
                      "relative py-1.5 text-[0.8125rem] font-medium tracking-[0.02em] transition-colors duration-300",
                      isLightSurface
                        ? isActive
                          ? "text-[#0A1F44]"
                          : "text-[#343A40]/80 hover:text-[#0A1F44]"
                        : isActive
                          ? "text-white"
                          : "text-[#D9E0E9]/85 hover:text-white"
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-px origin-left transition-transform duration-300",
                        isLightSurface ? "bg-[#0A1F44]" : "bg-white",
                        isActive ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contato"
            onClick={(e) => handleLinkClick(e, "#contato")}
            className={cn(
              "inline-flex items-center gap-2 px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition-all duration-300 border",
              isLightSurface
                ? "bg-[#0A1F44] text-white border-[#0A1F44] hover:bg-[#0E2856]"
                : "bg-white text-[#0A1F44] border-white hover:bg-[#F2F4F7]"
            )}
          >
            Solicitar proposta
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </a>
        </nav>

        {/* Botão do menu móvel */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          className={cn(
            "relative z-50 inline-flex h-10 w-10 items-center justify-center border transition-colors duration-300 lg:hidden",
            isLightSurface
              ? "border-[#D9E0E9] text-[#0A1F44] hover:bg-[#F2F4F7]"
              : "border-[#D9E0E9]/25 text-white hover:bg-white/10"
          )}
        >
          {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
        </button>
      </div>

      {/* Painel do menu móvel */}
      <div
        id="mobile-navigation"
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-400 bg-white border-t border-[#D9E0E9]",
          mobileOpen ? "max-h-[calc(100vh-5rem)] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        )}
      >
        <nav aria-label="Navegação móvel" className="mx-auto max-w-7xl px-6 py-8">
          <ul className="divide-y divide-[#D9E0E9]/70">
            {NAV_LINKS.map((item, idx) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="flex items-center justify-between py-4 text-base font-medium text-[#0A1F44] transition-colors hover:text-[#343A40]"
                >
                  <span className="flex items-center gap-4">
                    <span className="text-[0.68rem] font-semibold tabular-nums tracking-[0.2em] text-[#343A40]/50">
                      0{idx + 1}
                    </span>
                    <span className="font-[family-name:var(--font-display)]">{item.label}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#0A1F44]/50" strokeWidth={1.6} />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <a
              href="#contato"
              onClick={(e) => handleLinkClick(e, "#contato")}
              className="flex w-full items-center justify-center gap-2 bg-[#0A1F44] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#0E2856]"
            >
              Solicitar proposta
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
