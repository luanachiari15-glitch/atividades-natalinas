import { useEffect, useRef, useState } from "react";
import type { ImageItem } from "../config";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { MediaSlot } from "./MediaSlot";

interface HeroCarouselProps {
  slides: ImageItem[];
  compact?: boolean;
  showCaption?: boolean;
  captionText?: string;
}

const SLIDE_TONES = ["festive", "warm", "gold", "mint"] as const;

/**
 * Card vertical 4:5 com cantos de 24px e brilho vermelho,
 * troca automática a cada 3 segundos, swipe no celular e pontinhos de navegação.
 */
export function HeroCarousel({
  slides,
  compact = false,
  showCaption = false,
  captionText = "Arraste para o lado e veja o que você recebe.",
}: HeroCarouselProps) {
  const safeSlides = slides.length > 0 ? slides : [{ src: "", legenda: "Mockup do Livro de Colorir" }];
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  useEffect(() => {
    if (reducedMotion || isPaused || safeSlides.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % safeSlides.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [reducedMotion, isPaused, safeSlides.length]);

  const goPrev = () => {
    setActive((prev) => (prev - 1 + safeSlides.length) % safeSlides.length);
  };

  const goNext = () => {
    setActive((prev) => (prev + 1) % safeSlides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
    setIsPaused(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null) {
      if (touchDeltaX.current < -38) {
        goNext();
      } else if (touchDeltaX.current > 38) {
        goPrev();
      }
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
    setIsPaused(false);
  };

  return (
    <div className={`w-full mx-auto ${compact ? "max-w-[230px]" : "max-w-[310px] sm:max-w-[335px]"}`}>
      <div
        className="relative aspect-[3/4] w-full overflow-hidden hero-card-glow border-[3px] border-white bg-white touch-pan-y select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Prévia do material Natal Encantado"
      >
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(-${active * 100}%, 0, 0)`,
          }}
        >
          {safeSlides.map((slide, idx) => (
            <div key={idx} className="w-full h-full shrink-0">
              <MediaSlot
                item={slide}
                tone={SLIDE_TONES[idx % SLIDE_TONES.length]}
                eager={idx === 0 && !compact}
                compact={compact}
                badgeText={`Slide ${idx + 1} de ${safeSlides.length}`}
                className="w-full h-full rounded-[20px]"
              />
            </div>
          ))}
        </div>

        {/* Pontinhos de navegação na base do card */}
        {safeSlides.length > 1 && (
          <div
            className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/35 backdrop-blur-sm"
            role="tablist"
            aria-label="Navegação de slides"
          >
            {safeSlides.map((_, idx) => {
              const isCurrent = idx === active;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Ver imagem ${idx + 1} de ${safeSlides.length}`}
                  onClick={() => setActive(idx)}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    isCurrent ? "w-5 bg-white" : "w-2 bg-white/55 hover:bg-white/80"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {showCaption && (
        <p className="mt-2.5 text-center text-xs text-[#6B5E62] font-medium">
          {captionText}
        </p>
      )}
    </div>
  );
}
