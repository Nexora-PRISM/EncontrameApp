# Central inteligente de alertas

**Situação:** notificações publicadas; histórico e preferências avançadas propostos. **Carregamento:** essencial.

| Campo | Conteúdo |
|---|---|
| Objetivo | Organizar o que a pessoa recebe, sem excesso e sem confundir com publicidade |
| Já existe | Casos perto, novos na região, acompanhar caso, lembrete local, preferências no aparelho, tudo desligado por padrão, textos sem nome, idade ou foto |
| Propostas | Histórico das notificações dentro do app; região escolhida (cidade ou bairro, além do GPS); categorias; frequência (imediato ou resumo diário, que o servidor já prevê); som por categoria; marca de urgente só para alerta de desaparecimento |
| Regras | Desaparecimento tem prioridade sobre tudo; **nenhuma notificação comercial** (testado no módulo comercial) |
| Arquitetura | Tela `/notificacoes` com `services/notifications` (mock + axios); preferências continuam em `lib/notification-prefs.ts` |
| Modelo de dados | `notification_inbox` (conta, tipo, caso, criada, lida), sem texto com dados da pessoa |
| API | `GET /Notification/inbox`, `POST /Notification/inbox/{id}/read`, `PUT /Notification/preferences` |
| Segurança | O histórico mostra o mesmo texto genérico do aviso; detalhes só ao abrir o caso |
| Desempenho | Lista paginada; nada roda em segundo plano além do que já existe |
| Custo | Expo Push (já usado); sem custo novo previsto |
| Ativação | Endpoints na API e `EXPO_PUBLIC_ENABLE_PUSH_NOTIFICATIONS` (já existente) |
| Testes | Prioridade, ausência de comercial, histórico vazio × falhou |
| Riscos | Excesso de avisos: limite por dia e resumo |
| Plano | Etapa 1 |
