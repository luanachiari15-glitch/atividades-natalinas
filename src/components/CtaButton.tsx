import type { ReactNode } from "react";

interface CtaButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "green" | "orange" | "outline";
  className?: string;
  ariaLabel?: string;
}

/**
 * Botão principal padrão da identidade visual:
 * - Verde: degradê #22C55E -> #16A34A, pílula, maiúsculas, peso 800, min-h 56px, brilho verde.
 * - Laranja (Roleta): degradê #F59E0B -> #EA580C.
 * - Contorno (Kit Simples): borda discreta sobre fundo creme.
 */
export function CtaButton({
  children,
  onClick,
  href,
  variant = "green",
  className = "",
  ariaLabel,
}: CtaButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 w-full min-h-[56px] px-6 py-3.5 rounded-full font-extrabold uppercase tracking-wide text-[14px] sm:text-[15px] leading-tight text-center transition-transform duration-150 active:scale-[0.98] cursor-pointer select-none";

  const variants: Record<typeof variant, string> = {
    green: "bg-green-cta text-white",
    orange: "bg-orange-cta text-white",
    outline:
      "bg-white text-[#2A1D21] border-2 border-[#D6C7C1] hover:border-[#C1121F] hover:text-[#C1121F] font-bold shadow-sm",
  };

  const combined = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} aria-label={ariaLabel} className={combined}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} aria-label={ariaLabel} className={combined}>
      {children}
    </button>
  );
}
