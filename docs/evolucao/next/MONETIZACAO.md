# Monetização e sustentabilidade

Detalhes em [`../comercial/MODELO_COMERCIAL.md`](../comercial/MODELO_COMERCIAL.md),
[`PLANOS_EMPRESARIAIS.md`](../comercial/PLANOS_EMPRESARIAIS.md) e [`PAGAMENTOS.md`](../comercial/PAGAMENTOS.md).

| Fonte (pedido) | Situação |
|---|---|
| 1. Publicidade empresarial · 2. Campanhas patrocinadas | Pronto em evolução (demonstração), sem cobrança |
| 3. Planos empresariais | Configuráveis no painel; **sem preço fixado** |
| 4. Patrocínios institucionais · 5. Parcerias estratégicas · 6. Campanhas corporativas | Página de Parceiros e proposta por e-mail; contratos fora do app |
| 7. Licenciamento institucional · 10. Serviços empresariais | Só documentado |
| 8. Apoio voluntário · 9. Recursos adicionais opcionais | Não implementado (assinatura de pessoas desligada; ver `CLAUDE.md`) |

Provedores citados (Mercado Pago, Pagar.me, Stripe, Pix, webhooks): só a interface `PaymentGateway` e a conciliação
testada existem. **Nenhuma conta, chave, token ou transação real.**

## Regra essencial (no código)

Nenhum plano pago bloqueia: publicar alerta, receber alertas, "Pedir ajuda", alerta de emergência, compartilhar
localização, trajeto, avisos de segurança, cadastrar desaparecimento, relatar avistamento, participação comunitária e
informações essenciais (`ALWAYS_FREE_FEATURES`, `canBePaidFeature`, testados).
