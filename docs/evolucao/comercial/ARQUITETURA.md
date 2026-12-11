# Arquitetura do ecossistema comercial

Segue o padrão do app: **página → section → controller → service (React Query) → repository (mock | axios)**.
Nenhuma biblioteca nova foi adicionada.

## Pastas

```
src/
  lib/comercial/                 # regras puras, sem dependências (testadas com node --test)
    empresas.ts                  # CNPJ, estados da empresa, formulário, e-mail gratuito, site https
    publicidade.ts               # formatos, botões, limites, validação do anúncio, conteúdo proibido
    campanhas.ts                 # objetivos, 10 etapas, estados da campanha, período e orçamento, "está no ar?"
    seguranca.ts                 # segmentação permitida e proibida, lugares onde anúncio nunca aparece
    beneficios.ts                # validade, esgotado, denúncias que tiram do ar
    metricas.ts                  # impressão válida, repetição, tráfego automático, grupos < 10
    permissoes.ts                # papéis (anunciante e equipe), can(), auditoria
    assinaturas.ts               # planos configuráveis, recursos sempre gratuitos
    patrocinadores.ts            # modalidades, propostas, visibilidade pública, contrapartidas
    financeiro.ts                # adaptador de pagamento (não configurado), conciliação por webhook
    mapa.ts                      # regras da camada comercial (distância de pontos protegidos, limite)
    ativacao.ts                  # leitura da chave EXPO_PUBLIC_ENABLE_COMMERCIAL
    rotulos.ts                   # textos das listas (msg), traduzidos na tela
  services/comercial/            # tipos, repositório, mock de demonstração, axios (contrato), hooks
  features/comercial/            # controllers e sections das telas
  pages/empresas/ …              # rotas (ver README)
  pages/equipe/comercial/        # painel administrativo
tests/
  comercial-regras.test.mjs              # regras de empresa, anúncio, campanha, segmentação, benefícios, planos
  comercial-metricas-permissoes.test.mjs # métricas, permissões, pagamentos, mapa e isolamento do módulo
  comercial-demonstracao.test.mjs        # fluxo completo no repositório de demonstração
  support/alias-hooks.mjs                # resolve "@/" só para o teste da demonstração
```

## Isolamento

- **Uma chave só**: `env.commercialEnabled` (`EXPO_PUBLIC_ENABLE_COMMERCIAL`). Desligada, as rotas mostram
  "Esta área ainda não está disponível", nenhuma consulta é feita e as entradas do menu somem.
- **Quem pode importar o módulo**: só `lib/comercial`, `services/comercial`, `features/comercial`, as rotas
  comerciais e `lib/env.ts`. Um teste (`isolamento do módulo comercial`) falha se qualquer outro arquivo importar.
- **O que nunca toca no módulo**: alerta de emergência, "Pedir ajuda", pessoa, cadastro de pessoa, trajeto,
  acompanhamento, chat, grupos e central de apoio. O mesmo teste confere, e confere que `lib/notifications.ts` não
  tem nada comercial.
- **Mapa**: o mapa atual não foi alterado. "Empresas perto de você" é uma lista separada. A camada no mapa
  (`lib/comercial/mapa.ts`) está pronta e testada, mas precisa de um marcador próprio no `BrandMap` (ver PENDENCIAS).

## Arquivos existentes alterados (só acréscimos)

| Arquivo | O que mudou |
|---|---|
| `src/lib/env.ts` | `commercialEnabled` |
| `src/lib/auth-guard.ts` | `/empresas/painel` e `/configuracoes-e-atividades` exigem conta |
| `src/features/inicio/home-shell.controller.ts` e `sections/inicio-menu-drawer-section.tsx` | Item "Empresas e benefícios" no menu, só com a chave |
| `src/features/equipe/equipe.controller.ts` e `src/pages/equipe/index.tsx` | Linha "Comercial" no Painel da equipe, só com a chave |
| `src/translations/en.ts` e `es.ts` | 506 textos novos |
| `.github/workflows/checagem.yml` e `.github/scripts/*` | Chave ligada no build de demonstração, telas no teste de fumaça e nos prints |

## Reaproveitado (não recriado)

| Já existia | Uso aqui |
|---|---|
| Nossos apoiadores (`services/supporters`, `SupportersGrid`, `openSupporterSite`) | Lista pública de Encontra-me Parceiros |
| Painel da equipe (`useIsStaffQuery`, `EquipeAccessGate`, `useJustification`, `JustificationField`) | Acesso e justificativa do painel comercial |
| `openSupportEmail` | Proposta de parceria e participação em campanha de impacto (abre o e-mail; nada é enviado sozinho) |
| `usePhotoPicker` (modo logotipo) | Logotipo da empresa |
| `BrandButton`, `BrandField`, `ScreenHeader`, `SettingsGroup/Row/Segmented`, `ContentShell`, `BottomBar` | Todas as telas |
| `maskDate`, `whatsappLink`, `mapsLink`, `shareText`, `showAlert`, `confirmAction` | Formulários e ações |

## Peso no app

Sem dependências novas. As telas comerciais entram no mesmo pacote web (o app não usa divisão de código hoje).
A medição do tamanho do pacote antes e depois está em `TESTES.md`.
