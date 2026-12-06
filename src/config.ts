// =============================================================================
// CONFIG — EDITE TUDO AQUI SEM MEXER NO LAYOUT
// Troque datas, preços, links de checkout, imagens (/img/*.webp) e textos aqui.
// Qualquer imagem com src: "" exibe um placeholder colorido com a legenda.
// =============================================================================

export interface ImageItem {
  /** Caminho da imagem WebP (ex: "/img/hero-1.webp"). Deixe "" para exibir placeholder. */
  src: string;
  /** Legenda do placeholder e texto alternativo (alt) para acessibilidade. */
  legenda: string;
  /** Largura sugerida em px (usado nos prints de depoimentos). */
  largura?: number;
}

export interface BonusItem {
  numero: number;
  nome: string;
  descricao: string;
  valorOriginal: number;
}

export interface BuyerNotificationItem {
  nome: string;
  cidadeEstado: string;
  pacote: "Kit Completo" | "Kit Completo + Pack Ano Todo";
  tempo: string;
}

export const CONFIG = {
  // 1. CRONÔMETRO DA OFERTA RELÂMPAGO (em minutos — regressivo MM:SS)
  cronometroMinutos: 15,
  prazoFinal: "2026-12-24T23:59:59-03:00",
  mostrarBarraTopo: true,

  // 2. AVALIAÇÕES NO HERO (acima da headline e abaixo da faixa do cronômetro)
  avaliacoes: {
    mostrar: true,
    nota: 5,
    quantidade: 2231,
    avatares: [
      "/img/avatar-1.webp",
      "/img/avatar-2.webp",
      "/img/avatar-3.webp",
    ] as string[],
  },

  // 3. QUANTIDADES (o multiplicador "5x mais" é calculado automaticamente)
  quantidade: {
    atividadesHero: 250,
    completo: 250,
    simples: 50,
  },

  // 4. PREÇOS EM REAIS (formatados automaticamente em pt-BR com vírgula)
  precos: {
    simples: 10,
    completo: 29.9,
    completoDesconto: 19.9, // Preço especial do Kit Completo liberado na roleta
    pack: 10, // +R$ 10,00 no pop-up do Kit Completo (total R$ 39,90)
    // Deixe null para NÃO mostrar "de R$ X", "% de desconto" nem "Você economiza".
    // Só preencha (ex: 49.9) se houver um preço anterior real.
    precoDeCompleto: null as number | null,
  },

  // 5. LINKS DE CHECKOUT — LINKS REAIS DA CAKTO
  checkout: {
    simples: "https://pay.cakto.com.br/3doo7oy", // Kit Simples — R$ 10,00
    completo: "https://pay.cakto.com.br/gdtwz99_1419067", // Kit Completo — R$ 29,90
    completoDesconto: "https://pay.cakto.com.br/5ya5yps", // Pop-up do Kit Simples (Completo com desconto) — R$ 19,90
    completoPack: "https://pay.cakto.com.br/3g3kxzk", // Pop-up do Kit Completo (+R$ 10,00) — R$ 39,90
    simplesPack: "https://pay.cakto.com.br/3g3kxzk",
  },

  // 6. POP-UP DO PACOTE EXTRA (se false, pula o upsell e vai direto ao checkout)
  upsellAtivo: true,

  // 7. CRIADORA (Seção "Conheça a Criadora")
  especialista: {
    nome: "Sabrina Vieira",
    texto:
      "Sempre amei desenhar, então criei essas ilustrações de Natal porque acredito que infância boa tem cheiro de lápis de cor, não brilho de tela. Como sei na prática o quanto é difícil manter as crianças entretidas nas férias sem recorrer ao celular, juntei minha paixão pelo design com a experiência em sala de aula para fazer +250 atividades com traços pensados para prender a atenção dos pequenos de verdade. Ver tantas mães conseguindo descansar enquanto os filhos se divertem longe das telas é o que faz esse trabalho valer tanto a pena.",
    foto: "/img/criadora.webp",
  },

  // 8. IMAGENS — TODAS OTIMIZADAS EM .webp DENTRO DE /public/img/
  imagens: {
    // Slides do mockup vertical no Hero (7 imagens)
    heroSlides: [
      { src: "/img/hero-1.webp", legenda: "Natal Encantado — +250 Atividades de Natal em PDF A4" },
      { src: "/img/hero-2.webp", legenda: "Amostra das ilustrações natalinas para imprimir e colorir" },
      { src: "/img/hero-3.webp", legenda: "Atividades criativas para manter as crianças longe das telas" },
      { src: "/img/hero-4.webp", legenda: "Desenhos em alta qualidade com traço limpo em A4" },
      { src: "/img/hero-5.webp", legenda: "Moldes e bônus exclusivos de Natal para montar em família" },
      { src: "/img/hero-6.webp", legenda: "Jogos Natalinos, Cartinhas Mágicas e Diploma inclusos" },
      { src: "/img/hero-7.webp", legenda: "Acesso imediato pelo app Colora no celular ou computador" },
    ] as ImageItem[],

    // Seção "O QUE VOCÊ RECEBE:" — Carrossel infinito (9 imagens)
    oQueVoceRecebe: [
      { src: "/img/imagem-1.webp", legenda: "O que você recebe — Atividade de Natal 1" },
      { src: "/img/imagem-2.webp", legenda: "O que você recebe — Atividade de Natal 2" },
      { src: "/img/imagem-3.webp", legenda: "O que você recebe — Atividade de Natal 3" },
      { src: "/img/imagem-4.webp", legenda: "O que você recebe — Atividade de Natal 4" },
      { src: "/img/imagem-5.webp", legenda: "O que você recebe — Atividade de Natal 5" },
      { src: "/img/imagem-6.webp", legenda: "O que você recebe — Atividade de Natal 6" },
      { src: "/img/imagem-7.webp", legenda: "O que você recebe — Atividade de Natal 7" },
      { src: "/img/imagem-8.webp", legenda: "O que você recebe — Atividade de Natal 8" },
      { src: "/img/imagem-9.webp", legenda: "O que você recebe — Atividade de Natal 9" },
    ] as ImageItem[],

    // Seção Depoimentos — Carrossel infinito de prints (6 imagens)
    prints: [
      { src: "/img/depoimento-1.webp", legenda: "Depoimento de cliente 1 sobre o Natal Encantado" },
      { src: "/img/depoimento-2.webp", legenda: "Depoimento de cliente 2 sobre o Natal Encantado" },
      { src: "/img/depoimento-3.webp", legenda: "Depoimento de cliente 3 sobre o Natal Encantado" },
      { src: "/img/depoimento-4.webp", legenda: "Depoimento de cliente 4 sobre o Natal Encantado" },
      { src: "/img/depoimento-5.webp", legenda: "Depoimento de cliente 5 sobre o Natal Encantado" },
      { src: "/img/depoimento-6.webp", legenda: "Depoimento de cliente 6 sobre o Natal Encantado" },
    ] as ImageItem[],

    // Card Kit Completo na seção Escolha Seu Kit
    kitCompletoCapa: {
      src: "/img/kit-1.webp",
      legenda: "Kit Completo Natal Encantado (+250 Atividades e 5 Bônus)",
    } as ImageItem,

    // Pop-up D1 (Oferta do Kit Completo com desconto ao clicar no Kit Simples)
    popupSimplesCapa: {
      src: "/img/kit-2.webp",
      legenda: "Oferta Especial — Kit Completo com desconto e 5 bônus",
    } as ImageItem,

    // Pop-up D2 (Pack Colorir o Ano Todo ao clicar no Kit Completo)
    packCapa: {
      src: "/img/pack.webp",
      legenda: "Capa — Pack Colorir o Ano Todo (Mandalas, Bichinhos Fofos e Jardim e Flores)",
    } as ImageItem,
  },

  // 9. BÔNUS DO KIT COMPLETO (usados na seção de bônus, ofertas e Pop-up D1)
  bonus: [
    {
      numero: 1,
      nome: "Natal em 3D",
      descricao:
        "Moldes fofos para as crianças recortarem, dobrarem e montarem os próprios bonequinhos de Natal. O sorriso deles ao ver o personagem ficar em pé na mesa não tem preço.",
      valorOriginal: 19.9,
    },
    {
      numero: 2,
      nome: "Minha Árvore Encantada",
      descricao:
        "Enfeites prontos para colorir e pendurar na árvore de casa. Seu filho vai sentir um orgulho enorme de mostrar para toda a família a decoração que ele mesmo fez.",
      valorOriginal: 17.9,
    },
    {
      numero: 3,
      nome: "Diploma Bom Comportamento",
      descricao:
        "Um certificado especial do Papai Noel com o nome da criança para entregar na noite de Natal. Um gesto simples que faz os olhinhos brilharem e vira lembrança guardada com carinho.",
      valorOriginal: 14.9,
    },
    {
      numero: 4,
      nome: "Jogos Natalinos",
      descricao:
        "Jogos natalinos ilustrados para imprimir, recortar e juntar pais, filhos e avós em volta da mesa. Risadas garantidas enquanto todo mundo brinca junto longe das telas.",
      valorOriginal: 19.9,
    },
    {
      numero: 5,
      nome: "Cartinhas Mágicas",
      descricao:
        "Modelos encantadores de cartinhas para o Papai Noel e cartões natalinos para presentear quem a criança ama. Uma tradição linda para viver em família neste fim de ano.",
      valorOriginal: 14.9,
    },
  ] as BonusItem[],

  // 10. FATIAS DA ROLETA (8 fatias — todas representam itens reais do Kit Completo)
  // A roleta sempre para em uma das fatias "Kit Completo com desconto" (índices 2 ou 6).
  roletaFatias: [
    "Natal em 3D",
    "Bônus extra",
    "Kit Completo com desconto",
    "Mais ilustrações",
    "Jogos Natalinos",
    "Bônus extra",
    "Kit Completo com desconto",
    "Mais ilustrações",
  ] as readonly string[],

  // 11. NOTIFICAÇÕES DE COMPRADORES EM TEMPO REAL (canto superior direito a cada 1 min)
  notificacoesCompra: {
    ativo: true,
    intervaloSegundos: 60, // Aparece a cada 1 minuto desde que entrou no site
    duracaoSegundos: 7, // Tempo que cada notificação fica visível na tela
    compradores: [
      { nome: "Camila Souza", cidadeEstado: "São Paulo, SP", pacote: "Kit Completo + Pack Ano Todo", tempo: "agora mesmo" },
      { nome: "Juliana Mendes", cidadeEstado: "Curitiba, PR", pacote: "Kit Completo", tempo: "agora mesmo" },
      { nome: "Fernanda Ribeiro", cidadeEstado: "Belo Horizonte, MG", pacote: "Kit Completo + Pack Ano Todo", tempo: "há poucos segundos" },
      { nome: "Patrícia Oliveira", cidadeEstado: "Rio de Janeiro, RJ", pacote: "Kit Completo", tempo: "agora mesmo" },
      { nome: "Aline Costa", cidadeEstado: "Porto Alegre, RS", pacote: "Kit Completo + Pack Ano Todo", tempo: "agora mesmo" },
      { nome: "Mariana Lima", cidadeEstado: "Campinas, SP", pacote: "Kit Completo", tempo: "há poucos segundos" },
      { nome: "Beatriz Ferreira", cidadeEstado: "Florianópolis, SC", pacote: "Kit Completo + Pack Ano Todo", tempo: "agora mesmo" },
      { nome: "Renata Almeida", cidadeEstado: "Salvador, BA", pacote: "Kit Completo", tempo: "agora mesmo" },
      { nome: "Tatiane Pereira", cidadeEstado: "Goiânia, GO", pacote: "Kit Completo + Pack Ano Todo", tempo: "há poucos segundos" },
      { nome: "Vanessa Gomes", cidadeEstado: "Recife, PE", pacote: "Kit Completo", tempo: "agora mesmo" },
      { nome: "Larissa Nascimento", cidadeEstado: "Fortaleza, CE", pacote: "Kit Completo + Pack Ano Todo", tempo: "agora mesmo" },
      { nome: "Priscila Barbosa", cidadeEstado: "Brasília, DF", pacote: "Kit Completo", tempo: "há poucos segundos" },
      { nome: "Amanda Teixeira", cidadeEstado: "Ribeirão Preto, SP", pacote: "Kit Completo + Pack Ano Todo", tempo: "agora mesmo" },
      { nome: "Gabriela Vieira", cidadeEstado: "Joinville, SC", pacote: "Kit Completo", tempo: "agora mesmo" },
      { nome: "Letícia Duarte", cidadeEstado: "Vitória, ES", pacote: "Kit Completo + Pack Ano Todo", tempo: "há poucos segundos" },
      { nome: "Bruna Cardoso", cidadeEstado: "Maringá, PR", pacote: "Kit Completo", tempo: "agora mesmo" },
      { nome: "Carla Henrique", cidadeEstado: "Uberlândia, MG", pacote: "Kit Completo + Pack Ano Todo", tempo: "agora mesmo" },
      { nome: "Rafael Martins", cidadeEstado: "Sorocaba, SP", pacote: "Kit Completo", tempo: "há poucos segundos" },
      { nome: "Luciana Esteves", cidadeEstado: "Niterói, RJ", pacote: "Kit Completo + Pack Ano Todo", tempo: "agora mesmo" },
      { nome: "Débora Castro", cidadeEstado: "Caxias do Sul, RS", pacote: "Kit Completo", tempo: "agora mesmo" },
    ] as BuyerNotificationItem[],
  },

  // 12. SUPORTE, LINKS LEGAIS E RODAPÉ
  suporteEmail: "suporte@colora.com.br",
  links: {
    termos: "#",
    privacidade: "#",
  },
  rodape: {
    marca: "Colora",
    razaoSocialCnpj: "[Razão social · CNPJ]",
  },
};

