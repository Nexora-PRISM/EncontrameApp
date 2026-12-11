# Testes e qualidade

Classificação pedida: **Testado e aprovado** · **Testado e reprovado** · **Não testado** · **Depende de serviço
externo** · **Depende de credenciais** · **Depende de aprovação jurídica** · **Depende de autorização da Nexora Prism**.

| Área | Situação | Detalhe |
|---|---|---|
| Integridade da aplicação atual | Testado e aprovado | A `main` não foi alterada; nenhum commit, merge ou deploy nela nesta etapa |
| Isolamento dos novos módulos | Testado e aprovado | Testes automáticos do comercial e do NEXT: só os próprios módulos os importam; Início, emergência, casos e notificações não tocam neles; o NEXT não depende do comercial |
| Regras de negócio | Testado e aprovado | 223 testes (`npm test`), local e no GitHub (`evolucao-next`, `443505c`) |
| Compatibilidade (tipos, lint, traduções, build web) | Testado e aprovado | Checagem automática do GitHub na `evolucao-comercial` e na `evolucao-next` |
| Demonstração | Testado e aprovado | Teste de fumaça na `evolucao-next`: 90 de 91 telas ok, incluindo as 7 rotas do NEXT; a falha é anterior (cartaz, texto "QR"). Fluxos do NEXT também no teste `next-demonstracao` |
| Mapa inteligente e "Perto de você" no navegador | Não testado (visual) | A checagem não tem chave do Google Maps, então o mapa aparece como "Defina a chave"; filtros, camadas, agrupamento e contagens foram conferidos pela regra e pela tela |
| Responsividade | Testado e aprovado (parcial) | Prints em 412 px (claro e escuro) e 1280 px; tablet não |
| Desempenho | Testado (só web) | Pacote web medido (`PERFORMANCE_BUDGET.md`); Android não medido |
| Formatação | Testado e reprovado | Passo informativo; diferenças de formatação já existiam e aumentaram |
| Dependências | Testado e aprovado | Nenhuma dependência nova |
| Conflitos com a `main` atual | Não testado | A linha de evolução ainda não foi atualizada com a `main` (ver riscos) |
| Celulares Android | Não testado | Exige build nativo |
| Acessibilidade com leitor de tela | Não testado | Nomes acessíveis no código; sem teste com TalkBack |
| Conexões lentas | Não testado | |
| Segurança (papéis, auditoria, justificativa) | Testado e aprovado (regras e demonstração) | Servidor: depende de serviço externo |
| APIs dos módulos | Depende de serviço externo | Nenhum endpoint novo existe |
| Pagamentos e IA | Depende de credenciais | Nenhuma conta ou chave criada |
| LGPD, publicidade, ECA, contratos | Depende de aprovação jurídica | Lista em `LGPD.md` |
| Integrar e publicar | Depende de autorização da Nexora Prism | |

Detalhes do comercial: [`../comercial/TESTES.md`](../comercial/TESTES.md). Testes das etapas anteriores:
[`../TESTES.md`](../TESTES.md).
