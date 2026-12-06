import { useState } from "react";
import type { ImageItem } from "../config";
import { MediaSlot } from "./MediaSlot";

interface InfiniteMarqueeProps {
  items: ImageItem[];
  variant: "gallery" | "prints";
  durationSec?: number;
}

const GALLERY_TONES = ["warm", "mint", "gold", "festive", "sketch"] as const;

/**
 * Carrossel infinito e contínuo sem emenda:
 * - Duplica a lista para loop perfeito.
 * - Pausa ao tocar (mobile) ou passar o mouse (desktop).
 * - Fade suave nas bordas laterais.
 * - Com prefers-reduced-motion, vira rolagem horizontal manual suave.
 */
export function InfiniteMarquee({
  items,
  variant,
  durationSec = 30,
}: InfiniteMarqueeProps) {
  const [touchPaused, setTouchPaused] = useState(false);

  if (!items || items.length === 0) return null;

  const duplicated = [...items, ...items];

  return (
    <div
      className="marquee-viewport relative w-full overflow-hidden py-3"
      onTouchStart={() => setTouchPaused(true)}
      onTouchEnd={() => setTouchPaused(false)}
      onTouchCancel={() => setTouchPaused(false)}
    >
      {/* Fade suave nas bordas esquerda e direita */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-10"
        style={{
          background: "linear-gradient(90deg, #FFFFFF 0%, rgba(255,255,255,0) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-10"
        style={{
          background: "linear-gradient(270deg, #FFFFFF 0%, rgba(255,255,255,0) 100%)",
        }}
      />

      <div
        className={`marquee-track gap-4 px-2 ${touchPaused ? "is-paused" : ""}`}
        style={{ "--marquee-duration": `${durationSec}s` } as React.CSSProperties}
      >
        {duplicated.map((item, idx) => {
          const isDuplicate = idx >= items.length;

          if (variant === "gallery") {
            return (
              <div
                key={idx}
                aria-hidden={isDuplicate}
                className="w-[195px] sm:w-[225px] shrink-0 aspect-[2/3] rounded-[20px] overflow-hidden shadow-[0_12px_28px_-6px_rgba(31,23,26,0.14)] bg-white"
              >
                <MediaSlot
                  item={item}
                  tone={GALLERY_TONES[idx % GALLERY_TONES.length]}
                  badgeText={`Exemplo ${(idx % items.length) + 1}`}
                  className="w-full h-full rounded-[20px]"
                />
              </div>
            );
          }

          // Prints de depoimentos verticais (9:16, sem cortar texto)
          return (
            <div
              key={idx}
              aria-hidden={isDuplicate}
              className="w-[215px] sm:w-[240px] shrink-0 aspect-[9/16] rounded-[20px] overflow-hidden bg-white shadow-[0_14px_32px_-8px_rgba(31,23,26,0.14)] border border-[#F1E7EA]"
            >
              <MediaSlot
                item={item}
                tone="chat"
                badgeText={`Depoimento ${(idx % items.length) + 1}`}
                className="w-full h-full rounded-[19px]"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
