# Painel da família ou responsável

**Situação:** proposto. **Carregamento:** sob demanda, só para responsáveis.

| Campo | Conteúdo |
|---|---|
| Objetivo | Dar a quem cadastrou o caso um lugar para acompanhar tudo, sem expor quem ajudou |
| Já existe | Linha do tempo (evolução), Central de Apoio às Famílias (orientação), correção por e-mail ao suporte |
| Propostas | Situação do alerta; relatos recebidos em resumo (quantidade, status, região aproximada); atualizações; compartilhar; pedir correção; pedir encerramento ("Encontrado") com confirmação da equipe; protocolos |
| Arquitetura | `/meus-casos/<id>` com controller próprio; reaproveita linha do tempo e cartaz |
| Modelo de dados | `case_guardian` (caso, conta, papel, desde), `case_request` (tipo, situação, justificativa) |
| API | `GET /MissingPerson/mine`, `GET /MissingPerson/{id}/guardian-view`, `POST /MissingPerson/{id}/request` |
| Segurança | Só contas ligadas ao caso; dados de quem relatou nunca vão para a família; auditoria de cada pedido |
| Desempenho | Tela sob demanda; sem atualização contínua |
| Ativação | Endpoints e regra de quem é responsável (quem cadastrou; outros só com aprovação) |
| Testes | Acesso negado a outras contas, nada de dados do relator |
| Riscos | Pessoa mal-intencionada se passar por família: vínculo declarado no cadastro e análise da equipe |
| Plano | Etapa 1 |
