# Contrato da API comercial (a criar)

> **Nenhum destes endpoints existe hoje.** O app já tem a implementação que os chama
> (`src/services/comercial/comercial.axios.repository.ts`), mas ela **não foi testada contra um servidor**. Enquanto
> a API não publicar o contrato, a chave `EXPO_PUBLIC_ENABLE_COMMERCIAL` fica desligada em produção.

Convenções do app: base `EXPO_PUBLIC_API_URL` (já com `/api`), cabeçalho `X-App-Key`, JWT quando há conta. Os
formatos de resposta são os tipos de `src/services/comercial/comercial.types.ts`. O servidor nunca devolve
`demo: true`.

## Pessoas (públicos, com `X-App-Key`; conta opcional)

| Método | Caminho | Corpo | Resposta | Regras no servidor |
|---|---|---|---|---|
| GET | `/Commercial/feed` | — | `CommercialFeed` | Só campanhas `campaignIsLive`; empresa verificada; ativação ligada; esconde denunciados (`hiddenByReports`) |
| GET | `/Commercial/company/{id}` | — | `CompanyPage` | 404 se não verificada |
| POST | `/Commercial/ad/{id}/like` · `/save` | — | `SponsoredAd` | Alterna; conta obrigatória |
| POST | `/Commercial/ad/{id}/vote` | `{ optionId }` | `SponsoredAd` | Um voto por conta; empresa vê só totais |
| POST | `/Commercial/company/{id}/follow` | — | `CompanyPage` | Conta obrigatória |
| POST | `/Commercial/event` | `TrackEventPayload` | 204 | Chave anônima diária derivada no servidor; aplica `METRIC_RULES`; sem conta no registro |
| GET | `/Commercial/benefit` | — | `BenefitItem[]` | Só `ativo` |
| POST | `/Commercial/benefit/{id}/save` | — | `BenefitItem` | Conta obrigatória |
| POST | `/Commercial/report` | `ReportPayload` | `{ reportId, receivedAt }` | Sem conta; limite por IP; golpe esconde na hora |
| GET | `/Commercial/impact` · `/place` | — | `ImpactCampaign[]` · `CommercialPlaceItem[]` | Lugares: no máximo 6 patrocinados (`MAP_LAYER_RULES`) |
| GET | `/Commercial/activity` | — | `CommercialActivity` | Conta obrigatória |
| GET/PUT | `/Commercial/preferences` | `AdPreferences` | `AdPreferences` | Interesses só de `DECLARED_INTERESTS` |

## Portal da empresa (conta obrigatória; papel `anunciante_*`)

| Método | Caminho | Corpo | Resposta | Regras |
|---|---|---|---|---|
| GET | `/Business/me` | — | `MyCompany` ou **204** | |
| PUT | `/Business/me` | `CompanyForm` (logotipo em data URL, até 300 KB) | `MyCompany` | `validateCompanyForm`; mudar dados de verificado volta a `incompleto` |
| POST | `/Business/me/submit` | — | `MyCompany` | `companyFormComplete` + `nextCompanyStatus` |
| GET/POST | `/Business/campaign` | `CampaignPayload` | `CampaignItem[]` / `CampaignItem` | Plano permite campanhas; `validateTargeting`; enquete 2–4 opções |
| POST | `/Business/campaign/{id}/{enviar|pausar|retomar|encerrar}` | — | `CampaignItem` | `can()`; empresa verificada; `adDraftCanBeSubmitted`; `validateSchedule`; limite do plano |
| GET | `/Business/campaign/{id}/stats` | — | `CampaignStats` | `aggregateAdEvents` + `regionBreakdown` |

Imagens: data URL de até 1,5 MB cada no corpo; o servidor guarda e devolve endereço próprio. Documentos de
verificação: endpoint de envio a definir junto com o armazenamento de arquivos.

## Painel Nexora Prism (conta da equipe; papel `equipe_*` ou `admin_nexora`)

| Método | Caminho | Corpo | Resposta |
|---|---|---|---|
| GET | `/CommercialAdmin/role` | — | `{ role }` (403 sem papel) |
| GET | `/CommercialAdmin/company` · `/campaign` · `/report` · `/plan` · `/partner` · `/finance` · `/audit` | — | listas do painel |
| POST | `/CommercialAdmin/company/{id}/decision` | `{ action, reason }` | `AdminCompany` |
| POST | `/CommercialAdmin/campaign/{id}/decision` | `{ action, reason }` | `AdminCampaign` |
| POST | `/CommercialAdmin/report/{id}/decision` | `{ decision: "mantido" | "retirado", reason }` | `AdminReport` |
| PUT | `/CommercialAdmin/plan/{plan}` | `PlanConfig` | `PlanConfigs` |
| GET/PUT | `/CommercialAdmin/activation` | `{ active, reason }` | `CommercialActivation` |

Toda decisão: `can()` pelo papel, justificativa de 10 a 500 letras quando tira algo do ar ou pede mudança, entrada
no histórico (`auditEntryValid`).

## Erros

400 `validation` (com os códigos das regras: `cnpj`, `title_required`, `forbidden_field` …) · 401 sem conta · 403
`not_allowed` · 404 · 409 `invalid_transition` · 429 `limit_reached`. Ações que falham usam o modal global de erro
do app; leituras mostram o estado da tela com "Tentar de novo".
