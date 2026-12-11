# Planos empresariais

Configuração inicial em `DEFAULT_PLAN_CONFIG` (`src/lib/comercial/assinaturas.ts`). A Nexora Prism muda preço e
limites no painel `/equipe/comercial` › Planos. **Nenhum preço está fixado no código** (`monthlyPriceCents: null`).

| Recurso | Básico | Pro | Premium |
|---|:-:|:-:|:-:|
| Perfil da empresa, fotos, contato | ✓ | ✓ | ✓ |
| Presença em "Perto de você" | ✓ | ✓ | ✓ |
| Campanhas | — | ✓ | ✓ |
| Promoções e benefícios | — | ✓ | ✓ |
| Estatísticas | — | ✓ | ✓ |
| Campanhas avançadas | — | — | ✓ |
| Várias unidades | — | — | ✓ |
| Relatórios completos | — | — | ✓ |
| Gestão da equipe | — | — | ✓ |
| Campanhas ativas ao mesmo tempo | 0 | 3 | 10 |
| Unidades / pessoas na equipe | 1 / 1 | 1 / 3 | 10 / 10 |

Regras (`validatePlanConfig`): preço nunca negativo, limites inteiros (unidades e equipe a partir de 1), todo plano
inclui o perfil da empresa. O portal bloqueia campanha quando o plano não inclui campanhas ou quando o limite de
campanhas ativas foi atingido.

## Assinaturas de pessoas

Desligadas (`USER_SUBSCRIPTIONS_ENABLED = false`). O `CLAUDE.md` registra o Premium para pessoas como demanda
futura dos sócios; ele não foi recriado aqui. Quando voltar: busca de pessoas e emergência continuam gratuitas e
não há compra dentro do app sem a cobrança pela loja e a API de assinaturas.

## Cobrança

Não existe. Ver `PAGAMENTOS.md`.
