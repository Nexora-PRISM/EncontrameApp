# Assistente inteligente Encontra-me

**Situação:** Sofia publicada; assistente de orientação proposto. **Carregamento:** sob demanda; a IA roda no servidor.

| Campo | Conteúdo |
|---|---|
| Objetivo | Ajudar a pessoa a usar o app: criar alerta, enviar avistamento, entender procedimentos, completar informações |
| Já existe | Sofia (conversa de apoio); IA de apoio para a equipe com sugestões, motivo e decisão humana (evolução) |
| Propostas | Assistente de orientação com respostas da Central de Ajuda, dicas para completar o cadastro ("falta a roupa que usava"), passo a passo do avistamento, atalhos que **abrem** telas (nunca executam ações) |
| Limites (obrigatórios) | Não confirma identidade, não encerra alerta, não acusa ninguém, não substitui autoridades, não decide sobre relatos, não divulga dado privado, sem reconhecimento facial |
| Arquitetura | App envia a mensagem para `POST /Assistant/message`; o servidor usa uma interface `AiProvider` (trocar de fornecedor = trocar a implementação). Respostas trazem texto e, no máximo, uma sugestão de tela (`route`) que o app valida numa lista permitida |
| Dependências | Nenhuma no app. No servidor, um provedor de IA (nenhum contratado nesta etapa) |
| Modelo de dados | Conversas não guardadas por padrão; se guardadas, 30 dias e sem dados de casos |
| API | `POST /Assistant/message` `{ text, screen }` → `{ reply, suggestion?: { route, label } }` |
| Segurança | Filtro de conteúdo (`content-moderation`), limite de mensagens, nenhuma chave no app |
| Desempenho | Tela própria, carregada só ao abrir; sem modelo no aparelho |
| Custo | Por uso do provedor (tokens); depende do fornecedor escolhido (não calculado) |
| Ativação | Escolha do provedor, contrato, testes de segurança das respostas, revisão jurídica |
| Testes | Lista permitida de rotas, recusa das ações proibidas, respostas sem dados pessoais |
| Riscos | Resposta errada sobre procedimento legal: sempre citar a fonte (Central de Ajuda) e indicar 190/180 em emergência |
| Plano | Etapa 2 |
