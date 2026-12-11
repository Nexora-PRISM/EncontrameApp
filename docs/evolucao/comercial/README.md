# Encontra-me Empresas — ecossistema comercial (atualização futura)

> **Situação: preparado, não publicado.** Tudo aqui está na branch `evolucao-comercial`, atrás da chave
> `EXPO_PUBLIC_ENABLE_COMMERCIAL` (ligada só em desenvolvimento e na demonstração, **desligada em produção**).
> Não há API comercial publicada, nenhum meio de pagamento ligado e nenhuma empresa real cadastrada.

## O que é

Uma área separada do app para empresas verificadas apoiarem o Encontra-me e divulgarem campanhas, sem tocar no
que é de segurança: alertas, casos, mapa de alertas, notificações e "Pedir ajuda" continuam sem nenhum anúncio.

| Parte | Para quem | Onde fica no app |
|---|---|---|
| Empresas (stories, publicações, carrossel, enquete) | Todos, sem conta | `/empresas` e `/empresas/<id>` |
| Benefícios (cupons, descontos, serviços) | Todos, sem conta | `/beneficios` |
| Empresas perto de você (lista, sem GPS contínuo) | Todos, sem conta | `/empresas/locais` |
| Impacto social | Todos, sem conta | `/impacto` |
| Encontra-me Parceiros (modalidades e proposta) | Organizações | `/parceiros` |
| Configurações e atividades (salvos, curtidas, preferências) | Quem tem conta | `/configuracoes-e-atividades` |
| Portal da empresa (cadastro, CNPJ, campanhas, resultados) | Empresas, com conta | `/empresas/painel` e `/empresas/painel/nova` |
| Painel administrativo Nexora Prism | Só a equipe | `/equipe/comercial` |

Entradas: uma linha "Empresas e benefícios" no menu do Início e uma linha "Comercial" no Painel da equipe, as
duas só com a chave ligada.

## Documentos desta pasta

| Documento | Conteúdo |
|---|---|
| [ARQUITETURA.md](ARQUITETURA.md) | Módulos, camadas, isolamento e o que foi reaproveitado |
| [FUNCIONALIDADES.md](FUNCIONALIDADES.md) | Cada tela e o que funciona na demonstração |
| [MODELO_COMERCIAL.md](MODELO_COMERCIAL.md) | Fontes de receita (A a G), regras e referências de mercado |
| [PLANOS_EMPRESARIAIS.md](PLANOS_EMPRESARIAIS.md) | Básico, Pro e Premium (sem preço fixo) e assinaturas de pessoas (desligadas) |
| [PATROCINADORES.md](PATROCINADORES.md) | Encontra-me Parceiros: modalidades, contrapartidas e o que nunca é oferecido |
| [LGPD_E_SEGURANCA.md](LGPD_E_SEGURANCA.md) | Dados, segmentação, permissões, ECA e pontos para validação jurídica |
| [PAGAMENTOS.md](PAGAMENTOS.md) | Adaptador de pagamento, Pix, cartão, boleto e webhooks (nada ligado) |
| [API.md](API.md) | Contrato dos endpoints que a API precisa criar |
| [BANCO_DE_DADOS.md](BANCO_DE_DADOS.md) | Tabelas propostas; o SQL está em `banco/` e **não foi executado** |
| [TESTES.md](TESTES.md) | Testes executados, resultados e o que não foi testado |
| [IMPLEMENTACAO_FUTURA.md](IMPLEMENTACAO_FUTURA.md) | Passo a passo para ativar, na ordem |
| [HISTORICO.md](HISTORICO.md) | O que foi feito, quando e em quais commits |
| [PENDENCIAS.md](PENDENCIAS.md) | O que falta, o que depende de terceiros e os riscos |

## Regras que não mudam

- Segurança nunca é paga: ver alertas, receber alertas, "Pedir ajuda", cadastrar desaparecimento, relatar
  avistamento e trajeto compartilhado são sempre gratuitos (`ALWAYS_FREE_FEATURES` em `src/lib/comercial/assinaturas.ts`).
- Dados pessoais nunca são vendidos nem entregues a anunciantes. Empresas veem só números somados, com grupos de
  menos de 10 pessoas escondidos.
- Nenhuma empresa aparece como parceira sem contrato assinado e autorização por escrito para usar a marca.
- Dado fictício sempre aparece com o selo **DEMONSTRAÇÃO** e nome terminado em "(DEMONSTRAÇÃO)".
