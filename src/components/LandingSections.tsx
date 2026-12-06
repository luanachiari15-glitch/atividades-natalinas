import { useEffect, useRef, useState } from "react";
import { Check, X, Plus, Minus, ShieldCheck } from "lucide-react";
import {
  CONFIG,
  formatBRL,
  getCompletoDiscountInfo,
  getKitMultiplier,
} from "../config";
import type { CountdownState } from "../hooks/useCountdown";
import { CtaButton } from "./CtaButton";
import { FestiveSideIcons } from "./FestiveBackground";
import { HeroCarousel } from "./HeroCarousel";
import { InfiniteMarquee } from "./InfiniteMarquee";
import { MediaSlot } from "./MediaSlot";

interface OfferActionsProps {
  onSelectCompleto: () => void;
  onSelectSimples: () => void;
}

function ProblemBadge() {
  return (
    <span
      aria-hidden="true"
      className="w-6 h-6 rounded-full bg-[#FFE4E8] text-[#D62828] flex items-center justify-center shrink-0 mt-0.5"
    >
      <X className="w-3.5 h-3.5 stroke-[2.8]" />
    </span>
  );
}

function CheckBadge({ tone = "green" }: { tone?: "green" | "red" | "darkRed" }) {
  const styles = {
    green: "bg-[#DCFCE7] text-[#16A34A]",
    red: "bg-[#FEE2E2] text-[#C1121F]",
    darkRed: "bg-[#FF4D5A]/20 text-[#FF4D5A]",
  }[tone];

  return (
    <span
      aria-hidden="true"
      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${styles}`}
    >
      <Check className="w-3.5 h-3.5 stroke-[3]" />
    </span>
  );
}

// =============================================================================
// 0) BARRA FIXA NO TOPO (VERMELHA)
// =============================================================================
export function TopOfferBar({ countdown }: { countdown: CountdownState }) {
  if (!CONFIG.mostrarBarraTopo) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Aviso de oferta relâmpago de Natal"
      className="sticky top-0 z-40 w-full bg-red-grad text-white shadow-md safe-top-bar pb-2 px-3"
    >
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center">
        <span className="text-[12px] @md:text-[13px] font-extrabold tracking-wide uppercase">
          🎄 OFERTA RELÂMPAGO DE NATAL
        </span>
        <span
          aria-live="off"
          className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white text-[#C1121F] font-extrabold text-[12px] @md:text-[13px] tabular-nums shadow-sm"
        >
          {countdown.formatted}
        </span>
      </div>
    </div>
  );
}

// =============================================================================
// 1) HERO
// =============================================================================
export function HeroSection() {
  const { avaliacoes, quantidade, imagens } = CONFIG;
  const mostrarAvaliacoes = Boolean(avaliacoes.mostrar && avaliacoes.quantidade > 0);

  return (
    <section className="relative overflow-hidden pt-7 pb-11 px-4 @2xl:pt-12 @2xl:pb-16">
      <FestiveSideIcons />

      <div className="relative z-10 max-w-[780px] mx-auto flex flex-col items-center text-center">
        {/* Avaliações discretas acima da headline e abaixo da faixa do cronômetro */}
        {mostrarAvaliacoes && (
          <div className="mb-4 inline-flex items-center gap-2.5">
            <div className="flex -space-x-2">
              {(avaliacoes.avatares.length > 0
                ? avaliacoes.avatares.slice(0, 3)
                : ["", "", ""]
              ).map((avatarUrl, i) => (
                <div
                  key={i}
                  className="w-7 h-7 @md:w-8 @md:h-8 rounded-full border-2 border-white overflow-hidden shadow-sm bg-[#FFE4E8] flex items-center justify-center text-[10px] font-bold text-[#C1121F]"
                >
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={`Avaliadora ${i + 1}`}
                      width={32}
                      height={32}
                      loading="eager"
                      decoding="async"
                      fetchPriority="low"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{i + 1}</span>
                  )}
                </div>
              ))}
            </div>
            <div className="flex flex-col items-start leading-tight">
              <span
                className="text-[11px] @md:text-[12px] leading-none tracking-[0.5px]"
                aria-label={`${avaliacoes.nota} de 5 estrelas`}
              >
                ⭐⭐⭐⭐⭐
              </span>
              <span className="mt-0.5 text-[11px] @md:text-[12px] font-semibold text-[#5E4F54]">
                +{avaliacoes.quantidade} avaliações
              </span>
            </div>
          </div>
        )}

        {/* Headline principal em Poppins, cor preta, com apenas +250 Atividades de Natal em vermelho */}
        <h1 className="font-display font-bold text-[#000000] text-[23px] @md:text-[32px] @2xl:text-[42px] leading-[1.18] tracking-[-0.015em] text-balance max-w-[780px]">
          Você Só IMPRIME e Pronto:
          <br />
          <span className="text-[#D62828]">
            +{quantidade.completo} Atividades de Natal
          </span>{" "}
          para deixar as Crianças Longe do Celular!
        </h1>

        {/* Mockup vertical 4:5 ENTRE a headline e o botão */}
        <div className="mt-6 w-full">
          <HeroCarousel
            slides={imagens.heroSlides}
            showCaption
            captionText="Arraste para o lado e veja o que você recebe."
          />
        </div>

        {/* Botão verde principal */}
        <div className="mt-6 w-full max-w-[400px]">
          <CtaButton href="#ofertas">
            QUERO ACESSAR AS +{quantidade.completo} ATIVIDADES →
          </CtaButton>
        </div>

        {/* Linha pequena única abaixo do botão (sem preço) */}
        <p className="mt-3.5 text-[12px] @md:text-[13px] font-medium text-[#5E4F54]">
          Pagamento único · Acesso imediato · Garantia de 7 dias
        </p>
      </div>
    </section>
  );
}

// =============================================================================
// 2) IDENTIFICAÇÃO
// =============================================================================
const IDENTIFICATION_ITEMS = [
  "Nas férias, o celular acaba sendo a única opção das crianças.",
  "Você quer algo diferente para elas fazerem, mas não tem ideias.",
  "As crianças adoram o Natal, mas nem sempre acham algo divertido que prenda a atenção.",
  "Você gostaria de ver a criançada criando, e não só olhando para a tela.",
  "Os desenhos prontos da internet são borrados, cheios de anúncio ou de baixa qualidade.",
  "E quando acha algo bom, é caro, trabalhoso ou exige cadastro.",
];

const WORST_ITEMS = [
  "Não tem tempo de procurar e imprimir desenho por desenho.",
  "Não sabe onde achar desenhos bonitos de verdade.",
  "Fica sem ideia quando a criançada diz que está entediada.",
];

export function IdentificationSection() {
  return (
    <section className="relative py-11 px-4 @2xl:py-16">
      <div className="max-w-[920px] mx-auto">
        <h2 className="font-display font-bold text-center text-[#1F171A] text-[24px] @md:text-[28px] @2xl:text-[34px] leading-tight text-balance">
          Se você está aqui, provavelmente já percebeu que:
        </h2>

        {/* Grade 2 colunas (1 no celular) com 6 cards brancos */}
        <div className="mt-7 grid grid-cols-1 @2xl:grid-cols-2 gap-3.5">
          {IDENTIFICATION_ITEMS.map((text, idx) => (
            <div key={idx} className="card-soft p-4 @2xl:p-5 flex items-start gap-3.5">
              <ProblemBadge />
              <p className="text-[14.5px] @md:text-[15px] leading-relaxed text-[#382C30] font-medium">
                {text}
              </p>
            </div>
          ))}
        </div>

        {/* Dois cards grandes lado a lado */}
        <div className="mt-5 grid grid-cols-1 @2xl:grid-cols-2 gap-4 items-stretch">
          <div className="card-soft p-5 @2xl:p-7 flex flex-col">
            <h3 className="font-display font-bold text-[20px] @md:text-[22px] text-[#1F171A]">
              E o pior de tudo…
            </h3>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4B3D42]">
              Você até queria preparar algo lindo, divertido e que mantivesse todo mundo ocupado…
            </p>
            <p className="mt-3 text-[14.5px] font-bold text-[#1F171A]">Mas:</p>
            <ul className="mt-3 space-y-2.5">
              {WORST_ITEMS.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-2xl bg-[#FFF8F8] border border-[#FCE7EA]"
                >
                  <ProblemBadge />
                  <span className="text-[14px] leading-snug text-[#382C30] font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-soft p-5 @2xl:p-7 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-[20px] @md:text-[22px] text-[#1F171A]">
                E ainda tem aquela preocupação…
              </h3>
              <p className="mt-3 font-display font-bold text-[19px] @md:text-[21px] text-[#C1121F]">
                O orçamento está apertado.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4B3D42]">
                Você queria fazer um Natal especial para as crianças, mas não quer gastar uma
                fortuna com brinquedos e presentes.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#F4E6E8] text-[13px] text-[#6B5E62]">
              Uma atividade criativa, acessível e pronta para imprimir em casa resolve isso em
              minutos.
            </div>
          </div>
        </div>

        {/* Faixa escura arredondada com sombra */}
        <div className="mt-7 bg-dark-grad rounded-[22px] px-5 py-6 @2xl:px-8 @2xl:py-7 text-center shadow-[0_18px_40px_-10px_rgba(26,10,16,0.45)]">
          <p className="font-display font-semibold text-white text-[18px] @md:text-[21px] @2xl:text-[23px] leading-snug text-balance">
            Só que existe uma maneira{" "}
            <span className="text-[#FF4D5A] font-bold">MUITO mais fácil</span> de manter as
            crianças felizes e longe das telas!
          </p>
        </div>

        <div className="mt-6 max-w-[380px] mx-auto">
          <CtaButton href="#ofertas">QUERO ESSA SOLUÇÃO FÁCIL →</CtaButton>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// 3) "O QUE VOCÊ RECEBE:" — CARROSSEL INFINITO DE IMAGENS
// =============================================================================
export function WhatYouReceiveSection() {
  return (
    <section className="relative py-12 @2xl:py-16 bg-white">
      <div className="max-w-[960px] mx-auto px-4 text-center">
        <h2 className="font-display font-bold uppercase text-[#C1121F] text-[26px] @md:text-[30px] @2xl:text-[34px] leading-[1.14]">
          O QUE VOCÊ RECEBE:
        </h2>
      </div>

      <div className="mt-6">
        <InfiniteMarquee
          items={CONFIG.imagens.oQueVoceRecebe}
          variant="gallery"
          durationSec={28}
        />
      </div>
    </section>
  );
}

// =============================================================================
// 4) SEÇÃO DE BÔNUS — 1 CARD POR LINHA, COLORIDOS, MINIATURA À ESQUERDA E ANCORAGEM
// =============================================================================
const BONUS_CARD_STYLES = [
  {
    bg: "bg-[#FFF3DC]",
    border: "border-[#F5B942]",
    tone: "gold" as const,
  },
  {
    bg: "bg-[#FFF0F2]",
    border: "border-[#F9A8B4]",
    tone: "warm" as const,
  },
  {
    bg: "bg-[#ECFDF5]",
    border: "border-[#86EFAC]",
    tone: "mint" as const,
  },
  {
    bg: "bg-[#FEF9E7]",
    border: "border-[#FACC15]",
    tone: "sketch" as const,
  },
  {
    bg: "bg-[#FFF1EB]",
    border: "border-[#FDBA74]",
    tone: "warm" as const,
  },
];

export function BonusSection() {
  const totalBonusValue = CONFIG.bonus.reduce((sum, b) => sum + b.valorOriginal, 0);

  return (
    <section className="py-10 px-4 @2xl:py-14 bg-gradient-to-b from-white to-[#FFF7F7]">
      <div className="max-w-[640px] mx-auto">
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFE4E8] text-[#C1121F] text-[11.5px] font-extrabold uppercase tracking-wider">
            🎁 Presentes exclusivos no Kit Completo
          </span>
          <h2 className="mt-3 font-display font-bold text-[#1F171A] text-[24px] @md:text-[30px] leading-tight text-balance">
            E você ainda leva <span className="text-[#C1121F]">5 Bônus Especiais</span>
          </h2>
          <p className="mt-2 text-[14.5px] @md:text-[15px] text-[#5B4D51]">
            Somando{" "}
            <span className="line-through font-semibold tabular-nums">
              {formatBRL(totalBonusValue)}
            </span>{" "}
            em presentes extras, liberados{" "}
            <strong className="font-extrabold text-[#16A34A] uppercase">GRÁTIS</strong> hoje junto
            com o seu kit.
          </p>
        </div>

        {/* 1 card pequeno e colorido por linha, apenas com texto */}
        <div className="mt-6 space-y-3">
          {CONFIG.bonus.map((bonus, idx) => {
            const style = BONUS_CARD_STYLES[idx % BONUS_CARD_STYLES.length];

            return (
              <article
                key={bonus.numero}
                className={`rounded-[20px] ${style.bg} border-2 ${style.border} p-4 @md:p-5 shadow-[0_10px_24px_-8px_rgba(31,23,26,0.09)]`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-red-grad text-white text-[10.5px] font-extrabold uppercase tracking-wider">
                    BÔNUS {bonus.numero}
                  </span>

                  {/* Ancoragem de preço + GRÁTIS em verde */}
                  <div className="flex items-center gap-2">
                    <span className="text-[12.5px] font-semibold text-[#7A676D] line-through tabular-nums">
                      De {formatBRL(bonus.valorOriginal)}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[12px] font-extrabold uppercase tracking-wide">
                      GRÁTIS
                    </span>
                  </div>
                </div>

                <h3 className="mt-2 font-display font-bold text-[17px] @md:text-[18px] leading-snug text-[#1F171A]">
                  {bonus.nome}
                </h3>

                <p className="mt-1.5 text-[13.5px] @md:text-[14px] leading-relaxed text-[#453539]">
                  {bonus.descricao}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// 5) COMPARATIVO: PROBLEMAS VS TRANSFORMAÇÃO
// =============================================================================
const PROBLEMS_LIST = [
  "Criança grudada no celular",
  "Falta de ideias de atividade",
  "Desenhos de má qualidade",
  "Falta de tempo para procurar",
  "Presentes caros",
  "Festa de família com criança entediada",
  "Mesmas atividades todo ano",
  "Falta de algo para fazer junto com os filhos",
];

const BENEFITS_LIST = [
  "Risadas",
  "Criatividade",
  "Concentração e calma",
  "Momentos especiais com os filhos",
  "Lembranças para guardar",
  "Desenhos coloridos para decorar a casa",
  "Diversão com a família toda",
  "Recordações que todo mundo vai querer guardar!",
];

export function ComparisonSection() {
  return (
    <section className="py-10 px-4 @2xl:py-14 bg-gradient-to-b from-white to-[#FFF7F7]">
      <div className="max-w-[940px] mx-auto">
        <div className="grid grid-cols-1 @2xl:grid-cols-2 gap-5 items-stretch">
          {/* Card Esquerdo: Problemas */}
          <div className="rounded-[22px] bg-[#FFF8F8] border border-[#F9DDE1] p-6 @2xl:p-7 shadow-[0_12px_32px_-8px_rgba(31,23,26,0.07)]">
            <h3 className="font-display font-bold text-[20px] @md:text-[22px] leading-snug text-[#1F171A]">
              Ele foi feito para você que quer acabar com esses problemas:
            </h3>
            <ul className="mt-5 space-y-3">
              {PROBLEMS_LIST.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <ProblemBadge />
                  <span className="text-[14.5px] @md:text-[15px] text-[#3B2E32] font-medium leading-snug">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card Direito: Transformação (verde-claro) */}
          <div className="rounded-[22px] bg-[#F1FDF5] border border-[#C6F4D6] p-6 @2xl:p-7 shadow-[0_12px_32px_-8px_rgba(22,163,74,0.1)]">
            <h3 className="font-display font-bold text-[20px] @md:text-[22px] leading-snug text-[#15803D]">
              E transformar o seu Natal em um momento cheio de:
            </h3>
            <ul className="mt-5 space-y-3">
              {BENEFITS_LIST.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckBadge tone="green" />
                  <span className="text-[14.5px] @md:text-[15px] text-[#1D3B28] font-medium leading-snug">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 max-w-[380px] mx-auto">
          <CtaButton href="#ofertas">QUERO O NATAL ENCANTADO →</CtaButton>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// 6) "NÃO TEM SEGREDO!" — 3 PASSOS SIMPLES
// =============================================================================
export function ThreeStepsSection() {
  const steps = [
    {
      num: 1,
      title: "PASSO 1 – ESCOLHA",
      desc: `Acesse o app Colora e escolha entre as +${CONFIG.quantidade.completo} atividades de Natal.`,
    },
    {
      num: 2,
      title: "PASSO 2 – IMPRIMA",
      desc: "Baixe o PDF e imprima em casa, em papel A4.",
    },
    {
      num: 3,
      title: "PASSO 3 – COLORA E DIVIRTA-SE",
      desc: "Entregue lápis e canetinhas e veja a criançada se divertir!",
    },
  ];

  return (
    <section className="relative py-12 px-4 @2xl:py-16">
      <div className="max-w-[960px] mx-auto text-center">
        <h2 className="font-display font-bold uppercase text-[#C1121F] text-[28px] @md:text-[32px] @2xl:text-[38px] leading-tight">
          NÃO TEM SEGREDO!
        </h2>
        <p className="mt-1.5 text-[15px] @md:text-[16px] font-semibold text-[#5B4D51]">
          Tudo em 3 PASSOS SIMPLES:
        </p>

        <div className="mt-8 grid grid-cols-1 @3xl:grid-cols-3 gap-5 text-left">
          {steps.map((step) => (
            <div
              key={step.num}
              className="card-soft relative overflow-hidden pt-6 pb-6 px-5 border-t-[4px] border-[#D62828]"
            >
              <div className="w-11 h-11 rounded-[14px] bg-red-grad text-white font-display font-bold text-xl flex items-center justify-center shadow-md">
                {step.num}
              </div>
              <h3 className="mt-4 font-display font-bold text-[17px] text-[#1F171A]">
                {step.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#524347]">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 space-y-1.5 text-[14.5px] @md:text-[15.5px] text-[#45383C]">
          <p>
            Sem programas complicados. Sem cadastro em vários sites. Sem gastar horas procurando
            desenho.
          </p>
          <p className="font-bold text-[#1F171A]">
            Você pode acessar pelo celular ou pelo computador!
          </p>
        </div>

        <div className="mt-6 max-w-[380px] mx-auto">
          <CtaButton href="#ofertas">QUERO COLORIR COM AS CRIANÇAS →</CtaButton>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// 7) DEPOIMENTOS — CARROSSEL INFINITO DE PRINTS
// =============================================================================
export function TestimonialsSection() {
  return (
    <section className="py-11 @2xl:py-16 bg-gradient-to-b from-white to-[#FFF7F7]">
      <div className="max-w-[960px] mx-auto px-4 text-center">
        <h2 className="font-display font-bold uppercase text-[#1F171A] text-[23px] @md:text-[28px] @2xl:text-[32px] leading-tight text-balance">
          VEJA O QUE AS PESSOAS ESTÃO DIZENDO SOBRE O KIT
        </h2>
      </div>

      <div className="mt-6">
        <InfiniteMarquee items={CONFIG.imagens.prints} variant="prints" durationSec={34} />
      </div>
    </section>
  );
}

// =============================================================================
// 10) ESCOLHA SEU KIT — SEÇÃO VERMELHA (id="ofertas")
// =============================================================================
export function OffersSection({
  countdown,
  onSelectCompleto,
  onSelectSimples,
}: OfferActionsProps & { countdown: CountdownState }) {
  const multiplier = getKitMultiplier();
  const discountInfo = getCompletoDiscountInfo();
  const sectionRef = useRef<HTMLElement | null>(null);

  // Pré-aquece as imagens dos pop-ups (kit-2.webp e pack.webp) só quando o usuário chega em #ofertas
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          const urls = [CONFIG.imagens.popupSimplesCapa.src, CONFIG.imagens.packCapa.src];
          urls.forEach((src) => {
            if (!src) return;
            const img = new Image();
            img.decoding = "async";
            img.src = src;
          });
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ofertas"
      className="cv-auto w-full bg-red-grad py-12 px-4 @2xl:py-16 scroll-mt-14"
    >
      <div className="max-w-[540px] mx-auto text-center">
        <h2 className="font-display font-bold text-white text-[30px] @md:text-[36px] leading-tight">
          Escolha Seu Kit
        </h2>

        {/* Cronômetro em pílula (15 minutos regressivo MM:SS) */}
        <div className="mt-3 inline-flex items-center px-4 py-1.5 rounded-full bg-black/25 text-white font-extrabold text-[15px] tabular-nums shadow-inner">
          {countdown.formatted}
        </div>

        <p className="mt-4 font-display font-semibold text-white text-[18px] @md:text-[21px] leading-snug text-balance">
          🎄 Não fique só nos desenhos! Leve o Natal COMPLETO!
        </p>

        {/* CARD 1 — KIT COMPLETO (destaque, borda vermelha, selo verde MAIS VENDIDO) */}
        <div className="relative mt-8 bg-white rounded-[24px] border-[3px] border-[#FFCCD2] p-5 @md:p-7 text-left shadow-[0_24px_50px_-10px_rgba(80,5,12,0.45)]">
          {/* Selo verde "MAIS VENDIDO" no topo */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#22C55E] text-white text-[12px] font-extrabold uppercase tracking-wider shadow-[0_6px_16px_rgba(34,197,94,0.45)] whitespace-nowrap">
              MAIS VENDIDO
            </span>
          </div>

          <h3 className="mt-2 font-display font-bold text-center text-[24px] @md:text-[26px] text-[#1F171A] uppercase">
            KIT COMPLETO
          </h3>

          {/* Imagem principal do Kit Completo (kit-1.webp 4:3) */}
          <div className="mt-4 aspect-[4/3] w-full rounded-[18px] overflow-hidden shadow-sm border border-[#F5E4E7]">
            <MediaSlot
              item={CONFIG.imagens.kitCompletoCapa}
              tone="festive"
              className="w-full h-full rounded-[17px]"
            />
          </div>

          {/* Benefícios principais */}
          <ul className="mt-5 space-y-2.5 text-[14.5px] @md:text-[15px] text-[#2A1D21]">
            <li className="flex items-start gap-2.5">
              <CheckBadge tone="green" />
              <span>
                <strong className="font-bold">
                  +{CONFIG.quantidade.completo} atividades de Natal
                </strong>{" "}
                ({multiplier}x mais que o Kit Simples)
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckBadge tone="green" />
              <span className="font-medium">Tudo do Kit Simples</span>
            </li>
          </ul>

          {/* 5 cards pêssego dos bônus */}
          <div className="mt-4 space-y-2">
            {CONFIG.bonus.map((bonus) => (
              <div
                key={bonus.numero}
                className="rounded-[14px] bg-[#FFF3DC] border border-[#F5B942] px-3 py-2.5 flex items-center gap-2.5"
              >
                <span aria-hidden="true" className="text-lg shrink-0">
                  🎁
                </span>
                <span className="px-2 py-0.5 rounded-full bg-red-grad text-white text-[10px] font-extrabold uppercase tracking-wide shrink-0">
                  BÔNUS {bonus.numero}
                </span>
                <span className="text-[13.5px] font-bold text-[#2A1D21] leading-tight">
                  – {bonus.nome}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-start gap-2.5 text-[14.5px] @md:text-[15px] text-[#2A1D21]">
            <CheckBadge tone="green" />
            <span className="font-semibold">Acesso imediato ao app Colora</span>
          </div>

          {/* Bloco de preço do Kit Completo */}
          <div className="mt-6 pt-5 border-t border-[#F4E6E8] text-center">
            {/* Só mostra "de R$ X", selo de desconto e economia se precoDeCompleto tiver valor real */}
            {discountInfo && (
              <div className="mb-2 flex flex-col items-center gap-1.5">
                <span className="text-[15px] font-semibold text-[#8C7B80] line-through tabular-nums">
                  de {formatBRL(discountInfo.precoDe)}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-grad text-white text-[11px] font-extrabold uppercase tracking-wider">
                  {discountInfo.percentual}% de desconto
                </span>
              </div>
            )}

            <p className="font-display font-bold uppercase text-[#16A34A] text-[18px] @md:text-[20px] tracking-wide">
              OFERTA DE NATAL
            </p>

            <p className="mt-1 font-display font-bold text-[#16A34A] text-[44px] @md:text-[50px] leading-none tabular-nums">
              {formatBRL(CONFIG.precos.completo)}
            </p>

            {discountInfo && (
              <p className="mt-2 text-[13.5px] font-bold text-[#15803D] tabular-nums">
                Você economiza {formatBRL(discountInfo.economia)}
              </p>
            )}

            <div className="mt-5">
              <CtaButton onClick={onSelectCompleto}>QUERO O KIT COMPLETO →</CtaButton>
            </div>
          </div>
        </div>

        {/* CARD 2 — KIT SIMPLES (fundo creme, mais discreto) */}
        <div className="mt-6 bg-[#FFFBF5] rounded-[24px] border border-white/60 p-5 @md:p-7 text-left shadow-[0_18px_36px_-10px_rgba(80,5,12,0.3)]">
          <h3 className="font-display font-bold text-center text-[21px] text-[#2A1D21] uppercase">
            KIT SIMPLES
          </h3>
          <p className="mt-1 text-center text-[13.5px] text-[#66575B]">
            Tudo o que você precisa para colorir com as crianças!
          </p>

          <ul className="mt-5 space-y-2.5 text-[14.5px] text-[#3B2E32]">
            <li className="flex items-start gap-2.5">
              <CheckBadge tone="green" />
              <span>{CONFIG.quantidade.simples} atividades de Natal</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckBadge tone="green" />
              <span>Traço limpo, pronto para imprimir em A4</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckBadge tone="green" />
              <span>Acesso ao app Colora</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckBadge tone="green" />
              <span>Acesso imediato</span>
            </li>
          </ul>

          <div className="mt-6 pt-4 border-t border-[#EFE5DB] text-center">
            <p className="font-display font-bold text-[36px] text-[#2A1D21] leading-none tabular-nums">
              {formatBRL(CONFIG.precos.simples)}
            </p>

            <div className="mt-4">
              <CtaButton variant="outline" onClick={onSelectSimples}>
                QUERO ESTE KIT
              </CtaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// 11) GARANTIA
// =============================================================================
export function GuaranteeSection() {
  return (
    <section className="cv-auto py-10 px-4 @2xl:py-14 bg-white">
      <div className="max-w-[640px] mx-auto card-soft border border-[#E5F7EB] p-6 @md:p-7 flex flex-col @md:flex-row items-center gap-5 text-center @md:text-left">
        {/* Selo verde redondo "7 dias" */}
        <div className="w-[88px] h-[88px] rounded-full bg-green-cta text-white flex flex-col items-center justify-center shrink-0 shadow-[0_10px_24px_rgba(34,197,94,0.35)]">
          <ShieldCheck className="w-6 h-6 mb-0.5" aria-hidden="true" />
          <span className="font-display font-bold text-[19px] leading-none">7 dias</span>
        </div>

        <p className="text-[15px] @md:text-[16px] leading-relaxed text-[#382C30] font-medium">
          <strong className="font-bold text-[#15803D]">Compre sem risco.</strong> Se em até 7 dias
          você não gostar do material, devolvemos 100% do seu dinheiro, sem perguntas.
        </p>
      </div>
    </section>
  );
}

// =============================================================================
// 12) "CONHEÇA A ESPECIALISTA"
// =============================================================================
export function SpecialistSection() {
  const { especialista } = CONFIG;

  return (
    <section className="cv-auto py-11 px-4 @2xl:py-16 bg-gradient-to-b from-white to-[#FFF7F7]">
      <div className="max-w-[920px] mx-auto">
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFE4E8] text-[#C1121F] text-[11.5px] font-extrabold uppercase tracking-wider">
            CONHEÇA A CRIADORA
          </span>
          <h2 className="mt-3 font-display font-bold text-[#1F171A] text-[26px] @md:text-[32px] @2xl:text-[36px] leading-tight">
            A pessoa por trás da diversão!
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 @2xl:grid-cols-12 gap-7 @2xl:gap-10 items-center">
          {/* Foto à esquerda (acima do texto no celular) */}
          <div className="@2xl:col-span-5">
            <div className="aspect-[4/5] max-w-[340px] mx-auto rounded-[24px] overflow-hidden shadow-[0_18px_40px_-10px_rgba(31,23,26,0.18)] border-4 border-white">
              <MediaSlot
                item={{
                  src: especialista.foto,
                  legenda: `Foto de ${especialista.nome} (CONFIG.especialista.foto)`,
                }}
                tone="portrait"
                badgeText={especialista.nome}
                imgPosition="top"
                className="w-full h-full rounded-[20px]"
              />
            </div>
          </div>

          {/* Texto à direita (abaixo da foto no celular) */}
          <div className="@2xl:col-span-7 text-[15.5px] @md:text-[16px] leading-relaxed text-[#382C30]">
            <p>{especialista.texto}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// 13) FAQ EM ACORDEÃO (9 ITENS, SÓ UM ABERTO POR VEZ)
// =============================================================================
const FAQ_ITEMS = [
  {
    q: "1. Recebo alguma coisa na minha casa?",
    a: "Não. O material é 100% digital (PDF). Você baixa e imprime em casa.",
  },
  {
    q: "2. Preciso de impressora?",
    a: "Sim, ou você pode levar o PDF a uma papelaria ou gráfica e imprimir lá.",
  },
  {
    q: "3. Qual papel devo usar?",
    a: "O sulfite A4 comum funciona bem. Se for usar canetinha, prefira papel de 90g para não borrar.",
  },
  {
    q: "4. Posso imprimir quantas vezes quiser?",
    a: "Sim, para uso pessoal e familiar. É proibido revender ou compartilhar o material.",
  },
  {
    q: "5. Serve para crianças e adultos?",
    a: "Sim! Tem desenhos de traço mais grosso para os pequenos e desenhos mais detalhados, como as mandalas natalinas, para quem gosta de relaxar colorindo.",
  },
  {
    q: "6. Funciona no celular?",
    a: "O app Colora funciona no celular e no computador. Para imprimir, você precisa de uma impressora ou levar o PDF a uma papelaria.",
  },
  {
    q: "7. Quando vou receber?",
    a: "Logo depois da aprovação do pagamento, por e-mail. No Pix, a aprovação é imediata.",
  },
  {
    q: "8. Como acesso o material?",
    a: "Você recebe no e-mail da compra o acesso ao app Colora, onde ficam o livro e os bônus.",
  },
  {
    q: "9. E se eu não gostar?",
    a: "Você tem 7 dias de garantia. Se não gostar, devolvemos 100% do valor.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="cv-auto py-11 px-4 @2xl:py-16">
      <div className="max-w-[740px] mx-auto">
        <h2 className="font-display font-bold text-center text-[#1F171A] text-[25px] @md:text-[30px] leading-tight">
          Perguntas Frequentes
        </h2>

        <div className="mt-7 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-btn-${idx}`;

            return (
              <div
                key={idx}
                className="card-soft border border-[#F5E6E9] overflow-hidden transition-shadow"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-semibold text-[15px] @md:text-[16px] text-[#1F171A] leading-snug">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-red-grad text-white"
                        : "bg-[#FFE4E8] text-[#C1121F]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4 stroke-[2.8]" />
                    ) : (
                      <Plus className="w-4 h-4 stroke-[2.8]" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-4 pt-0 text-[14.5px] leading-relaxed text-[#524347] border-t border-[#FAF0F2]"
                  >
                    <p className="pt-3">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// 14) BOTÃO FINAL + RODAPÉ ESCURO
// =============================================================================
export function FinalCtaAndFooter() {
  return (
    <>
      <section className="py-12 px-4 @2xl:py-16 bg-gradient-to-b from-transparent to-[#FFF2F3] text-center">
        <div className="max-w-[540px] mx-auto">
          <h2 className="font-display font-bold text-[#1F171A] text-[26px] @md:text-[32px] leading-tight">
            Garanta o seu antes do Natal
          </h2>

          <div className="mt-6 max-w-[380px] mx-auto">
            <CtaButton href="#ofertas">QUERO O NATAL ENCANTADO →</CtaButton>
          </div>
        </div>
      </section>

      <footer className="w-full bg-dark-grad text-white/80 py-9 px-4 text-center">
        <div className="max-w-[780px] mx-auto space-y-3">
          <p className="font-display font-bold text-white text-[22px] tracking-wide">
            {CONFIG.rodape.marca}
          </p>

          <p className="text-[13px] text-white/75">Produto digital.</p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] pt-1">
            <a
              href={CONFIG.links.termos}
              className="underline decoration-white/40 hover:text-white transition-colors"
            >
              Termos de uso
            </a>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <a
              href={CONFIG.links.privacidade}
              className="underline decoration-white/40 hover:text-white transition-colors"
            >
              Política de privacidade
            </a>
          </div>

          <p className="pt-2 text-[12px] text-white/55">© 2026 {CONFIG.rodape.marca}</p>
        </div>
      </footer>
    </>
  );
}
