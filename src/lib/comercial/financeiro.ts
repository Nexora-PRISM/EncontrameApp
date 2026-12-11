/**
 * Financeiro: valores em centavos, situação de cobranças e a interface que um meio de pagamento terá de cumprir.
 * Nenhum meio de pagamento está ligado: sem credenciais, sem chaves e sem transações (PAGAMENTOS.md explica o que falta).
 */

export const formatBRL = (cents: number): string =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);

export type ChargeStatus = 'pendente' | 'paga' | 'falhou' | 'reembolsada' | 'cancelada' | 'em_disputa';
export type SubscriptionStatus = 'ativa' | 'pendente_pagamento' | 'cancelada' | 'encerrada';
export type PaymentMethod = 'pix' | 'cartao' | 'boleto';

export type ChargeRequest = { companyId: string; amountCents: number; description: string; method: PaymentMethod; idempotencyKey: string };
export type Charge = { id: string; status: ChargeStatus; amountCents: number; method: PaymentMethod; createdAt: string; pixCopyPaste?: string };

/** Evento de webhook já conferido (assinatura do provedor validada no servidor, nunca no app). */
export type PaymentWebhookEvent = { providerEventId: string; chargeId: string; status: ChargeStatus; occurredAt: string };

/**
 * O que um adaptador (Mercado Pago, Pagar.me, Stripe, Pix direto pelo banco) precisa oferecer. Implementação só no
 * servidor: o app nunca guarda chave de pagamento.
 */
export interface PaymentGateway {
  readonly provider: 'mercado_pago' | 'pagarme' | 'stripe' | 'pix_banco';
  createCharge(request: ChargeRequest): Promise<Charge>;
  refund(chargeId: string, amountCents?: number): Promise<Charge>;
  cancel(chargeId: string): Promise<Charge>;
  createSubscription(companyId: string, planId: string, method: PaymentMethod): Promise<{ id: string; status: SubscriptionStatus }>;
  cancelSubscription(subscriptionId: string): Promise<{ id: string; status: SubscriptionStatus }>;
  /** Confere a assinatura do webhook e devolve o evento, ou null se não for válido. */
  parseWebhook(rawBody: string, signature: string): PaymentWebhookEvent | null;
}

export class PaymentNotConfiguredError extends Error {
  constructor() {
    super('payment_not_configured');
  }
}

/** Único "meio de pagamento" deste código: recusa tudo, de propósito. */
export const notConfiguredGateway: PaymentGateway = {
  provider: 'pix_banco',
  createCharge: async () => {
    throw new PaymentNotConfiguredError();
  },
  refund: async () => {
    throw new PaymentNotConfiguredError();
  },
  cancel: async () => {
    throw new PaymentNotConfiguredError();
  },
  createSubscription: async () => {
    throw new PaymentNotConfiguredError();
  },
  cancelSubscription: async () => {
    throw new PaymentNotConfiguredError();
  },
  parseWebhook: () => null,
};

/** Transições de cobrança aceitas pela conciliação (webhook repetido ou fora de ordem não volta a situação). */
const CHARGE_TRANSITIONS: Record<ChargeStatus, ChargeStatus[]> = {
  pendente: ['paga', 'falhou', 'cancelada'],
  paga: ['reembolsada', 'em_disputa'],
  falhou: ['pendente'],
  reembolsada: [],
  cancelada: [],
  em_disputa: ['paga', 'reembolsada'],
};

export const chargeTransitionAllowed = (from: ChargeStatus, to: ChargeStatus): boolean => from === to || CHARGE_TRANSITIONS[from].includes(to);

/** Aplica eventos de webhook em ordem, ignorando repetidos (mesmo `providerEventId`) e transições inválidas. */
export function reconcileCharge(initial: ChargeStatus, events: PaymentWebhookEvent[]): { status: ChargeStatus; applied: number; ignored: number } {
  const seen = new Set<string>();
  let status = initial;
  let applied = 0;
  let ignored = 0;
  for (const event of [...events].sort((a, b) => a.occurredAt.localeCompare(b.occurredAt))) {
    if (seen.has(event.providerEventId) || !chargeTransitionAllowed(status, event.status)) {
      ignored += 1;
      continue;
    }
    seen.add(event.providerEventId);
    if (event.status !== status) applied += 1;
    status = event.status;
  }
  return { status, applied, ignored };
}
