import { useCallback, useEffect, useRef, useState } from "react";
import { Check, ShoppingBag, X } from "lucide-react";
import { CONFIG, type BuyerNotificationItem } from "../config";

interface PurchaseNotificationProps {
  /** Pausa a exibição visual enquanto algum modal do funil está aberto. */
  paused?: boolean;
}

/**
 * Notificação automática de compradores em tempo real no canto superior direito.
 * Aparece a cada 1 minuto (configurável em CONFIG.notificacoesCompra.intervaloSegundos)
 * a partir da entrada no site, mostrando nome, cidade/estado e pacote escolhido
 * (sempre Kit Completo ou Kit Completo + Pack Ano Todo).
 */
export function PurchaseNotification({ paused = false }: PurchaseNotificationProps) {
  const { ativo, intervaloSegundos, duracaoSegundos, compradores } =
    CONFIG.notificacoesCompra;

  const [currentItem, setCurrentItem] = useState<BuyerNotificationItem | null>(null);
  const [closing, setClosing] = useState(false);

  const indexRef = useRef<number>(
    compradores.length > 0 ? Math.floor(Math.random() * compradores.length) : 0
  );
  const hideTimerRef = useRef<number | null>(null);
  const unmountTimerRef = useRef<number | null>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
    if (paused && currentItem) {
      setCurrentItem(null);
      setClosing(false);
    }
  }, [paused, currentItem]);

  const clearHideTimers = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (unmountTimerRef.current !== null) {
      window.clearTimeout(unmountTimerRef.current);
      unmountTimerRef.current = null;
    }
  }, []);

  const dismiss = useCallback(() => {
    clearHideTimers();
    setClosing(true);
    unmountTimerRef.current = window.setTimeout(() => {
      setCurrentItem(null);
      setClosing(false);
    }, 260);
  }, [clearHideTimers]);

  useEffect(() => {
    if (!ativo || compradores.length === 0) return;

    const intervalMs = Math.max(10, intervaloSegundos) * 1000;
    const durationMs = Math.max(3, duracaoSegundos) * 1000;

    const showNextNotification = () => {
      if (pausedRef.current) return;

      const nextBuyer = compradores[indexRef.current % compradores.length];
      indexRef.current = (indexRef.current + 1) % compradores.length;

      clearHideTimers();
      setClosing(false);
      setCurrentItem(nextBuyer);

      hideTimerRef.current = window.setTimeout(() => {
        setClosing(true);
        unmountTimerRef.current = window.setTimeout(() => {
          setCurrentItem(null);
          setClosing(false);
        }, 260);
      }, durationMs);
    };

    const intervalId = window.setInterval(showNextNotification, intervalMs);

    return () => {
      window.clearInterval(intervalId);
      clearHideTimers();
    };
  }, [ativo, compradores, duracaoSegundos, intervaloSegundos, clearHideTimers]);

  if (!ativo || !currentItem || paused) {
    return null;
  }

  const isPack = currentItem.pacote === "Kit Completo + Pack Ano Todo";

  return (
    <aside
      role="status"
      aria-live="polite"
      aria-label="Notificação de compra recente"
      className={`fixed top-[52px] right-3 sm:top-[56px] sm:right-4 z-[45] w-[calc(100vw-24px)] max-w-[308px] sm:max-w-[330px] pointer-events-auto ${
        closing ? "animate-toast-out" : "animate-toast-in"
      }`}
    >
      <div className="relative bg-white/98 backdrop-blur-md rounded-[16px] border border-[#DCFCE7] shadow-[0_14px_34px_-6px_rgba(31,23,26,0.22),0_4px_12px_rgba(22,163,74,0.12)] p-3 pr-8 flex items-start gap-2.5">
        {/* Ícone verde verificado */}
        <div className="relative shrink-0 mt-0.5">
          <span
            aria-hidden="true"
            className={`w-9 h-9 rounded-full flex items-center justify-center text-white shadow-sm ${
              isPack ? "bg-red-grad" : "bg-green-cta"
            }`}
          >
            <ShoppingBag className="w-4 h-4 stroke-[2.3]" />
          </span>
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#16A34A] border-2 border-white flex items-center justify-center text-white"
          >
            <Check className="w-2.5 h-2.5 stroke-[3.5]" />
          </span>
        </div>

        {/* Dados da compradora e pacote */}
        <div className="min-w-0 flex-1 text-left">
          <div className="flex items-center gap-1.5 flex-wrap">
            <p className="font-display font-bold text-[12.5px] sm:text-[13px] text-[#1F171A] leading-tight truncate">
              {currentItem.nome}
            </p>
            <span className="text-[11px] font-medium text-[#7A6B70] leading-tight">
              {currentItem.cidadeEstado}
            </span>
          </div>

          <p className="mt-0.5 text-[11.5px] sm:text-[12px] text-[#4B3D42] leading-snug">
            Acabou de garantir o{" "}
            <strong
              className={`font-extrabold ${
                isPack ? "text-[#C1121F]" : "text-[#15803D]"
              }`}
            >
              {currentItem.pacote}
            </strong>
          </p>

          <p className="mt-1 flex items-center gap-1.5 text-[10.5px] font-semibold text-[#16A34A]">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#22C55E] inline-block"
            />
            <span>Compra verificada · {currentItem.tempo}</span>
          </p>
        </div>

        {/* Botão fechar */}
        <button
          type="button"
          onClick={dismiss}
          aria-label="Fechar notificação"
          className="absolute top-2 right-2 w-6 h-6 rounded-full text-[#8C7B80] hover:text-[#1F171A] hover:bg-[#F5ECEF] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
      </div>
    </aside>
  );
}
