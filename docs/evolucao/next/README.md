# Encontra-me NEXT — futuras atualizações

> **Nada aqui está publicado nem ativado.** Esta pasta organiza o "Prompt Mestre — Futuras atualizações do
> Encontra-me" dentro da estrutura de evolução que o repositório já usa (`docs/evolucao/`), em vez de criar uma
> pasta paralela. O código fica em branches separadas (`evolucao-*`), atrás de chaves `EXPO_PUBLIC_ENABLE_*`
> desligadas em produção. Integrar à `main` e publicar dependem de autorização da Nexora Prism.

## Como ler

1. [DIAGNOSTICO_ATUAL.md](DIAGNOSTICO_ATUAL.md): o que é o app hoje, tecnologia, branches e riscos de compatibilidade.
2. [FUNCIONALIDADES_EXISTENTES.md](FUNCIONALIDADES_EXISTENTES.md): cada item do pedido comparado com o que já existe.
3. [NOVAS_FUNCIONALIDADES.md](NOVAS_FUNCIONALIDADES.md) e a pasta [`modulos/`](modulos/): o que falta, módulo por módulo.
4. [ROADMAP.md](ROADMAP.md): as três etapas e a ordem sugerida.

Legenda usada em todos os documentos:

| Situação | Significa |
|---|---|
| **Publicado** | Está na `main` (versão oficial) |
| **Pronto em evolução** | Código numa branch `evolucao-*`, com dados fictícios, desligado em produção |
| **Proposto** | Só documentado (arquitetura, dados, API, testes); sem código |
| **Não fazer** | Fica fora de propósito (risco à segurança, à privacidade ou à leveza) |

## Documentos

| Documento | Conteúdo |
|---|---|
| [DIAGNOSTICO_ATUAL.md](DIAGNOSTICO_ATUAL.md) | Repositório, tecnologia, estrutura, branches, commits, produção, riscos |
| [FUNCIONALIDADES_EXISTENTES.md](FUNCIONALIDADES_EXISTENTES.md) | O que já existe, publicado ou em evolução |
| [NOVAS_FUNCIONALIDADES.md](NOVAS_FUNCIONALIDADES.md) | Resumo das novidades e índice dos módulos |
| [ARQUITETURA.md](ARQUITETURA.md) | Camadas, chaves, carregamento sob demanda, IA trocável, isolamento |
| [ROADMAP.md](ROADMAP.md) | Etapas 1, 2 e 3 |
| [PERFORMANCE_BUDGET.md](PERFORMANCE_BUDGET.md) | Metas de peso e velocidade, com medições reais separadas de metas |
| [BANCO_DE_DADOS.md](BANCO_DE_DADOS.md) | Tabelas novas propostas por módulo |
| [API.md](API.md) | Contratos existentes e endpoints novos |
| [SEGURANCA.md](SEGURANCA.md) | Identidade, sessões, permissões, auditoria |
| [LGPD.md](LGPD.md) | Proteção de dados e pontos para o jurídico |
| [MONETIZACAO.md](MONETIZACAO.md) | Sustentabilidade sem cobrar segurança |
| [EMPRESAS_E_PATROCINADORES.md](EMPRESAS_E_PATROCINADORES.md) | Empresas, Parceiros, Impacto e Benefícios |
| [PAINEL_ADMINISTRATIVO.md](PAINEL_ADMINISTRATIVO.md) | Painel da equipe e painel comercial |
| [TESTES.md](TESTES.md) | O que foi testado, com a classificação pedida |
| [DEMONSTRACAO.md](DEMONSTRACAO.md) | Como abrir a demonstração e o que ela mostra |
| [GUIA_DE_ATIVACAO_FUTURA.md](GUIA_DE_ATIVACAO_FUTURA.md) | Como ativar cada módulo |
| [RISCOS_E_PENDENCIAS.md](RISCOS_E_PENDENCIAS.md) | Riscos, pendências e decisões em aberto |
| [HISTORICO.md](HISTORICO.md) | O que foi feito nesta etapa e o que já existia antes |

## Módulos

| Módulo | Situação | Carregamento | Documento |
|---|---|---|---|
| Mapa inteligente | Publicado (base) + Demonstração em `evolucao-next` (camadas, filtro, agrupamento) + Proposto (3D) | Essencial leve; camadas sob demanda | [modulos/mapa-inteligente.md](modulos/mapa-inteligente.md) |
| Assistente inteligente | Publicado (Sofia) + Demonstração em `evolucao-next` (orientação com respostas prontas, sem IA) | Sob demanda; IA no servidor | [modulos/assistente-ia.md](modulos/assistente-ia.md) |
| Central de alertas | Publicado (notificações) + Demonstração em `evolucao-next` (histórico, região, frequência, sons) | Essencial | [modulos/central-de-alertas.md](modulos/central-de-alertas.md) |
| Central de avistamentos | Pronto em evolução + Proposto (duplicados) | Essencial | [modulos/central-de-avistamentos.md](modulos/central-de-avistamentos.md) |
| Painel da família | Demonstração em `evolucao-next` | Sob demanda (só responsáveis) | [modulos/painel-da-familia.md](modulos/painel-da-familia.md) |
| Compartilhamento e QR Code | Pronto em evolução (cartaz) + Proposto (link curto) | Sob demanda | [modulos/compartilhamento-qr.md](modulos/compartilhamento-qr.md) |
| Conexão limitada | Publicado (faixa, sessão) + Proposto (cache e fila) | Essencial | [modulos/conexao-limitada.md](modulos/conexao-limitada.md) |
| Segurança e identidade | Publicado (biometria) + Proposto (sessões, passkeys) | Essencial | [modulos/seguranca-identidade.md](modulos/seguranca-identidade.md) |
| Encontra-me Connect | Publicado (atalho Android, links) + Proposto | Externo ao app principal | [modulos/connect.md](modulos/connect.md) |
| Transparência | Demonstração em `evolucao-next` | Sob demanda (página pública) | [modulos/transparencia.md](modulos/transparencia.md) |
| Menu e experiência premium | Publicado (redesenho) + Proposto (agrupamento) | Essencial | [modulos/menu-e-experiencia.md](modulos/menu-e-experiencia.md) |
| Empresas, Parceiros, Impacto, Benefícios, Monetização, Painel comercial | Pronto em evolução (`evolucao-comercial`) | Sob demanda, atrás de chave | [../comercial/README.md](../comercial/README.md) |
