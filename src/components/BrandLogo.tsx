import { cn } from "@/utils/cn";

type BrandVariant = "light" | "dark";
type BrandSize = "sm" | "md" | "lg";

interface BrandLogoProps {
  variant?: BrandVariant;
  layout?: "horizontal" | "stacked";
  size?: BrandSize;
  className?: string;
}

const LOGO_SIZE: Record<BrandSize, string> = {
  sm: "w-24",
  md: "w-32 sm:w-36",
  lg: "w-44 sm:w-48",
};

/**
 * Usa o arquivo original fornecido pelo cliente, sem redesenhar ou reinterpretar
 * a identidade visual. O fundo branco faz parte do arquivo recebido e mantém
 * a marca legível também sobre as áreas azul-marinho e grafite do site.
 */
export function BrandLogo({
  variant = "light",
  layout = "horizontal",
  size = "md",
  className,
}: BrandLogoProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden bg-white",
        "p-1",
        LOGO_SIZE[size],
        className
      )}
      aria-label="DR. MARKETING"
      data-brand-layout={layout}
      data-brand-variant={variant}
    >
      <img
        src="/images/dr-marketing-logo.png"
        alt="DR. MARKETING — logotipo oficial"
        className="block h-auto w-full object-contain"
        loading="eager"
        draggable={false}
      />
    </span>
  );
}
