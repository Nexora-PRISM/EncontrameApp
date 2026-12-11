# Testes do ecossistema comercial

Só está marcado como aprovado o que foi **executado**. Tudo roda com dados fictícios.

## Executados

| Teste | Onde rodou | Resultado |
|---|---|---|
| Regras (`tests/comercial-regras.test.mjs`): CNPJ, estados da empresa, formulário, anúncio, conteúdo proibido, campanha, período, segmentação, lugares proibidos, benefícios, denúncias, planos, recursos sempre gratuitos, parceiros | Local (Node 22) e GitHub | **Aprovado** (23 testes) |
| Métricas, permissões, pagamentos, camada do mapa e **isolamento do módulo** (`tests/comercial-metricas-permissoes.test.mjs`) | Local e GitHub | **Aprovado** (13 testes) |
| Fluxo da demonstração (`tests/comercial-demonstracao.test.mjs`): feed identificado, curtir/salvar/votar, golpe tira benefício do ar, cadastro → verificação → aprovação com histórico, campanha validada → análise → aprovada → agendada (não aparece antes do início), anúncio com desaparecimento recusado, métricas só com totais, ativação desligada esconde tudo, planos sem preço negativo, financeiro não configurado | Local e GitHub | **Aprovado** (9 testes). O teste encontrou um erro real (decisão sobre denúncia sem justificativa), corrigido antes do envio |
| Pendências resolvidas (`tests/comercial-pendencias.test.mjs` e casos novos em `comercial-demonstracao`): documentos obrigatórios antes do envio, benefício em análise até aprovação e dentro do período, convites com limite do plano e sem repetição, responsável não sai da equipe | Local e GitHub (`evolucao-next`) | **Aprovado** |
| Todos os testes do app (`npm test`) | Local e GitHub | **Aprovado**: 193 de 193 na `evolucao-comercial`; 223 de 223 na `evolucao-next` |
| Traduções (`check-i18n --strict`) | Local e GitHub | **Aprovado**: 3.076 textos em inglês e espanhol, nenhum faltando |
| TypeScript e ESLint | GitHub | **Reprovado** no primeiro envio (`385fc22`: `absoluteFillObject` e ref lida na renderização) → corrigido → **Aprovado** a partir de `c6af23a` |
| Build web (o mesmo do site) e build de demonstração | GitHub | **Aprovado** (pacote de 5,5 MB; ver `../next/PERFORMANCE_BUDGET.md`) |
| Teste de fumaça: as 10 telas comerciais abrem com os dados esperados | GitHub (`5cd12c3` e `0f3eb13`) | **Aprovado**: 182 verificações ok. 1 falha **anterior a esta etapa** (`/pessoa/p2/cartaz` sem o texto "QR", que já falhava em `8d227db`) |
| Prints das telas (celular claro e escuro, computador) | GitHub, branch de revisão `evolucao-comercial-prints` | **Gerados e revisados** duas vezes; a primeira revisão levou ao polimento de `0f3eb13`, conferido na segunda |
| SQL proposto (`banco/`) | Postgres 16 local descartável, com tabelas simuladas | **Aprovado**: aplicado duas vezes sem erro; nunca no banco da API |
| Formatação (Biome) | GitHub (só informativo) | **Não aprovado**: o passo é informativo no projeto e já apontava 311 problemas antes desta etapa (357 depois). Não foi possível rodar o Biome aqui para corrigir |

## Não testado

| Item | Classificação |
|---|---|
| Aparelho Android ou iPhone de verdade | Não testado (exige build nativo) |
| Leitor de tela (TalkBack/VoiceOver) | Não testado; os botões têm nome acessível no código |
| Conexão lenta e API dormindo | Não testado para o comercial |
| API comercial e repositório axios | Depende de serviço externo (a API não existe) |
| Pagamentos | Depende de credenciais (nenhuma criada) |
| Textos legais e regras de publicidade | Depende de aprovação jurídica |
| Ativação em produção | Depende de autorização da Nexora Prism |

## Garantias de isolamento (testadas)

- Só o próprio módulo e as rotas dele importam o código comercial.
- Alerta de emergência, "Pedir ajuda", pessoa, cadastro de pessoa, trajeto, acompanhamento, chat, grupos e central
  de apoio não mencionam o módulo.
- `lib/notifications.ts` não tem nada comercial.
- Com a chave desligada, nenhuma consulta é feita e as entradas somem (por construção: `enabled: env.commercialEnabled`).
