# Encontra-me Parceiros

## Modalidades (`PARTNER_MODALITIES`)

Patrocinador institucional · Parceiro estratégico · Apoiador social · Parceiro tecnológico · Parceiro de
divulgação · Apoiador de campanhas · Parceiro regional.

As três categorias de "Nossos apoiadores" (patrocinador, parceiro, apoiador) correspondem às três primeiras
(`SUPPORTER_CATEGORY_TO_MODALITY`), então a página pública reaproveita o que a equipe já publica lá.

## Tipos de organização que podem propor

Empresa privada, instituição financeira, fundação, organização social, instituição pública, organização de
proteção, empresa de tecnologia, operadora de telecomunicações, instituição de pesquisa, organização de
responsabilidade social (`ORGANIZATION_KINDS`).

## Propostas

Patrocínio anual, patrocínio de campanhas, apoio tecnológico, financiamento de infraestrutura, expansão regional e
programas de impacto social (`PROPOSAL_TYPES`). Na página `/parceiros`, a organização escolhe o tipo e o app abre o
e-mail com a proposta pronta. **Nada é enviado sozinho** e não há API de propostas.

Organizações citadas no pedido (BNDES, Banco do Brasil, Fundação Banco do Brasil, Coca-Cola e outras) **não**
aparecem no app nem nos dados de demonstração. Nenhuma é apresentada como parceira, nenhum logotipo foi usado e
nenhum edital foi presumido. Propostas para essas instituições são trabalho comercial fora do código.

## Quando aparece em público (`partnerPubliclyVisible`)

Só com parceria **ativa**, **contrato assinado**, **autorização por escrito da marca** e dentro do período. Em
prospecção ou negociação nunca aparece. O painel da equipe mostra, para cada parceria, se aparece ou não.

## Contrapartidas

| Pode | Nunca |
|---|---|
| Logotipo na página de parceiros | Dados de usuários |
| Relatório de impacto (números agregados) | Listas de contato |
| Menção em campanha | Segmentação por casos |
| Participação em evento | Espaço em alertas |
| Selo de apoiador | Notificação comercial |

## Prestação de contas

Relatórios de impacto usam só números agregados, com a fonte. Estimativas aparecem como estimativas. O histórico de
parcerias fica na tabela `partnership` proposta em `BANCO_DE_DADOS.md`.
