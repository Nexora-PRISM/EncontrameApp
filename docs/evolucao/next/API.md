# API

O app não fala com nenhum serviço novo sem contrato. Os contratos ficam:

| Onde | O quê |
|---|---|
| [`../CONTRATOS-API.md`](../CONTRATOS-API.md) | Etapas 1 a 10, Vision, Central, Nossos apoiadores, trajeto e link de acompanhamento |
| [`../comercial/API.md`](../comercial/API.md) | Ecossistema comercial (pessoas, portal da empresa, painel Nexora Prism) |
| Abaixo | Endpoints propostos pelos módulos NEXT |

## Propostos (não existem)

| Método | Caminho | Módulo | Resposta |
|---|---|---|---|
| GET | `/Notification/inbox?page=` | Central de alertas | lista paginada |
| POST | `/Notification/inbox/read` `{ ids }` (lista vazia = todos) | Central de alertas | central atualizada |
| PUT | `/Notification/preferences` | Central de alertas | preferências |
| GET | `/SightingReport/{caseId}/groups` | Avistamentos (equipe) | grupos de relatos |
| GET | `/MissingPerson/mine` · `/MissingPerson/{id}/guardian-view` | Painel da família | casos e visão do responsável |
| POST | `/MissingPerson/{id}/request` | Painel da família | `{ requestId, receivedAt }` |
| POST | `/MissingPerson/{id}/short-link` · GET `/c/{code}` | Compartilhamento | código · redirecionamento |
| GET/DELETE | `/Auth/sessions` · `/Auth/sessions/{id}` | Segurança | sessões |
| GET | `/Auth/access-log` | Segurança | acessos |
| POST | `/Auth/passkey/register` · `/Auth/passkey/login` | Segurança | WebAuthn |
| POST | `/Assistant/message` `{ text }` | Assistente | `{ text, route, routeLabel, refused, details }`; `route` só da lista permitida |
| GET | `/Transparency/summary` | Transparência | totais com `measured`/`estimated` |
| GET | `/SearchNetwork/regions` | Mapa | contagens por região |

O app de `evolucao-next` já chama estes caminhos pelo repositório axios (`src/services/next/next.axios.repository.ts`)
quando a chave está ligada e os mocks desligados. Nenhum foi testado contra servidor: a API ainda não os tem. Tipos de
resposta em `src/services/next/next.types.ts`; regras que a API deve repetir em `src/lib/next/` (testadas).

Regras de sempre: `X-App-Key`, JWT quando há conta, "recebido" só com número e hora devolvidos pelo servidor,
leituras nunca abrem o modal de erro, ações usam o modal global.
