# Histórico

## Antes desta etapa (já existia)

| Quando | Onde | O quê |
|---|---|---|
| Até 10/12/2026 | `main` (publicado) | App completo descrito em `DIAGNOSTICO_ATUAL.md`, incluindo grupos de apoio, notificações, biometria e o redesenho premium |
| 30/10 a 06/11/2026 | `evolucao` → `evolucao-trajeto` | Etapas 1 a 10, Vision, Central de Inteligência, revisão, novidades (apoiadores, ficha, chegada segura), trajeto compartilhado |
| 11/12/2026 | `evolucao-comercial` | Link de acompanhamento sem conta e assinatura com link para o site |

## Acrescentado nesta etapa (11/12/2026, `evolucao-comercial`)

| O quê | Tipo |
|---|---|
| Ecossistema comercial completo em demonstração (10 telas, regras, serviço, testes) | Código |
| `docs/evolucao/comercial/` (14 documentos e SQL proposto) | Documentação |
| `docs/evolucao/next/` (19 documentos e 11 módulos) | Documentação |
| Teste do fluxo da demonstração comercial e teste de isolamento do módulo | Testes |
| Chave comercial no build de demonstração, telas no teste de fumaça e nos prints | Checagem automática |

## Acrescentado na etapa seguinte (11/12/2026, `evolucao-next`, a partir da `evolucao-comercial`)

| O quê | Tipo |
|---|---|
| Demonstrações do NEXT: hub "Novidades em teste", Central de alertas, Painel da família, Mapa inteligente, Assistente de orientação (sem IA) e Transparência, atrás de `EXPO_PUBLIC_ENABLE_NEXT` | Código |
| Regras puras do NEXT em `src/lib/next/` e serviço com mock e contrato axios em `src/services/next/` | Código |
| Pendências do comercial: documentos de verificação, benefício criado pela empresa, equipe da empresa, mapa em "Perto de você" | Código |
| Variantes opcionais do `BrandMap` (local, grupo de pins, relevo); o mapa do Início não usa nenhuma delas | Código |
| Instagram @nexoraprism_ no Sobre e no rodapé do menu | Código |
| `tests/next-regras.test.mjs`, `tests/next-demonstracao.test.mjs` (com isolamento do NEXT) e `tests/comercial-pendencias.test.mjs` | Testes |
| Chave do NEXT no build de demonstração, rotas novas no teste de fumaça e nos prints; branch de revisão `evolucao-next-prints` | Checagem automática |

Só duas rotas novas entraram na lista de rotas com conta: `/central-alertas` e `/meus-casos`.

## Não alterado

`main`, `versao-original`, `desenvolvimento`, branches `feature/*`, configurações de hospedagem, arquivos de ambiente,
banco de dados, notificações, mapa, alertas, autenticação (só duas rotas novas entraram na lista de rotas com conta),
API oficial.
