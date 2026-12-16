import { useCallback, useEffect, useState } from "react";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { DemoBanner } from "@/components/DemoBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { InstitutionalSection } from "@/components/InstitutionalSection";
import { MethodologySection } from "@/components/MethodologySection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { PORTFOLIO_PROJECTS, type DemoSlug } from "@/data/agencyData";
import { ClinicaPrimeDemo } from "@/demos/ClinicaPrimeDemo";
import { HorizonImoveisDemo } from "@/demos/HorizonImoveisDemo";
import { VerticeEngenhariaDemo } from "@/demos/VerticeEngenhariaDemo";

const DEFAULT_TITLE = "DR. MARKETING — Estratégia, Desenvolvimento Digital e Comunicação";

function parseDemoFromHash(hash: string): DemoSlug | null {
  const match = hash.match(/^#\/projeto\/([a-z0-9-]+)$/i);
  if (!match) return null;
  const slug = match[1] as DemoSlug;
  return PORTFOLIO_PROJECTS.some((p) => p.slug === slug) ? slug : null;
}

export function App() {
  const [activeDemo, setActiveDemo] = useState<DemoSlug | null>(() =>
    typeof window !== "undefined" ? parseDemoFromHash(window.location.hash) : null
  );
  const [preselectedService, setPreselectedService] = useState<string>("");

  // Sincroniza com a navegação de voltar e avançar do navegador
  useEffect(() => {
    const onHashChange = () => {
      const next = parseDemoFromHash(window.location.hash);
      setActiveDemo(next);
      if (next) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onHashChange);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onHashChange);
    };
  }, []);

  // Atualiza o título da página para SEO e clareza de contexto
  useEffect(() => {
    if (activeDemo) {
      const project = PORTFOLIO_PROJECTS.find((p) => p.slug === activeDemo);
      document.title = project
        ? `${project.name} (Demonstração Conceitual) — DR. MARKETING`
        : DEFAULT_TITLE;
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [activeDemo]);

  const scrollToSection = useCallback((href: string) => {
    const id = href.replace(/^#/, "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleOpenDemo = useCallback((slug: DemoSlug) => {
    window.location.hash = `/projeto/${slug}`;
    setActiveDemo(slug);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleReturnToMain = useCallback((targetSection?: string) => {
    setActiveDemo(null);
    // Limpa o marcador da URL de volta à raiz sem recarregar a página
    window.history.pushState(null, "", targetSection ? targetSection : window.location.pathname);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (targetSection) {
          const el = document.getElementById(targetSection.replace(/^#/, ""));
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      scrollToSection("#contato");
    },
    [scrollToSection]
  );

  // Páginas demonstrativas conceituais independentes e navegáveis do portfólio
  if (activeDemo) {
    return (
      <div className="min-h-screen">
        <DemoBanner
          activeSlug={activeDemo}
          onBackToPortfolio={() => handleReturnToMain("#portfolio")}
          onSwitchDemo={handleOpenDemo}
          onRequestProposal={() => handleReturnToMain("#contato")}
        />
        <main>
          {activeDemo === "clinica-prime" && <ClinicaPrimeDemo />}
          {activeDemo === "horizon-imoveis" && <HorizonImoveisDemo />}
          {activeDemo === "vertice-engenharia" && <VerticeEngenhariaDemo />}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#343A40]">
      {/* Atalho acessível para o conteúdo principal */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-wider focus:text-[#0A1F44] focus:shadow-lg"
      >
        Pular para o conteúdo principal
      </a>

      <Header onNavigateSection={scrollToSection} />

      <main id="conteudo-principal">
        {/* 01 — Apresentação principal (Azul-marinho #0A1F44) */}
        <HeroSection onNavigateSection={scrollToSection} />

        {/* 02 — Apresentação institucional (Branco #FFFFFF) */}
        <InstitutionalSection />

        {/* 03 — Soluções (Azul-marinho #0A1F44) */}
        <SolutionsSection onSelectService={handleSelectService} />

        {/* 04 — Portfólio (Branco #FFFFFF) */}
        <PortfolioSection onOpenDemo={handleOpenDemo} />

        {/* 05 — Metodologia (Azul-marinho #0A1F44) */}
        <MethodologySection />

        {/* 06 — Sobre a agência (Branco #FFFFFF) */}
        <AboutSection />

        {/* 07 — Contato e conversão (Azul-marinho #0A1F44) */}
        <ContactSection preselectedService={preselectedService} />
      </main>

      {/* 08 — Rodapé (Grafite #343A40) */}
      <Footer onNavigateSection={scrollToSection} onSelectService={handleSelectService} />
    </div>
  );
}

export default App;
