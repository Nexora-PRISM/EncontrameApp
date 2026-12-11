# Riscos e pendências

## Riscos

| Risco | Impacto | Mitigação |
|---|---|---|
| Linha de evolução atrás da `main` | Conflitos na integração | Rebase/merge numa branch nova, checagem completa e prints |
| Dois backends (Node.js nas evoluções, .NET oficial) | Retrabalho | Decidir onde cada contrato será implementado antes da Etapa 1 |
| Pacote web cresce com cada módulo | Site mais lento | Orçamento em `PERFORMANCE_BUDGET.md`; async routes no web |
| Publicidade confundida com segurança | Perda de confiança | Regras e teste de isolamento; ativação comercial separada |
| Dados fictícios em produção | Informação falsa | Chaves desligadas; mocks só com `EXPO_PUBLIC_USE_MOCKS` |
| Promessas da IA | Orientação errada | Limites no servidor; sempre a fonte; 190/180 em emergência |
| Mapa 3D em celulares básicos | Travamentos | Só no computador e sob demanda |

## Pendências

| Item | Classificação |
|---|---|
| API de todos os módulos de evolução e do comercial | Depende de serviço externo (API) |
| Provedor de pagamento | Depende de credenciais |
| Provedor de IA para o assistente | Depende de credenciais |
| Textos legais, RIPD, CDC, CONAR, ECA | Depende de aprovação jurídica |
| Convênios (Vision, Central, Connect) | Depende de autorização externa |
| Integrar à `main` e publicar | Depende de autorização da Nexora Prism |
| Medição no Android (tamanho, abertura, memória) | Não testado (exige build nativo e aparelho) |
| Marcador próprio de empresa no mapa | Pendente (o mapa atual não foi alterado) |
| Seção 16 do primeiro documento comercial | Não veio no arquivo; coberta pelo item 16 do Prompt Mestre |
| Primeiro anexo do Prompt Mestre parou no item 23 | O segundo anexo (itens 20 a 28) foi tratado como continuação |
