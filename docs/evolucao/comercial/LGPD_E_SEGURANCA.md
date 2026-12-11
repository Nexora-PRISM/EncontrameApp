# LGPD, ECA e segurança

## Princípios aplicados no código

| Princípio | Como está no código |
|---|---|
| Minimização | Empresas recebem só totais (`aggregateAdEvents`); grupos com menos de 10 pessoas viram "menos de 10" (`regionBreakdown`) |
| Nada individual para anunciantes | `ADVERTISER_FORBIDDEN_DATA`: nome, e-mail, telefone, localização exata, conta, familiares, denunciantes, casos |
| Métrica sem identificar a pessoa | Chave do aparelho trocada todo dia; nunca a conta |
| Segmentação segura | `validateTargeting` recusa casos, família, crianças, idade, saúde, religião, etnia, orientação, política, vulnerabilidade, emergência, histórico de trajeto e localização em segundo plano |
| Personalização só com escolha | "Anúncios por interesses" começa desligado; interesses são declarados pela pessoa |
| Localização | Nenhum GPS contínuo. No criador de anúncios, a localização é pedida uma vez e arredondada para cerca de 100 m |
| Crianças (ECA) | Sem segmentação por idade ou crianças; nenhum dado de caso de criança entra em publicidade; anúncio que usa desaparecimento é bloqueado (`adContentIssues`) |
| Denúncia | Sem conta; quem denunciou não aparece para a empresa nem na lista da equipe |
| Auditoria | Toda decisão da equipe vai para o histórico (`auditEntryValid`), com justificativa quando tira algo do ar |
| Permissões | `can()` por papel; anunciante só age na própria empresa; equipe não edita anúncio de ninguém |
| Notificações | Nenhuma notificação comercial; o teste de isolamento confere `lib/notifications.ts` |

## Bases legais a validar (LGPD, art. 7º)

| Tratamento | Base sugerida | Validar com jurídico |
|---|---|---|
| Cadastro da empresa e do responsável | Execução de contrato | Sim |
| Verificação de CNPJ e documentos | Legítimo interesse / prevenção à fraude | Sim |
| Métricas agregadas de anúncio | Legítimo interesse, com teste de balanceamento | Sim |
| Anúncios por interesses | Consentimento (opção desligada por padrão) | Sim |
| Denúncias | Legítimo interesse / exercício regular de direitos | Sim |

## Retenção proposta (a validar)

| Dado | Prazo sugerido |
|---|---|
| Eventos de anúncio individuais (`ad_event`) | 90 dias, depois só totais |
| Denúncias encerradas | 2 anos |
| Histórico de decisões (auditoria) | 5 anos |
| Cadastro de empresa encerrada | Prazo fiscal aplicável, depois anonimização |

## Pontos que precisam de validação jurídica antes de ativar

1. Termos de uso para empresas e política de publicidade (o texto de "Regras de publicidade" é um rascunho).
2. Código de Defesa do Consumidor: responsabilidade por ofertas e benefícios anunciados.
3. CONAR: identificação de publicidade, promessas que exigem comprovação.
4. LGPD: relatório de impacto (RIPD) para métricas e anúncios por interesses; encarregado (DPO) definido.
5. ECA e Resolução CONANDA 163/2014: nenhuma publicidade dirigida a crianças.
6. Contratos de patrocínio: uso de marca, contrapartidas e prestação de contas.
7. Tributação da receita de publicidade e emissão de notas.
8. Lei 12.965/2014 (Marco Civil): guarda de registros de acesso para as contas empresariais.

## Gestão de incidentes

Seguir o procedimento já usado pelo app (suporte e equipe), com comunicação à ANPD quando houver risco relevante.
O módulo comercial não cria base de dados sensíveis nova: não guarda dados de casos nem de saúde.
