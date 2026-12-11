# Como ativar no futuro (só com autorização da Nexora Prism)

Cada passo depende do anterior. Nenhum foi feito.

| # | Passo | Quem | Depende de |
|---|---|---|---|
| 1 | Sócios decidem ativar o ecossistema comercial e o escopo (quais partes) | Nexora Prism | — |
| 2 | Validação jurídica (ver `LGPD_E_SEGURANCA.md`): termos para empresas, política de publicidade, RIPD, CDC, CONAR, ECA | Jurídico | 1 |
| 3 | API: tabelas (`banco/`), endpoints (`API.md`) e testes unitários e de integração | Equipe da API | 1 |
| 4 | Armazenamento de arquivos privado (logotipos, imagens, documentos) | Equipe da API | 3 |
| 5 | Verificação de CNPJ (consulta manual pela equipe ou serviço contratado) | Nexora Prism | 3 |
| 6 | Integrar a branch `evolucao-comercial` à `main` por pull request, com revisão, resolvendo a diferença de base (a linha de evolução partiu da `main` de 30/10/2026) | Dono do app | 3 |
| 7 | Ligar `EXPO_PUBLIC_ENABLE_COMMERCIAL=true` só num ambiente de teste, com `EXPO_PUBLIC_USE_MOCKS=false`, e testar contra a API real | Dono do app | 6 |
| 8 | Ajustar a Central de Ajuda (`features/ajuda/help-content.ts`) com as respostas sobre Empresas e Benefícios | Dono do app | 7 |
| 9 | Cadastrar empresas reais verificadas; ativação comercial ainda desligada | Equipe | 7 |
| 10 | Ligar a ativação comercial no painel (com justificativa) | Administração Nexora Prism | 2, 9 |
| 11 | Pagamentos: escolher provedor, implementar `PaymentGateway` na API, testar em sandbox (`PAGAMENTOS.md`) | Nexora Prism + API | 2 |
| 12 | Publicar: nova versão do app e do site, decisão separada | Dono do app | tudo acima |

## Para desligar rapidamente

- Sem nova versão do app: desligar a ativação comercial no painel (nada comercial aparece para as pessoas).
- Com nova versão: `EXPO_PUBLIC_ENABLE_COMMERCIAL` vazio ou `false` remove as telas e as entradas do menu.
