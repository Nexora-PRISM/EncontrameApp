# Pagamentos

> **Nada está ligado.** Não há conta em provedor, chave, token, transação ou conta financeira conectada. O app não
> cobra nada nesta versão. Nenhuma integração é apresentada como funcionando.

## O que existe no código

`src/lib/comercial/financeiro.ts`:

- `PaymentGateway`: interface única para qualquer provedor (criar cobrança, consultar, cancelar, validar webhook).
- `notConfiguredGateway`: a única implementação. Toda chamada lança `PaymentNotConfiguredError`. Testado.
- `chargeTransitionAllowed` e `reconcileCharge`: estados da cobrança (pendente, paga, falhou, reembolsada, cancelada,
  em disputa) e conciliação por eventos de webhook, ignorando eventos repetidos e transições impossíveis. Testado.
- `formatBRL`: valores em centavos, exibidos em reais.

No portal, "Assinatura do plano", "Faturas" e "Pix, cartão e boleto" aparecem como **Em breve**. No painel da
equipe, "Financeiro" também.

## Como ligar um provedor no futuro (no servidor, nunca no app)

1. Escolher o provedor (Mercado Pago, Pagar.me, Stripe ou Pix direto pelo banco). Custos e taxas dependem de proposta.
2. Implementar `PaymentGateway` **na API**. Chaves só em segredo do servidor (nunca em `EXPO_PUBLIC_*`).
3. Webhook com assinatura verificada, idempotência por `provider_event_id` e `idempotency_key` por cobrança.
4. Testes em ambiente sandbox do provedor, depois em produção com valores mínimos.
5. Notas fiscais e conciliação contábil fora do app.

Compra dentro do app para pessoas continua proibida até existir cobrança pela loja (Google Play Billing) e a API de
assinaturas (ver `CLAUDE.md`).
