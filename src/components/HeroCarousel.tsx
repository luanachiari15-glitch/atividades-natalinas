import { useCallback, useEffect, useRef, useState } from "react";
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
 * Card vertical 3:4 com cantos de 24px e brilho vermelho,
 * troca automática a cada 3 segundos, swipe no celular e pontinhos de navegação.
 *
 * Mobile-first: na entrada da página carrega SOMENTE o slide 1 (hero-1.webp).
 * Os demais slides só são montados progressivamente depois que o primeiro termina,
 * garantindo LCP ultrarrápido no 4G/mobile sem disputa de banda.
 */
export function HeroCarousel({
  slides,
  compact = false,
  showCaption = false,
  captionText = "Arraste para o lado e veja o que você recebe.",
}: HeroCarouselProps) {
  const safeSlides =
    slides.length > 0 ? slides : [{ src: "", legenda: "Mockup do Livro de Colorir" }];
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [firstSlideReady, setFirstSlideReady] = useState(false);
  const [mountedSlides, setMountedSlides] = useState<Set<number>>(() => new Set([0]));
  const reducedMotion = usePrefersReducedMotion();

  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  const ensureSlideMounted = useCallback(
    (indices: number[]) => {
      setMountedSlides((prev) => {
        let changed = false;
        const next = new Set(prev);
        for (const rawIdx of indices) {
          const idx = ((rawIdx % safeSlides.length) + safeSlides.length) % safeSlides.length;
          if (!next.has(idx)) {
            next.add(idx);
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    },
    [safeSlides.length]
  );

  const handleFirstSlideLoad = useCallback(() => {
    setFirstSlideReady(true);
  }, []);

  // Fallback de segurança: libera o slide 2 após 1s caso onLoad demore
  useEffect(() => {
    if (firstSlideReady) return;
    const t = window.setTimeout(() => setFirstSlideReady(true), 1000);
    return () => window.clearTimeout(t);
  }, [firstSlideReady]);

  // Assim que o slide 1 carrega (ou quando troca de slide), pré-carrega apenas o próximo e o anterior
  useEffect(() => {
    if (!firstSlideReady && active === 0) return;
    ensureSlideMounted([active, active + 1, active - 1]);
  }, [active, firstSlideReady, ensureSlideMounted]);

  useEffect(() => {
    if (reducedMotion || isPaused || safeSlides.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % safeSlides.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [reducedMotion, isPaused, safeSlides.length]);

  const goPrev = () => {
    const target = (active - 1 + safeSlides.length) % safeSlides.length;
    ensureSlideMounted([target, target - 1]);
    setActive(target);
  };

  const goNext = () => {
    const target = (active + 1) % safeSlides.length;
    ensureSlideMounted([target, target + 1]);
    setActive(target);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
    setIsPaused(true);
    ensureSlideMounted([active + 1, active - 1]);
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
    <div
      className={`w-full mx-auto ${
        compact ? "max-w-[230px]" : "max-w-[310px] sm:max-w-[335px]"
      }`}
    >
      <div
        className="relative aspect-[3/4] w-full overflow-hidden hero-card-glow border-[3px] border-white bg-[#FFF5F5] touch-pan-y select-none"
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
          className="flex h-full w-full transition-transform duration-500 ease-out will-change-transform"
          style={{
            transform: `translate3d(-${active * 100}%, 0, 0)`,
          }}
        >
          {safeSlides.map((slide, idx) => {
            const shouldMount = mountedSlides.has(idx);
            return (
              <div key={idx} className="w-full h-full shrink-0">
                {shouldMount ? (
                  <MediaSlot
                    item={slide}
                    tone={SLIDE_TONES[idx % SLIDE_TONES.length]}
                    eager={idx === 0 && !compact}
                    compact={compact}
                    badgeText={`Slide ${idx + 1} de ${safeSlides.length}`}
                    onImageLoad={idx === 0 ? handleFirstSlideLoad : undefined}
                    className="w-full h-full rounded-[20px]"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-full h-full rounded-[20px] bg-gradient-to-br from-[#FFF1F2] via-[#FFE4E8] to-[#FFF5F5]"
                  />
                )}
              </div>
            );
          })}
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
                  onClick={() => {
                    ensureSlideMounted([idx, idx + 1]);
                    setActive(idx);
                  }}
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
