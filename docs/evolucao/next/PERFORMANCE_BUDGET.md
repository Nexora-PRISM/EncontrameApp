# Orçamento de desempenho

Princípio: **mais tecnologia sem aumentar o peso sem necessidade.** Cada número abaixo diz se é **medido** (com a
fonte), **meta proposta** ou **não medido**. Nada foi estimado como se fosse medição.

## Medições reais (checagem automática do GitHub, `expo export --platform web`)

| Versão | Commit | Pacote JS do web (arquivo único, minificado, sem compressão) | Módulos | Dependências de produção |
|---|---|---|---|---|
| Publicada (`main`) | `273c1ba` | **4,2 MB** | 1.860 | 37 |
| Evolução antes do comercial (`evolucao-comercial`) | `8d227db` | **5,2 MB** | 2.037 | 38 |
| Evolução com o ecossistema comercial | `c6af23a` | **5,5 MB** | 2.088 | 38 |
| Evolução com as demonstrações do NEXT e as pendências do comercial (`evolucao-next`) | `443505c` | **5,7 MB** | 2.121 | 38 |

Leitura: o comercial acrescentou cerca de **0,3 MB** (≈ 6%) ao pacote web e **nenhuma dependência**; as cinco
demonstrações do NEXT e as pendências do comercial, mais **0,2 MB** (33 módulos), também sem dependência nova. Toda a linha de
evolução soma cerca de 1,3 MB à versão publicada, porque o web carrega o app inteiro num arquivo só.

## Não medido (exige build nativo e aparelho)

Tamanho do app Android (AAB e download na Play Store), tempo de abertura, memória, uso de CPU e bateria, consumo de
dados por sessão, comportamento em 3G. Não há números para esses itens nesta etapa.

## Metas propostas

| Item | Meta proposta | Como medir |
|---|---|---|
| Pacote JS inicial do web | Não passar de **4,5 MB** ao integrar evoluções; **≤ 3 MB** com rotas sob demanda | Saída do `expo export` na checagem |
| Cada módulo opcional (web) | **≤ 0,3 MB** e nenhuma dependência nova sem justificativa | Comparar o pacote antes e depois |
| Download do app Android | **≤ 35 MB** | Play Console › Tamanho do app |
| Abertura a frio até o Início utilizável | **≤ 2,5 s** em celular intermediário; **≤ 4 s** em básico | Android Studio Profiler ou `adb shell am start -W` |
| Primeira tela com conteúdo (web, 4G) | **≤ 3 s** | Lighthouse (modo celular) |
| Troca de tela | Esqueleto em **≤ 300 ms**; dados em **≤ 3 s** com a API acordada | Medição manual com cronômetro de tela |
| API dormindo (Cloudflare Container) | Esperar até 25 s sem derrubar a sessão (regra atual) | Já coberto pelo app |
| Memória | **≤ 250 MB** no Android intermediário durante o uso do mapa | Android Studio Profiler |
| Imagens | Fotos de caso até 2 MB no envio (regra atual); anúncios até 1,5 MB; logotipos até 300 KB; exibidas com cache (`expo-image`) | Regras no código |
| Vídeos | Até 30 s; só tocam quando a pessoa toca; começam sem som | Regras no código (`AD_VIDEO_DEFAULTS`) |
| Mapa | Camadas pesadas e 3D só sob demanda; nenhum GPS contínuo fora do trajeto consentido | Revisão de código |
| Dependências | Nenhuma nova por módulo sem comparar alternativas leves | `package.json` na revisão |

## Alternativas quando um recurso pesa demais

- **Web:** ligar as rotas sob demanda do Expo Router (`asyncRoutes`), estáveis a partir do SDK 58 segundo a
  [documentação](https://docs.expo.dev/router/web/async-routes). Não foi ligado nesta etapa (mudaria a configuração do app publicado).
- **Celular:** em produção as rotas não são divididas; manter regras e dados pesados no servidor, evitar bibliotecas
  grandes e deixar recursos nativos especiais (widget, relógio) em builds separados.
- **3D e relatórios avançados:** só no computador, sob demanda.

## Regra de aceite

Nenhum módulo entra na `main` se passar da meta sem uma justificativa aprovada pela Nexora Prism.
