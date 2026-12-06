/**
 * Ícones natalinos sutis (~8% de opacidade) espalhados nas laterais do fundo claro
 * (árvore de Natal, boneco de neve e caneca quente), conforme identidade visual.
 */
function TreeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M32 6L18 24H25L14 39H23L11 52H53L41 39H50L39 24H46L32 6Z" fill="#16A34A" />
      <rect x="27" y="52" width="10" height="8" rx="2" fill="#8B5A2B" />
      <circle cx="32" cy="18" r="2.5" fill="#E63946" />
      <circle cx="26" cy="32" r="2.5" fill="#F5B942" />
      <circle cx="38" cy="34" r="2.5" fill="#E63946" />
      <circle cx="24" cy="45" r="2.5" fill="#E63946" />
      <circle cx="40" cy="46" r="2.5" fill="#F5B942" />
    </svg>
  );
}

function SnowmanIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="44" r="14" fill="#64748B" />
      <circle cx="32" cy="24" r="10" fill="#64748B" />
      <rect x="22" y="10" width="20" height="4" rx="2" fill="#1F171A" />
      <rect x="25" y="4" width="14" height="8" rx="2" fill="#1F171A" />
      <rect x="23" y="31" width="18" height="4" rx="2" fill="#E63946" />
      <polygon points="32,23 41,25 32,27" fill="#F59E0B" />
    </svg>
  );
}

function MugIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="14" y="22" width="30" height="30" rx="6" fill="#C1121F" />
      <path
        d="M44 28H49C52.3 28 55 30.7 55 34V38C55 41.3 52.3 44 49 44H44"
        stroke="#C1121F"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M24 14C24 11 26 10 26 7" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      <path d="M33 15C33 12 35 11 35 8" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function FestiveSideIcons() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <TreeIcon className="absolute top-6 left-2 md:left-12 lg:left-20 w-11 h-11 md:w-16 md:h-16 opacity-[0.08] -rotate-6" />
      <MugIcon className="absolute top-28 right-2 md:right-12 lg:right-24 w-11 h-11 md:w-16 md:h-16 opacity-[0.08] rotate-12" />
      <SnowmanIcon className="absolute top-[46%] left-1 md:left-16 lg:left-28 w-12 h-12 md:w-16 md:h-16 opacity-[0.08] rotate-6" />
      <TreeIcon className="absolute bottom-24 right-2 md:right-14 lg:right-24 w-12 h-12 md:w-16 md:h-16 opacity-[0.08] -rotate-12" />
      <MugIcon className="absolute bottom-6 left-3 md:left-16 lg:left-28 w-10 h-10 md:w-14 md:h-14 opacity-[0.08] rotate-6" />
    </div>
  );
}
