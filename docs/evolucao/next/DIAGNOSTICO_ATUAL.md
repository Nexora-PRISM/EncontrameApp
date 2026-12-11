# Diagnóstico atual (11/12/2026)

Feito lendo o repositório `Nexora-PRISM/EncontrameApp` (público), as branches remotas e a documentação de
evolução. O backend fica em repositórios separados e privados; só o que o app consome é citado aqui.

## Tecnologia identificada

| Camada | Tecnologia |
|---|---|
| App | Expo SDK 57, React Native, TypeScript, Expo Router (rotas em `src/pages`), React Query, axios |
| Mapas | `react-native-maps` no celular (Google), Google Maps JavaScript API no web |
| Recursos nativos | `expo-location`, `expo-notifications`, `expo-local-authentication` (biometria), `expo-image`, `expo-image-picker`, módulo local `modules/emergency-shortcut` (atalho Android) |
| Idiomas | Português (fonte), inglês e espanhol (`src/translations`, checagem `npm run i18n:check`) |
| Web | `expo export --platform web`; site em Cloudflare (Workers Builds na `main`) |
| Android | EAS Build (`npm run build:android:closed`), Play Console |
| Backend oficial | API .NET 8 + PostgreSQL (repositório `EncontrameApi`, privado), Cloudflare Container |
| Backend das evoluções | API em Node.js sem dependências (branches `api-node-*`, privadas), Postgres |
| Qualidade | `npm run check` (tipos, lint, traduções, testes `node --test`), checagem automática no GitHub com build web, teste de fumaça e prints |

## Estrutura

`src/pages` (só rotas) → `src/features/<tela>` (controller + sections) → `src/services/<api>` (React Query +
repositório mock ou axios) → `src/lib` (regras puras, muitas testadas). Cores só em `constants/brand.ts`.
Detalhes em `AGENTS.md`.

## Branches (remotas)

| Branch | Papel |
|---|---|
| `main` | Versão oficial publicada (último commit `273c1ba`, 10/12/2026: redesenho premium) |
| `versao-original`, `desenvolvimento` | Cópias anteriores; não tocadas |
| `feature/*` | Trabalhos já levados à `main` ou abertos pela equipe (notificações, grupos, refino, prints, conta e sessões…) |
| `evolucao` → `evolucao-central` → `evolucao-revisao-auditoria` → `evolucao-novidades` → `evolucao-trajeto` → `evolucao-comercial` | Linha de evolução, uma sobre a outra, nunca integrada à `main` |

## Publicado hoje (`main`)

Início com mapa e alertas recentes, filtros por faixa de idade, satélite, avisos de segurança no mapa, cadastro de
pessoa (com vínculo, declaração e B.O. para menores), detalhe do caso, avistamento simples, "Pedir ajuda" (190, 180,
100, 192, 193), alerta de emergência com contagem, compartilhar localização, contatos de confiança, notificações
(desligadas até a pessoa ligar), grupos de apoio, Sofia (conversa com IA no servidor), segurança infantil, biometria
para abrir o app, três idiomas, tema claro e escuro, atalho "Pedir ajuda" no Android, redesenho premium.

## Já desenvolvido em evolução (não publicado)

Relato completo "Eu vi essa pessoa" com status e "Meus relatos", linha do tempo do caso, cartaz digital com QR Code,
proteção contra fraudes e Painel da equipe, rede inteligente de busca e teia, modo voluntário, modo crianças,
Central de Apoio às Famílias, IA de apoio para a equipe (sugestões, decisão humana), Encontra-me Vision (câmeras
participantes, demonstração), Central de Inteligência (dossiês e pistas, demonstração), Nossos apoiadores, ponto no
mapa no cadastro, ficha de identificação, chegada segura, trajeto compartilhado com Sinal de Alerta, link de
acompanhamento sem conta e o ecossistema comercial (esta etapa).

## Medições reais disponíveis (checagem do GitHub)

| Medida | `main` (`273c1ba`) | Linha de evolução antes do comercial (`8d227db`) |
|---|---|---|
| Pacote JavaScript do web (um arquivo, sem compressão) | 4,2 MB | 5,2 MB |
| Módulos no pacote web | 1.860 | 2.037 |
| Dependências de produção (`package.json`) | 37 | 38 |

O valor com o comercial está em [PERFORMANCE_BUDGET.md](PERFORMANCE_BUDGET.md). Tamanho do app Android, tempo de
abertura, memória e bateria **não foram medidos** (exigem build nativo e aparelho).

## Riscos de compatibilidade

1. **Bases diferentes.** A linha de evolução partiu da `main` de 30/10/2026 (`7cc8304`). Depois disso a `main`
   recebeu grupos de apoio, segurança infantil, ajustes de sessão e o redesenho. Integrar exige resolver conflitos
   em telas compartilhadas (Início, menu, Configurações, cores) e rodar tudo de novo.
2. **Dois backends.** As evoluções usam uma API em Node.js; a oficial é .NET. Cada contrato precisa ser
   implementado na API oficial (ou a decisão de migrar precisa ser tomada pelos sócios).
3. **Pacote único no web.** O app não divide o código: toda funcionalidade nova aumenta o download inicial do site.
4. **Chaves de ambiente.** Cada módulo novo traz uma `EXPO_PUBLIC_ENABLE_*`. Sem uma lista clara, é fácil ligar algo
   por engano; o `GUIA_DE_ATIVACAO_FUTURA.md` lista todas.
5. **Dados fictícios.** Os mocks ficam no pacote. Em produção, `EXPO_PUBLIC_USE_MOCKS` vazio já usa a API real, mas a
   integração deve conferir que nenhuma tela comercial ou de evolução aparece com mock em produção.
