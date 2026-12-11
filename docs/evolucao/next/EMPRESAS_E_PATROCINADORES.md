# Empresas e patrocinadores

Tudo pronto em demonstração na branch `evolucao-comercial`. Documentação completa em [`../comercial/`](../comercial/README.md).

| Pedido | Onde está |
|---|---|
| 15.1 Cadastro empresarial (nome, CNPJ, responsável, contato, categoria, documentos, situação, aprovação) | Portal `/empresas/painel`; documentos "Em breve" (dependem de armazenamento) |
| 15.2 Painel empresarial (campanhas, anúncios, resultados, planos, pagamentos futuros, suporte, regras) | Portal: Resumo, Empresa, Campanhas, Plano; regras em "Configurações e atividades" |
| 15.3 Formatos (publicação, stories, carrossel, interativa, vitrine, cupons, benefícios, institucional, social) | `/empresas`, `/empresas/<id>`, `/beneficios`, `/impacto` |
| Proibições (vídeo obrigatório, pop-up, anúncio no mapa ou em alertas, imitação de emergência, notificação comercial, uso de casos) | Regras e testes em `src/lib/comercial` e teste de isolamento |
| 16. Encontra-me Parceiros (categorias, propostas, planos de apoio, contrapartidas, contratos, relatórios, histórico) | `/parceiros` e painel `/equipe/comercial` › Parceiros |
| 17. Encontra-me Impacto | `/impacto` |
| 18. Encontra-me Benefícios | `/beneficios` |

Nenhuma organização real é apresentada como parceira. BNDES, Banco do Brasil, Fundação Banco do Brasil, Coca-Cola e
outras citadas no pedido **não aparecem** no app: propostas para elas são trabalho comercial, sem presumir edital.
