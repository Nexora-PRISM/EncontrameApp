# Arquitetura do Encontra-me NEXT

Compatível com o que o app já é: Expo SDK 57, Expo Router, React Query, axios, `StyleSheet`, sem biblioteca de UI.
Nada aqui pede trocar de tecnologia.

## Camadas (iguais às de hoje)

`src/pages` (rota) → `src/features/<tela>` (controller + sections) → `src/services/<api>` (React Query + repositório
mock ou axios) → `src/lib` (regras puras, testadas com `node --test`). Cada módulo novo:

1. nasce com repositório **mock** (dados fictícios marcados) e **axios** (contrato em `API.md`);
2. fica atrás de uma chave `EXPO_PUBLIC_ENABLE_<MODULO>`, ligada em desenvolvimento e **desligada em produção**;
3. tem regras puras testadas e um teste de isolamento quando mexe em área sensível;
4. traz os textos em português, inglês e espanhol.

## Separar o principal do opcional

| Tipo | Exemplos | Como fica fora do caminho principal |
|---|---|---|
| Essencial | Início, mapa leve, caso, avistamento, "Pedir ajuda", notificações | Sempre no pacote |
| Opcional, sob demanda | Empresas, benefícios, painel da família, assistente, transparência | Rota própria + chave; nada carrega até a pessoa abrir |
| Pesado, sob demanda | Camadas de mapa avançadas, 3D, relatórios | `import()` só ao tocar; nunca no Início |
| Externo ao app | Widget, relógio, API institucional, pagamentos, IA | Servidor ou build nativo separado |

### Divisão de código (o que a tecnologia permite)

- **Web:** o Expo Router tem *async routes* (cada rota vira um pedaço baixado só quando abre). Na documentação do
  Expo, isso é estável e ligado por padrão a partir do SDK 58; no SDK 57 é uma opção do plugin `expo-router`
  (`asyncRoutes`) que precisa ser testada antes ([docs.expo.dev](https://docs.expo.dev/router/web/async-routes)).
  **Não foi ligada** nesta etapa (mudaria a configuração do app publicado).
- **Celular:** em produção as rotas carregam juntas (sem divisão). O que reduz peso no celular é não incluir
  dependências pesadas e manter regras e dados no servidor. Chaves desligadas evitam consultas e telas, mas o
  código da rota continua no pacote.

## IA trocável

O app nunca fala com um fornecedor de IA. Fala com a API (`/Assistant/message`, `/chat` da Sofia). No servidor, uma
interface `AiProvider` isola o fornecedor; trocar de empresa é trocar a implementação, sem nova versão do app.

## Dados e privacidade por padrão

- Dado pessoal nunca em parâmetro de rota; nada de localização exata pública.
- Localização só quando a pessoa pede (sem GPS contínuo), exceto no trajeto compartilhado, que é consentido.
- Todo dado fictício com selo de demonstração.

## Isolamento já testado

O módulo comercial tem teste automático que falha se outra parte do app importar o código comercial ou se telas de
segurança (alerta, "Pedir ajuda", pessoa, cadastro, trajeto, acompanhamento, chat, grupos, central de apoio)
mencionarem o módulo. Os próximos módulos devem seguir o mesmo modelo.
