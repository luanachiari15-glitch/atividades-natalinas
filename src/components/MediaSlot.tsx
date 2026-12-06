import { useEffect, useRef, useState } from "react";
import { ImageIcon, Palette, Gift, Sparkles, MessageCircle, User } from "lucide-react";
import type { ImageItem } from "../config";

type PlaceholderTone =
  | "festive"
  | "warm"
  | "mint"
  | "sketch"
  | "gold"
  | "chat"
  | "portrait"
  | "pack";

interface MediaSlotProps {
  item: ImageItem;
  tone?: PlaceholderTone;
  eager?: boolean;
  compact?: boolean;
  className?: string;
  badgeText?: string;
  imgPosition?: "center" | "top";
  onImageLoad?: () => void;
}

const TONE_STYLES: Record<
  PlaceholderTone,
  { bg: string; border: string; iconBg: string; text: string; sub: string }
> = {
  festive: {
    bg: "linear-gradient(155deg, #B91C1C 0%, #E63946 58%, #991B1B 100%)",
    border: "rgba(255,255,255,0.22)",
    iconBg: "rgba(255,255,255,0.18)",
    text: "#FFFFFF",
    sub: "rgba(255,255,255,0.84)",
  },
  warm: {
    bg: "linear-gradient(145deg, #FFF1F2 0%, #FFE4E6 55%, #FFEDD5 100%)",
    border: "#FECDD3",
    iconBg: "#FFFFFF",
    text: "#881337",
    sub: "#9F1239",
  },
  mint: {
    bg: "linear-gradient(145deg, #ECFDF5 0%, #D1FAE5 60%, #FEF3C7 100%)",
    border: "#A7F3D0",
    iconBg: "#FFFFFF",
    text: "#065F46",
    sub: "#047857",
  },
  sketch: {
    bg: "linear-gradient(145deg, #FFFBEB 0%, #FEF2F2 100%)",
    border: "#FECACA",
    iconBg: "#FFFFFF",
    text: "#7F1D1D",
    sub: "#991B1B",
  },
  gold: {
    bg: "linear-gradient(145deg, #FEF3C7 0%, #FDE68A 100%)",
    border: "#F5B942",
    iconBg: "rgba(255,255,255,0.85)",
    text: "#78350F",
    sub: "#92400E",
  },
  chat: {
    bg: "linear-gradient(150deg, #F8FAFC 0%, #FFF1F2 100%)",
    border: "#E2E8F0",
    iconBg: "#FFFFFF",
    text: "#334155",
    sub: "#64748B",
  },
  portrait: {
    bg: "linear-gradient(155deg, #FFE4E6 0%, #FEF3C7 55%, #FDE68A 100%)",
    border: "#FECDD3",
    iconBg: "rgba(255,255,255,0.88)",
    text: "#7F1D1D",
    sub: "#991B1B",
  },
  pack: {
    bg: "linear-gradient(145deg, #16A34A 0%, #15803D 45%, #B91C1C 100%)",
    border: "rgba(255,255,255,0.25)",
    iconBg: "rgba(255,255,255,0.2)",
    text: "#FFFFFF",
    sub: "rgba(255,255,255,0.88)",
  },
};

function renderToneIcon(tone: PlaceholderTone, isDark: boolean) {
  const colorClass = isDark ? "text-white" : "text-[#C1121F]";
  switch (tone) {
    case "festive":
    case "sketch":
      return <Palette className={`w-6 h-6 ${colorClass}`} aria-hidden="true" />;
    case "gold":
      return <Gift className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
    case "pack":
      return <Sparkles className={`w-6 h-6 ${colorClass}`} aria-hidden="true" />;
    case "chat":
      return <MessageCircle className="w-6 h-6 text-[#16A34A]" aria-hidden="true" />;
    case "portrait":
      return <User className={`w-7 h-7 ${colorClass}`} aria-hidden="true" />;
    default:
      return <ImageIcon className={`w-6 h-6 ${colorClass}`} aria-hidden="true" />;
  }
}

/**
 * Renderiza a imagem WebP configurada em CONFIG (com lazy-load por padrão)
 * ou um placeholder colorido com a legenda exata do que vai ali.
 */
export function MediaSlot({
  item,
  tone = "warm",
  eager = false,
  compact = false,
  className = "",
  badgeText,
  imgPosition = "center",
  onImageLoad,
}: MediaSlotProps) {
  const [imgError, setImgError] = useState(false);
  const [loaded, setLoaded] = useState(eager);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const hasRealImage = Boolean(item.src && item.src.trim().length > 0 && !imgError);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
      onImageLoad?.();
    }
  }, [item.src, onImageLoad]);

  if (hasRealImage) {
    return (
      <div className={`relative overflow-hidden bg-[#FFF5F5] ${className}`}>
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#FFF1F2] via-[#FFE4E8] to-[#FFF5F5] animate-pulse"
          />
        )}
        <img
          ref={imgRef}
          src={item.src}
          alt={item.legenda}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={eager ? "high" : "low"}
          referrerPolicy="no-referrer"
          onLoad={() => {
            setLoaded(true);
            onImageLoad?.();
          }}
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover block select-none transition-opacity duration-200 ${
            loaded ? "opacity-100" : "opacity-0"
          } ${imgPosition === "top" ? "object-top" : "object-center"}`}
          draggable={false}
        />
      </div>
    );
  }

  const palette = TONE_STYLES[tone];
  const isDark = tone === "festive" || tone === "pack";

  return (
    <div
      role="img"
      aria-label={item.legenda}
      style={{
        background: palette.bg,
        borderColor: palette.border,
      }}
      className={`relative overflow-hidden border flex flex-col items-center justify-center text-center select-none ${
        compact ? "p-2.5 gap-1.5" : "p-5 gap-3"
      } ${className}`}
    >
      {/* Padrão decorativo sutil de bolinhas no fundo do placeholder */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: `radial-gradient(${isDark ? "#FFFFFF" : "#C1121F"} 1px, transparent 1px)`,
          backgroundSize: compact ? "12px 12px" : "18px 18px",
        }}
      />

      {badgeText && !compact && (
        <span
          className="relative z-10 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full"
          style={{
            backgroundColor: isDark ? "rgba(255,255,255,0.2)" : "rgba(193,18,31,0.1)",
            color: palette.text,
          }}
        >
          {badgeText}
        </span>
      )}

      <div
        className={`relative z-10 rounded-2xl flex items-center justify-center shadow-sm ${
          compact ? "w-9 h-9" : "w-14 h-14"
        }`}
        style={{ backgroundColor: palette.iconBg }}
      >
        {renderToneIcon(tone, isDark)}
      </div>

      <p
        className={`relative z-10 font-display font-semibold leading-snug ${
          compact ? "text-[11px] line-clamp-3" : "text-sm sm:text-base max-w-[260px]"
        }`}
        style={{ color: palette.text }}
      >
        {item.legenda}
      </p>

      {!compact && (
        <span
          className="relative z-10 text-[11px] font-medium opacity-80"
          style={{ color: palette.sub }}
        >
          Troque a imagem em CONFIG.imagens
        </span>
      )}
    </div>
  );
}
