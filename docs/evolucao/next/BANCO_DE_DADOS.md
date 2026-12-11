# Banco de dados

> Nenhuma migração foi executada em banco da API (produção ou desenvolvimento). Tabelas só são criadas pela equipe da
> API, primeiro num banco de teste.

## Já preparado

| Módulo | Onde | Situação |
|---|---|---|
| Ecossistema comercial (20 tabelas) | [`../comercial/banco/001-ecossistema-comercial.sql`](../comercial/banco/001-ecossistema-comercial.sql) | SQL validado num Postgres 16 local descartável; nunca aplicado na API |
| Trajeto e link de acompanhamento | Branch `api-node-trajeto` / `api-node-comercial` (`db/migrations`) | Aplicado só no banco de teste dos testes automáticos da API em Node.js |
| Demais evoluções (relatos, linha do tempo, Vision, Central…) | `../CONTRATOS-API.md` | Contratos descritos; tabelas a cargo da API |

## Proposto pelos módulos NEXT

| Tabela | Módulo | Conteúdo | Privacidade |
|---|---|---|---|
| `notification_inbox` | Central de alertas | conta, tipo, caso, criada, lida | Sem texto com dados da pessoa |
| `notification_preference` | Central de alertas | região, categorias, frequência, som | Só da própria conta |
| `sighting_report.group_id` | Central de avistamentos | grupo de relatos parecidos | Só equipe |
| `case_guardian` · `case_request` | Painel da família | responsáveis e pedidos (correção, encerramento) | Auditoria de cada pedido |
| `short_link` | Compartilhamento | código, caso, criado, desativado | Código aleatório, sem dados |
| `refresh_token` (aparelho, último uso) · `access_log` | Segurança | sessões e acessos | Aparelho aproximado, sem localização |
| `passkey_credential` | Segurança | chave pública WebAuthn | Nenhum dado biométrico |
| `assistant_message` (opcional) | Assistente | conversa, 30 dias | Sem dados de casos |
| Visão agregada `transparency_summary` | Transparência | totais por período | Nada individual |
| `institution_api_key` | Connect | instituição, escopo, limite | Chave guardada só como hash |
