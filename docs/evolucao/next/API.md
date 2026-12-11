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
| POST | `/Notification/inbox/{id}/read` | Central de alertas | 204 |
| PUT | `/Notification/preferences` | Central de alertas | preferências |
| GET | `/SightingReport/{caseId}/groups` | Avistamentos (equipe) | grupos de relatos |
| GET | `/MissingPerson/mine` · `/MissingPerson/{id}/guardian-view` | Painel da família | casos e visão do responsável |
| POST | `/MissingPerson/{id}/request` | Painel da família | `{ requestId, receivedAt }` |
| POST | `/MissingPerson/{id}/short-link` · GET `/c/{code}` | Compartilhamento | código · redirecionamento |
| GET/DELETE | `/Auth/sessions` · `/Auth/sessions/{id}` | Segurança | sessões |
| GET | `/Auth/access-log` | Segurança | acessos |
| POST | `/Auth/passkey/register` · `/Auth/passkey/login` | Segurança | WebAuthn |
| POST | `/Assistant/message` | Assistente | `{ reply, suggestion? }` |
| GET | `/Transparency/summary` | Transparência | totais com `measured`/`estimated` |
| GET | `/SearchNetwork/regions` | Mapa | contagens por região |

Regras de sempre: `X-App-Key`, JWT quando há conta, "recebido" só com número e hora devolvidos pelo servidor,
leituras nunca abrem o modal de erro, ações usam o modal global.
