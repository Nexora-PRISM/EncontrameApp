# Novas funcionalidades

Só o que **ainda não existe**. O que já existe está em [FUNCIONALIDADES_EXISTENTES.md](FUNCIONALIDADES_EXISTENTES.md).
Cada módulo tem objetivo, arquitetura, dependências, dados, API, segurança, desempenho, custo, ativação, testes,
riscos e plano no seu arquivo em [`modulos/`](modulos/).

## Feito nesta etapa (código, em `evolucao-comercial`, desligado em produção)

| Novidade | Onde |
|---|---|
| Encontra-me Empresas: stories, publicações, carrossel e campanha interativa | `/empresas` |
| Página da empresa verificada | `/empresas/<id>` |
| Encontra-me Benefícios | `/beneficios` |
| Empresas perto de você (lista leve, sem GPS contínuo) | `/empresas/locais` |
| Encontra-me Impacto | `/impacto` |
| Encontra-me Parceiros (modalidades, tipos de organização, proposta por e-mail) | `/parceiros` |
| Configurações e atividades (salvos, curtidas, seguindo, anúncios por interesses, regras) | `/configuracoes-e-atividades` |
| Portal da empresa com CNPJ, verificação, campanhas, resultados e plano | `/empresas/painel` |
| Criador de anúncios em 10 etapas | `/empresas/painel/nova` |
| Painel administrativo Nexora Prism (ativação, empresas, campanhas, denúncias, planos, parceiros, financeiro, histórico) | `/equipe/comercial` |
| Regras testadas de publicidade segura, métricas, permissões, planos e pagamentos | `src/lib/comercial/` |

Também nesta linha (pedido anterior): link de acompanhamento do trajeto sem conta e assinatura "Um produto da Nexora
Prism" que abre o site oficial.

## Feito na etapa seguinte (código, em `evolucao-next`, desligado em produção)

Demonstração com dados fictícios atrás da chave `EXPO_PUBLIC_ENABLE_NEXT`. Entrada única pelo menu ("Novidades em
teste"), em `/novidades-next`. Nenhum desses módulos existe na API ainda: o repositório axios é só o contrato.

| Novidade | Onde | O que a demonstração faz |
|---|---|---|
| Central de alertas | `/central-alertas` (conta) | Histórico com desaparecimentos primeiro e repetidos agrupados; preferências de região, distância, tipos, frequência e som. Não mexe nas notificações do aparelho |
| Painel da família | `/meus-casos`, `/meus-casos/<id>` (conta) | Relatos sem quem relatou nem local exato, linha do tempo, pedidos à equipe com protocolo fictício |
| Mapa inteligente | `/mapa-inteligente` | Camadas padrão, satélite e relevo; filtro por situação; agrupamento de pins; contagem por bairro. O mapa do Início não mudou |
| Assistente de orientação | `/assistente` | Respostas prontas, sem IA; recusa identificar pessoas, encerrar alertas, acusar e revelar dados; só sugere telas de uma lista |
| Transparência | `/transparencia` | Números marcados como medidos ou estimados, com fonte e método; abaixo de 10 aparece "menos de 10" |
| Instagram da Nexora Prism | Sobre e rodapé do menu | Abre @nexoraprism_ (não depende de chave) |

Pendências do comercial resolvidas na mesma branch: documentos de verificação obrigatórios, benefício criado pela
empresa com análise da equipe, convites para a equipe da empresa e "Perto de você" com mapa.

## Proposto (só documentado)

| Módulo | Principal novidade | Etapa |
|---|---|---|
| [Mapa inteligente](modulos/mapa-inteligente.md) | Terreno, agrupamento, filtro por situação; 3D só sob demanda (demonstração pronta, falta a API) | 1 e 2 |
| [Central de alertas](modulos/central-de-alertas.md) | Histórico no app, região escolhida, frequência e sons (demonstração pronta, falta a API) | 1 |
| [Central de avistamentos](modulos/central-de-avistamentos.md) | Possíveis duplicados e relatos parecidos para a equipe | 1 |
| [Painel da família](modulos/painel-da-familia.md) | Acompanhamento do caso pelo responsável (demonstração pronta, falta a API) | 1 |
| [Compartilhamento e QR](modulos/compartilhamento-qr.md) | Link curto e prévia para redes sociais | 1 |
| [Segurança e identidade](modulos/seguranca-identidade.md) | Sessões, dispositivos, histórico de acessos; passkeys | 1 e 2 |
| [Menu e experiência](modulos/menu-e-experiencia.md) | Configurações em quatro grupos; busca universal | 1 e 2 |
| [Assistente inteligente](modulos/assistente-ia.md) | Orientação para alertas e avistamentos, IA trocável no servidor (demonstração pronta, falta a API) | 2 |
| [Conexão limitada](modulos/conexao-limitada.md) | Cache com "última atualização" e fila de relatos | 2 |
| [Transparência](modulos/transparencia.md) | Página pública de números agregados (demonstração pronta, falta a API) | 2 |
| [Connect](modulos/connect.md) | Widget Android, relógio, API institucional | 2 |
