# Modelo comercial

Objetivo: sustentar o Encontra-me sem transformar segurança em privilégio pago e sem vender dados.

## Fontes de receita previstas

| | Fonte | Como funciona | Situação |
|---|---|---|---|
| A | Publicidade de empresas verificadas | Publicação, story, carrossel e campanha interativa em Empresas | Pronto na demonstração; sem cobrança |
| B | Destaque em "Perto de você" | Endereço da empresa em destaque na lista (máximo 6 por tela) | Regras prontas; marcador no mapa pendente |
| C | Planos empresariais (Básico, Pro, Premium) | Recursos e limites por plano, preço definido pela Nexora Prism | Configurável no painel; preço "a definir" |
| D | Patrocínio institucional | Contrato com contrapartidas (logotipo, relatório de impacto, menção) | Fluxo de proposta por e-mail; contrato fora do app |
| E | Apoio a campanhas de impacto | Empresas e organizações apoiam campanhas sociais | Página pronta; dados fictícios |
| F | Benefícios patrocinados | Cupons e descontos oferecidos pelas empresas | Pronto na demonstração |
| G | Serviços empresariais e licenciamento institucional | Relatórios agregados e uso institucional | Só documentado |

Doação voluntária e recursos opcionais para pessoas **não** foram implementados: `USER_SUBSCRIPTIONS_ENABLED = false`.

## Regras fixas (no código e nos testes)

- Recursos de segurança nunca podem virar pagos (`canBePaidFeature`).
- Anúncio só nos lugares permitidos (`AD_PLACEMENTS`); nunca em alertas, mapa de alertas, notificações, "Pedir
  ajuda", detalhe de pessoa, cadastro, avistamento, trajeto, Sofia, grupos ou central de apoio (`AD_FORBIDDEN_PLACEMENTS`).
- Segmentação só por região e interesses declarados (`TARGETING_ALLOWED_FIELDS`); casos, família, crianças, idade,
  saúde, religião, etnia, orientação, política, vulnerabilidade, emergência e localização em segundo plano são
  recusados (`TARGETING_FORBIDDEN_FIELDS`).
- Contrapartidas nunca incluem dados de usuários, listas de contato, segmentação por casos, espaço em alertas ou
  notificação comercial (`FORBIDDEN_COUNTERPARTS`).
- Nada aparece enquanto a Nexora Prism não ligar a ativação comercial, mesmo aprovado (`campaignIsLive`).

## Referências de mercado consultadas (inspiração de formato, não cópia)

| Referência | O que serviu | O que foi deixado de fora de propósito |
|---|---|---|
| Formatos do Instagram ([iubenda](https://www.iubenda.com/en/blog/types-of-instagram-ads/)) | Story, carrossel, publicação, identificação "Patrocinado" | Anúncios entre conteúdos sensíveis, vídeo com som automático |
| Padrões de publicidade da Meta ([Advertising Standards](https://transparency.meta.com/policies/ad-standards/), [reclamações](https://transparency.meta.com/enforcement/taking-action/complaints-handling-process)) | Análise antes de publicar, motivo da recusa, contestação | Revisão só automática |
| Produtos de anúncio da Uber ([Uber Ads](https://developer.uber.com/docs/ads/campaign-management/ad-products)) | Listagens patrocinadas em lista de lugares | Anúncio durante a viagem |
| 99Ads ([99app](https://99app.com/99ads/checklist-fim-de-ano/)) | Campanhas sazonais por região | Segmentação por rotina, origem e destino de viagem (proibida aqui) |

Valores, preços e projeções de receita **não** foram definidos nem estimados nesta etapa.
