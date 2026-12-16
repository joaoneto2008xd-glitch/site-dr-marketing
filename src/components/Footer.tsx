import { ArrowUpRight, MessageCircle } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import { buildWhatsappUrl, siteConfig } from "@/config/siteConfig";
import { NAV_LINKS, SERVICES } from "@/data/agencyData";
import { BrandLogo } from "@/components/BrandLogo";

interface FooterProps {
  onNavigateSection: (href: string) => void;
  onSelectService: (serviceTitle: string) => void;
}

export function Footer({ onNavigateSection, onSelectService }: FooterProps) {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsappUrl();

  return (
    <footer className="relative border-t border-[#D9E0E9]/15 bg-[#343A40] text-[#D9E0E9]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Marca e descrição institucional */}
          <div className="lg:col-span-4">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection("#inicio");
              }}
              aria-label="DR. MARKETING — Voltar ao topo"
            >
              <BrandLogo variant="light" layout="stacked" size="lg" />
            </a>
            <p className="mt-6 max-w-xs text-sm leading-[1.75] text-[#D9E0E9]/85">
              Agência de marketing, desenvolvimento digital e planejamento estratégico dedicada a
              construir presenças digitais sólidas, coerentes e profissionais.
            </p>
          </div>

          {/* Navegação */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white">
              Navegação
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(item.href);
                    }}
                    className="text-sm text-[#D9E0E9]/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Serviços */}
          <div className="lg:col-span-3">
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white">
              Serviços
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="cursor-pointer text-left text-sm text-[#D9E0E9]/80 transition-colors hover:text-white"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Canais */}
          <div className="lg:col-span-2">
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white">
              Canais
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                {siteConfig.hasInstagram ? (
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#D9E0E9]/85 transition-colors hover:text-white"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                ) : (
                  <span
                    className="inline-flex items-center gap-2 text-[#D9E0E9]/50"
                    title="Configure VITE_INSTAGRAM_URL para ativar o endereço"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    <span>Instagram</span>
                  </span>
                )}
              </li>
              <li>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#D9E0E9]/85 transition-colors hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                ) : (
                  <span
                    className="inline-flex items-center gap-2 text-[#D9E0E9]/50"
                    title="Configure VITE_WHATSAPP_NUMBER para ativar o endereço"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                    <span>WhatsApp</span>
                  </span>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#D9E0E9]/15 pt-8 text-xs text-[#D9E0E9]/65 sm:flex-row sm:items-center">
          <p>© {year} DR. MARKETING. Todos os direitos reservados.</p>
          <p className="uppercase tracking-[0.2em] text-[#D9E0E9]/50">
            Estratégia · Tecnologia · Comunicação
          </p>
        </div>
      </div>
    </footer>
  );
}
