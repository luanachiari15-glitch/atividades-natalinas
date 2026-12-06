/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  CONFIG,
  trackAndRedirectCheckout,
  type CheckoutTarget,
} from "./config";
import { useCountdown } from "./hooks/useCountdown";
import {
  BonusSection,
  ComparisonSection,
  FaqSection,
  FinalCtaAndFooter,
  GuaranteeSection,
  HeroSection,
  IdentificationSection,
  OffersSection,
  SpecialistSection,
  TestimonialsSection,
  ThreeStepsSection,
  TopOfferBar,
  WhatYouReceiveSection,
} from "./components/LandingSections";
import {
  FunnelModals,
  type CheckoutIntent,
  type ModalStep,
} from "./components/FunnelModals";
import { PurchaseNotification } from "./components/PurchaseNotification";

const CHECKOUT_LABELS: Record<CheckoutTarget, string> = {
  simples: "Kit Simples — R$ 10,00 (CONFIG.checkout.simples)",
  completo: "Kit Completo — R$ 29,90 (CONFIG.checkout.completo)",
  completoDesconto:
    "Kit Completo com Desconto — R$ 19,90 (CONFIG.checkout.completoDesconto)",
  simplesPack: "Kit Completo + Pack Ano Todo — R$ 39,90 (CONFIG.checkout.completoPack)",
  completoPack: "Kit Completo + Pack Ano Todo — R$ 39,90 (CONFIG.checkout.completoPack)",
};

export default function App() {
  const countdown = useCountdown(CONFIG.cronometroMinutos);

  const [activeModal, setActiveModal] = useState<ModalStep>(null);
  const [intent, setIntent] = useState<CheckoutIntent>("completo");
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!checkoutNotice) return;
    const timer = window.setTimeout(() => setCheckoutNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [checkoutNotice]);

  const handleGoCheckout = useCallback((target: CheckoutTarget) => {
    setActiveModal(null);
    trackAndRedirectCheckout(target, (placeholderTarget) => {
      setCheckoutNotice(
        `Redirecionamento pronto: ${CHECKOUT_LABELS[placeholderTarget]}. Substitua "#" pelo link real em src/config.ts.`
      );
    });
  }, []);

  // Fluxo A: Clique em "QUERO ESTE KIT" (Kit Simples) — roleta sempre ativa
  const handleSelectSimples = useCallback(() => {
    setIntent("simples");
    setActiveModal("roleta");
  }, []);

  // Fluxo B: Clique em "QUERO O KIT COMPLETO" (R$ 29,90 — sem roleta)
  const handleSelectCompleto = useCallback(() => {
    setIntent("completo");
    if (CONFIG.upsellAtivo) {
      setActiveModal("packExtra");
    } else {
      handleGoCheckout("completo");
    }
  }, [handleGoCheckout]);

  // Fluxo C -> D1: Fim do giro da roleta (+600ms) -> abre oferta com desconto (R$ 19,90)
  const handleRouletteFinished = useCallback(() => {
    setActiveModal("kitCompleto");
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  return (
    <div className="@container min-h-screen w-full bg-[linear-gradient(180deg,#FFF5F5_0%,#FFFFFF_32%,#FFF8F8_68%,#FFFFFF_100%)] text-[#1F171A]">
      {/* 0) Barra fixa no topo */}
      <TopOfferBar countdown={countdown} />

      {/* Notificação automática de compradores em tempo real (canto superior direito, a cada 1 min) */}
      <PurchaseNotification paused={activeModal !== null} />

      <main>
        {/* 1) Hero */}
        <HeroSection />

        {/* 2) Identificação */}
        <IdentificationSection />

        {/* 3) O que você recebe (carrossel infinito) */}
        <WhatYouReceiveSection />

        {/* 4) Bônus exclusivos (1 card colorido por linha com ancoragem e GRÁTIS) */}
        <BonusSection />

        {/* 5) Comparativo problemas vs benefícios */}
        <ComparisonSection />

        {/* 6) Não tem segredo! (3 passos) */}
        <ThreeStepsSection />

        {/* 7) Depoimentos (carrossel infinito de prints) */}
        <TestimonialsSection />

        {/* 10) Escolha Seu Kit (#ofertas) */}
        <OffersSection
          countdown={countdown}
          onSelectCompleto={handleSelectCompleto}
          onSelectSimples={handleSelectSimples}
        />

        {/* 11) Garantia de 7 dias */}
        <GuaranteeSection />

        {/* 12) Conheça a especialista (Sabrina Vieira) */}
        <SpecialistSection />

        {/* 13) FAQ em acordeão (9 itens) */}
        <FaqSection />

        {/* 14) Botão final + Rodapé */}
        <FinalCtaAndFooter />
      </main>

      {/* Pop-ups do funil: Roleta (C), Kit Completo (D1) e Pacote Extra (D2) */}
      <FunnelModals
        activeModal={activeModal}
        intent={intent}
        onClose={handleCloseModal}
        onRouletteFinished={handleRouletteFinished}
        onGoCheckout={handleGoCheckout}
      />

      {/* Aviso discreto quando link de checkout ainda está como "#" no CONFIG */}
      {checkoutNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-24px)] max-w-[420px] rounded-2xl bg-[#1A0A10] text-white px-4 py-3 shadow-2xl border border-white/15 flex items-start gap-3 text-[13px]"
        >
          <p className="flex-1 leading-snug">{checkoutNotice}</p>
          <button
            type="button"
            onClick={() => setCheckoutNotice(null)}
            aria-label="Fechar aviso"
            className="text-white/70 hover:text-white cursor-pointer shrink-0 mt-0.5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
