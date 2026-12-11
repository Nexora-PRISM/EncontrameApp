# Guia de ativação futura

Ativar = (1) autorização da Nexora Prism, (2) API pronta e testada, (3) validação jurídica quando houver dado
pessoal novo, (4) integração à `main` por pull request, (5) chave ligada num ambiente de teste, (6) publicação como
decisão separada.

## Chaves de evolução (todas desligadas em produção)

| Chave | Módulo | Depende de |
|---|---|---|
| `EXPO_PUBLIC_ENABLE_SIGHTING_REPORTS` | Relato completo e "Meus relatos" | API de relatos |
| `EXPO_PUBLIC_ENABLE_CASE_TIMELINE` | Linha do tempo completa | API da linha do tempo |
| `EXPO_PUBLIC_ENABLE_SEARCH_NETWORK` | Rede de busca e teia | API da rede |
| `EXPO_PUBLIC_ENABLE_VOLUNTEERS` | Quero ajudar | API de voluntários |
| `EXPO_PUBLIC_ENABLE_AI_ASSIST` | IA de apoio da equipe | API e provedor de IA |
| `EXPO_PUBLIC_ENABLE_VISION` | Encontra-me Vision | API, convênios, jurídico |
| `EXPO_PUBLIC_ENABLE_CENTRAL` · `EXPO_PUBLIC_ENABLE_CONFIDENTIAL_TIPS` | Central de Inteligência e pista confidencial | API, convênios, jurídico |
| `EXPO_PUBLIC_ENABLE_SUPPORTERS` | Nossos apoiadores | API de apoiadores e marcas autorizadas |
| `EXPO_PUBLIC_ENABLE_TRIP_SHARING` | Trajeto compartilhado e link de acompanhamento | API de trajeto, jurídico |
| `EXPO_PUBLIC_ENABLE_COMMERCIAL` | Ecossistema comercial | API comercial, jurídico, pagamentos (ver `../comercial/IMPLEMENTACAO_FUTURA.md`) |
| `EXPO_PUBLIC_ENABLE_NEXT` | Demonstrações do NEXT: central de alertas, painel da família, mapa inteligente, assistente e transparência | Endpoints de [API.md](API.md), regra de responsável, aprovação dos números, jurídico |
| `EXPO_PUBLIC_ENABLE_EMERGENCY_ALERT` · `EXPO_PUBLIC_ENABLE_PUSH_NOTIFICATIONS` | Já existem na `main` | API |

## Módulos propostos

Central de alertas, painel da família, mapa inteligente, assistente e transparência já têm demonstração em
`evolucao-next` (chave `EXPO_PUBLIC_ENABLE_NEXT`). Os outros continuam sem código.

| Módulo | Para ativar |
|---|---|
| Mapa inteligente | Implementar terreno, agrupamento e filtro em branch; prints antes e depois; medir peso |
| Central de alertas | Endpoints de histórico e preferências; tela `/notificacoes` |
| Central de avistamentos | Regra de duplicados (servidor e app) |
| Painel da família | Endpoints, regra de responsável, auditoria; jurídico |
| Compartilhamento e QR | Link curto e prévia no web |
| Conexão limitada | Cache persistente e fila, com testes de "pendente × enviado" |
| Segurança | Sessões e acessos na API; passkeys depois de avaliar biblioteca nativa |
| Assistente | Provedor de IA, contrato, testes de respostas, jurídico |
| Transparência | Endpoint agregado e aprovação dos números |
| Connect | Convênios por instituição; módulos nativos separados |
| Menu | Reagrupar Configurações com prints antes e depois |
