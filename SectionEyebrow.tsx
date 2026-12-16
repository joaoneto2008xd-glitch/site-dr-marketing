import { cn } from "@/utils/cn";

interface SectionEyebrowProps {
  number: string;
  label: string;
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Indicador editorial de seção com numeração tabular e filete fino.
 * tone="light" -> para fundos azul-marinho (texto prata/branco).
 * tone="dark"  -> para fundos brancos (texto azul-marinho/grafite).
 */
export function SectionEyebrow({ number, label, tone = "dark", className }: SectionEyebrowProps) {
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.26em]",
        isLight ? "text-[#D9E0E9]" : "text-[#0A1F44]",
        className
      )}
    >
      <span className="tabular-nums font-semibold">{number}</span>
      <span
        aria-hidden="true"
        className={cn("h-px w-8", isLight ? "bg-[#D9E0E9]/45" : "bg-[#0A1F44]/40")}
      />
      <span className={isLight ? "text-[#D9E0E9]/85" : "text-[#343A40]/80"}>{label}</span>
    </div>
  );
}
