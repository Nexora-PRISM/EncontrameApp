# Central de avistamentos

**Situação:** pronta em evolução; duplicados propostos. **Carregamento:** essencial.

| Campo | Conteúdo |
|---|---|
| Objetivo | Receber relatos de forma organizada e segura para a análise da equipe |
| Já existe (evolução) | Relato com data, horário, local aproximado, descrição, roupa, direção, foto opcional; número e status; "Meus relatos"; análise e proteção contra fraudes no Painel da equipe |
| Propostas | Apontar **possíveis duplicados** (mesmo caso, até 300 m e 2 h) e **agrupar parecidos** para a equipe; sinalizar relato incompleto; vídeo curto só quando a API puder guardar |
| Arquitetura | Regra pura `lib/sighting-similarity.ts` (testada) usada no Painel da equipe; o servidor faz o mesmo ao receber |
| Modelo de dados | `sighting_report.group_id` (grupo de relatos parecidos), histórico de mudanças de status |
| API | `GET /SightingReport/{caseId}/groups` (equipe) |
| Segurança | Local exato só para a equipe; quem relatou nunca aparece para a família nem para o público |
| Desempenho | Comparação no servidor; o app só mostra o resultado |
| Ativação | Endpoints da etapa 1 da evolução já descritos em `../CONTRATOS-API.md` |
| Testes | Duplicados por distância e tempo, nunca juntar casos diferentes |
| Riscos | Juntar relatos errados: a equipe confirma; nada é juntado automaticamente |
| Plano | Etapa 1 |
