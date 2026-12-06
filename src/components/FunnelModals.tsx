import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, X } from "lucide-react";
import {
  CONFIG,
  formatBRL,
  getKitMultiplier,
  trackInitiateCheckout,
  type CheckoutTarget,
} from "../config";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { ConfettiCanvas } from "./ConfettiCanvas";
import { CtaButton } from "./CtaButton";
import { MediaSlot } from "./MediaSlot";

export type ModalStep = null | "roleta" | "kitCompleto" | "packExtra";
export type CheckoutIntent = "simples" | "completo" | "completoDesconto";

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  headerVariant?: "red" | "upsell";
  headerText?: string;
  compactBody?: boolean;
  children: ReactNode;
}

/**
 * Container acessível compartilhado pelos 3 pop-ups:
 * - Overlay escuro com blur
 * - Cantos de 24px com faixa superior
 * - Botão X (apenas fecha, sem comprar)
 * - Fecha com ESC, trava rolagem do fundo, animação de entrada de 250ms e foco preso
 */
function ModalShell({
  open,
  onClose,
  titleId,
  headerVariant = "red",
  headerText,
  compactBody = false,
  children,
}: ModalShellProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Foca o primeiro elemento focável dentro do modal
    const focusTimer = window.setTimeout(() => {
      const container = dialogRef.current;
      if (!container) return;
      const focusables = container.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        container.focus();
      }
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-sm animate-overlay-in overflow-y-auto"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative w-full max-w-[390px] my-auto bg-white rounded-[24px] overflow-hidden shadow-[0_28px_60px_rgba(0,0,0,0.45)] animate-modal-in max-h-[92dvh] flex flex-col"
      >
        {/* Faixa superior vermelha ou verde-vermelha + botão X */}
        <div
          className={`relative flex items-center justify-center px-10 shrink-0 text-white ${
            compactBody ? "min-h-[34px] py-1.5" : "min-h-[42px]"
          } ${
            headerVariant === "upsell"
              ? compactBody
                ? "bg-upsell-bar"
                : "bg-upsell-bar py-2.5"
              : compactBody
              ? "bg-red-grad"
              : "bg-red-grad py-2"
          }`}
        >
          {headerText ? (
            <span className="text-[11px] sm:text-[12px] font-extrabold uppercase tracking-wider text-center">
              {headerText}
            </span>
          ) : (
            <span className="sr-only">Oferta Natal Encantado</span>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/20 hover:bg-black/35 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[2.8]" />
          </button>
        </div>

        {/* Corpo do modal */}
        <div className={`overflow-y-auto ${compactBody ? "px-4 pt-3 pb-3.5" : "px-5 pt-5 pb-6"}`}>
          {children}
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// C) ROLETA EM SVG (8 FATIAS ALTERNANDO #D62828 E #16A34A)
// =============================================================================
function splitWheelLabel(text: string): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > 13 && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

function RouletteWheelSvg({
  rotation,
  durationMs,
  onSpin,
  disabled,
}: {
  rotation: number;
  durationMs: number;
  onSpin: () => void;
  disabled: boolean;
}) {
  const slices = CONFIG.roletaFatias;
  const cx = 150;
  const cy = 150;
  const radius = 136;
  const sliceAngle = 360 / slices.length;

  return (
    <div className="relative w-[268px] h-[268px] mx-auto select-none">
      {/* Ponteiro fixo no topo (12h) */}
      <div
        aria-hidden="true"
        className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]"
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 30L3 5C2.5 4 3.2 2.8 4.4 2.8H27.6C28.8 2.8 29.5 4 29 5L16 30Z"
            fill="#C1121F"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      {/* Disco giratório clicável */}
      <button
        type="button"
        onClick={onSpin}
        disabled={disabled}
        aria-label="Toque na roleta para girar"
        className="w-full h-full rounded-full p-0 border-0 bg-transparent cursor-pointer disabled:cursor-default focus-visible:outline-[#F59E0B]"
      >
        <svg
          viewBox="0 0 300 300"
          className="w-full h-full drop-shadow-[0_12px_24px_rgba(31,23,26,0.2)]"
        >
          {/* Aro externo branco e vermelho */}
          <circle cx={cx} cy={cy} r="146" fill="#C1121F" />
          <circle cx={cx} cy={cy} r="141" fill="#FFFFFF" />

          <g
            style={{
              transformOrigin: "150px 150px",
              transform: `rotate(${rotation}deg)`,
              transition:
                rotation > 0
                  ? `transform ${durationMs}ms cubic-bezier(0.12, 0.85, 0.15, 1)`
                  : "none",
            }}
          >
            {slices.map((label, idx) => {
              const startDeg = -90 + idx * sliceAngle;
              const endDeg = startDeg + sliceAngle;
              const midDeg = startDeg + sliceAngle / 2;

              const startRad = (startDeg * Math.PI) / 180;
              const endRad = (endDeg * Math.PI) / 180;

              const x1 = cx + radius * Math.cos(startRad);
              const y1 = cy + radius * Math.sin(startRad);
              const x2 = cx + radius * Math.cos(endRad);
              const y2 = cy + radius * Math.sin(endRad);

              const pathD = `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
              // Alternando verde #16A34A (índices pares, incluindo os 2 "Kit Completo com desconto") e vermelho #D62828
              const fill = idx % 2 === 0 ? "#16A34A" : "#D62828";
              const lines = splitWheelLabel(label);

              return (
                <g key={idx}>
                  <path d={pathD} fill={fill} stroke="#FFFFFF" strokeWidth="2" />
                  <g transform={`rotate(${midDeg + 90}, ${cx}, ${cy})`}>
                    <text
                      x={cx}
                      y={cy - 92}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="9.8"
                      fontWeight="800"
                      fontFamily="Inter, sans-serif"
                    >
                      {lines.map((line, lIdx) => (
                        <tspan
                          key={lIdx}
                          x={cx}
                          dy={lIdx === 0 ? "0" : "11.5"}
                        >
                          {line}
                        </tspan>
                      ))}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>

          {/* Círculo central branco com presente */}
          <circle
            cx={cx}
            cy={cy}
            r="32"
            fill="#FFFFFF"
            stroke="#F3E5E7"
            strokeWidth="3"
          />
          <text
            x={cx}
            y={cy + 9}
            textAnchor="middle"
            fontSize="26"
            aria-hidden="true"
          >
            🎁
          </text>
        </svg>
      </button>
    </div>
  );
}

// =============================================================================
// GERENCIADOR COMPLETO DOS POP-UPS (C, D1, D2)
// =============================================================================
interface FunnelModalsProps {
  activeModal: ModalStep;
  intent: CheckoutIntent;
  onClose: () => void;
  onRouletteFinished: () => void;
  onGoCheckout: (target: CheckoutTarget) => void;
}

export function FunnelModals({
  activeModal,
  intent,
  onClose,
  onRouletteFinished,
  onGoCheckout,
}: FunnelModalsProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const spinTimerRef = useRef<number | null>(null);

  // Reseta estado da roleta quando o modal fecha
  useEffect(() => {
    if (activeModal !== "roleta") {
      setSpinning(false);
      setRotation(0);
      if (spinTimerRef.current) {
        window.clearTimeout(spinTimerRef.current);
        spinTimerRef.current = null;
      }
    }
  }, [activeModal]);

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);

    // Fatias "Kit Completo com desconto" ficam nos índices 2 e 6
    const targetIndex = 2;
    const sliceCenterFromTop = targetIndex * 45 + 22.5; // 112.5°
    const turns = reducedMotion ? 2 : 6; // 5+ voltas no modo normal
    const targetRotation = turns * 360 + (360 - sliceCenterFromTop);

    setRotation(targetRotation);

    const spinDurationMs = reducedMotion ? 1000 : 4000;
    spinTimerRef.current = window.setTimeout(() => {
      onRouletteFinished();
    }, spinDurationMs + 600);
  };

  const discountedPrice = CONFIG.precos.completoDesconto;
  const diffPrice = Math.max(
    0,
    Number((discountedPrice - CONFIG.precos.simples).toFixed(2))
  );
  const economiaRoleta = Math.max(
    0,
    Number((CONFIG.precos.completo - discountedPrice).toFixed(2))
  );
  const totalCompletoComPack = Number(
    (CONFIG.precos.completo + CONFIG.precos.pack).toFixed(2)
  );
  const multiplier = getKitMultiplier();

  const handleAnchorCheckout = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: CheckoutTarget
  ) => {
    const url = CONFIG.checkout[target];
    if (!url || url === "#") {
      e.preventDefault();
      onGoCheckout(target);
      return;
    }
    trackInitiateCheckout(target);
  };

  return (
    <>
      {/* Confete ao abrir D1 (Pop-up do Kit Completo) */}
      <ConfettiCanvas active={activeModal === "kitCompleto"} />

      {/* C) POP-UP DA ROLETA */}
      <ModalShell
        open={activeModal === "roleta"}
        onClose={onClose}
        titleId="modal-roleta-title"
        headerVariant="red"
      >
        <div className="text-center">
          <h2
            id="modal-roleta-title"
            className="font-display font-bold text-[21px] leading-tight text-[#1F171A] uppercase"
          >
            🎁 GIRE A ROLETA E GANHE UM PRESENTE ESPECIAL!
          </h2>
          <p className="mt-2 text-[14px] text-[#5B4D51]">
            Toque na roleta ou no botão abaixo para girar.
          </p>

          <div className="mt-5">
            <RouletteWheelSvg
              rotation={rotation}
              durationMs={reducedMotion ? 1000 : 4000}
              onSpin={handleSpin}
              disabled={spinning}
            />
          </div>

          <div className="mt-6">
            <CtaButton variant="orange" onClick={handleSpin}>
              {spinning ? "GIRANDO…" : "GIRAR ROLETA →"}
            </CtaButton>
          </div>
        </div>
      </ModalShell>

      {/* D1) POP-UP DO KIT COMPLETO (COMPACTO — CABE INTEIRO COM CTA SEM ROLAR) */}
      <ModalShell
        open={activeModal === "kitCompleto"}
        onClose={onClose}
        titleId="modal-kit-completo-title"
        headerVariant="red"
        headerText="PRESENTE LIBERADO PARA VOCÊ"
        compactBody
      >
        <div className="text-center">
          <h2
            id="modal-kit-completo-title"
            className="font-display font-bold text-[20px] sm:text-[22px] leading-tight text-[#1F171A]"
          >
            🎉 VOCÊ GANHOU!
          </h2>

          <p className="mt-1 text-[13px] leading-snug text-[#4B3D42]">
            Por mais{" "}
            <strong className="font-extrabold text-[#16A34A] tabular-nums">
              {formatBRL(diffPrice)}
            </strong>{" "}
            leve o{" "}
            <strong className="font-extrabold text-[#16A34A]">Kit Completo</strong> por{" "}
            <strong className="font-extrabold text-[#16A34A] tabular-nums">
              {formatBRL(discountedPrice)}
            </strong>{" "}
            e ganhe <strong className="font-bold text-[#1F171A]">5 bônus</strong>
          </p>

          {economiaRoleta > 0 && (
            <div className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFF1F2] border border-[#FECDD3] text-[11px] font-bold text-[#C1121F] tabular-nums">
              <span className="line-through opacity-70">{formatBRL(CONFIG.precos.completo)}</span>
              <span>→ {formatBRL(discountedPrice)} · Economize {formatBRL(economiaRoleta)}</span>
            </div>
          )}

          {/* Imagem da oferta especial do pop-up do Kit Simples (kit-2.webp 4:3) */}
          <div className="mt-2.5 aspect-[4/3] w-full max-w-[205px] mx-auto rounded-[14px] overflow-hidden shadow-[0_8px_20px_rgba(31,23,26,0.14)] border border-[#F0E2E5]">
            <MediaSlot
              item={CONFIG.imagens.popupSimplesCapa}
              tone="festive"
              className="w-full h-full rounded-[13px]"
            />
          </div>

          {/* Destaque principal de quantidade */}
          <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[12.5px] font-bold text-[#1F171A]">
            <span
              aria-hidden="true"
              className="w-4 h-4 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0"
            >
              <Check className="w-3 h-3 stroke-[3]" />
            </span>
            <span>
              +{CONFIG.quantidade.completo} atividades de Natal ({multiplier}x mais que o simples)
            </span>
          </div>

          {/* 5 bônus em grade compacta de 2 colunas para caber inteiro sem rolar */}
          <div className="mt-2 grid grid-cols-2 gap-1.5 text-left">
            {CONFIG.bonus.map((bonus, idx) => (
              <div
                key={bonus.numero}
                className={`rounded-[10px] bg-[#FFF3DC] border border-[#F5B942] px-2 py-1 flex items-center gap-1.5 ${
                  idx === CONFIG.bonus.length - 1 ? "col-span-2 justify-center" : ""
                }`}
              >
                <span className="px-1.5 py-0.5 rounded-full bg-red-grad text-white text-[8.5px] font-extrabold uppercase shrink-0">
                  B{bonus.numero}
                </span>
                <span className="text-[11px] font-bold text-[#2A1D21] leading-tight truncate">
                  {bonus.nome}
                </span>
              </div>
            ))}
          </div>

          {/* Botão verde principal -> checkout Kit Completo com desconto (R$ 19,90) */}
          <div className="mt-3">
            <CtaButton
              href={CONFIG.checkout.completoDesconto}
              onClick={() => trackInitiateCheckout("completoDesconto")}
              className="!min-h-[48px] !py-2.5 !text-[13.5px]"
            >
              SIM, QUERO O KIT COMPLETO →
            </CtaButton>
          </div>

          {/* Link pequeno, cinza e discreto -> checkout Kit Simples (R$ 10,00) */}
          <a
            href={CONFIG.checkout.simples}
            onClick={(e) => handleAnchorCheckout(e, "simples")}
            className="inline-block mt-2 text-[11.5px] text-[#7D6E73] underline decoration-[#C8B9BE] hover:text-[#382C30] transition-colors cursor-pointer"
          >
            Não, obrigado. Quero só o Kit Simples por {formatBRL(CONFIG.precos.simples)}
          </a>
        </div>
      </ModalShell>

      {/* D2) POP-UP DO PACOTE EXTRA (UPSELL DO KIT COMPLETO: +R$ 10,00 -> R$ 39,90) */}
      <ModalShell
        open={activeModal === "packExtra"}
        onClose={onClose}
        titleId="modal-pack-extra-title"
        headerVariant="upsell"
        headerText="🎉 OFERTA ESPECIAL PARA VOCÊ 🎉"
      >
        <div className="text-center">
          <h2
            id="modal-pack-extra-title"
            className="font-display font-bold text-[22px] leading-tight text-[#1F171A] text-balance"
          >
            Por mais{" "}
            <span className="text-[#C1121F] tabular-nums">
              {formatBRL(CONFIG.precos.pack)}
            </span>
            , leve o{" "}
            <span className="text-[#C1121F]">PACK COLORIR O ANO TODO!</span>
          </h2>

          <p className="mt-2.5 text-[14px] font-semibold leading-snug text-[#15803D]">
            Mandalas, Bichinhos Fofos e Jardim e Flores para colorir quando quiser.
          </p>

          {/* Capa / mockup do Pack (pack.webp 1:1) */}
          <div className="mt-4 aspect-square w-full max-w-[270px] mx-auto rounded-[18px] overflow-hidden shadow-[0_12px_28px_rgba(31,23,26,0.16)] border border-[#F0E2E5]">
            <MediaSlot
              item={CONFIG.imagens.packCapa}
              tone="pack"
              badgeText="Pack Extra · Ano Todo"
              className="w-full h-full rounded-[17px]"
            />
          </div>

          <p className="mt-4 text-[14.5px] font-medium text-[#4B3D42]">
            Adicione ao pedido por apenas{" "}
            <strong className="font-display font-bold text-[24px] text-[#16A34A] align-middle tabular-nums">
              +{formatBRL(CONFIG.precos.pack)}
            </strong>
          </p>
          <p className="mt-1 text-[13px] font-bold text-[#15803D] tabular-nums">
            Kit Completo + Pack por apenas {formatBRL(totalCompletoComPack)}
          </p>

          <div className="mt-4">
            <CtaButton
              href={CONFIG.checkout.completoPack}
              onClick={() => trackInitiateCheckout("completoPack")}
            >
              SIM, QUERO O PACK →
            </CtaButton>
          </div>

          <a
            href={
              intent === "simples"
                ? CONFIG.checkout.simples
                : CONFIG.checkout.completo
            }
            onClick={(e) =>
              handleAnchorCheckout(e, intent === "simples" ? "simples" : "completo")
            }
            className="inline-block mt-3.5 text-[12.5px] text-[#7D6E73] underline decoration-[#C8B9BE] hover:text-[#382C30] transition-colors cursor-pointer"
          >
            {intent === "simples"
              ? `Não, obrigado. Quero só o Kit Simples (${formatBRL(CONFIG.precos.simples)})`
              : `Não, obrigado. Quero só o Kit Completo (${formatBRL(CONFIG.precos.completo)})`}
          </a>
        </div>
      </ModalShell>
    </>
  );
}