// =============================================================================
// FUNÇÕES UTILITÁRIAS DE FORMATAÇÃO E CHECKOUT
// =============================================================================

/** Formata valor numérico em Reais no padrão pt-BR (ex: "R$ 19,90"). */
export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** Formata apenas o número com vírgula (ex: "19,90"). */
export function formatDecimalBR(value: number): string {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** Calcula quantas vezes o Kit Completo tem mais ilustrações que o Simples. */
export function getKitMultiplier(): string {
  const ratio = CONFIG.quantidade.completo / Math.max(1, CONFIG.quantidade.simples);
  return Number.isInteger(ratio)
    ? String(ratio)
    : ratio.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
}

/** Calcula desconto real caso CONFIG.precos.precoDeCompleto esteja preenchido. */
export function getCompletoDiscountInfo(): {
  precoDe: number;
  percentual: number;
  economia: number;
} | null {
  const { precoDeCompleto, completo } = CONFIG.precos;
  if (precoDeCompleto == null || precoDeCompleto <= completo) {
    return null;
  }
  const economia = Number((precoDeCompleto - completo).toFixed(2));
  const percentual = Math.round((economia / precoDeCompleto) * 100);
  return { precoDe: precoDeCompleto, percentual, economia };
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export type CheckoutTarget = keyof typeof CONFIG.checkout;

/** Dispara fbq('track', 'InitiateCheckout') caso o Meta Pixel esteja instalado. */
export function trackInitiateCheckout(target: CheckoutTarget): void {
  try {
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "InitiateCheckout", {
        content_name: target,
        currency: "BRL",
      });
    }
  } catch {
    // Nunca bloqueia o redirecionamento se o Pixel falhar
  }
}

/**
 * Dispara fbq('track', 'InitiateCheckout') se o Meta Pixel existir
 * e redireciona para o link configurado na mesma aba.
 */
export function trackAndRedirectCheckout(
  target: CheckoutTarget,
  onPlaceholderClick?: (target: CheckoutTarget) => void
): void {
  const url = CONFIG.checkout[target];
  trackInitiateCheckout(target);

  if (!url || url === "#") {
    onPlaceholderClick?.(target);
    return;
  }

  window.location.assign(url);
}
