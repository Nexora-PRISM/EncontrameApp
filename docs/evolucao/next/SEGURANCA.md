# Segurança

## Já existe

- JWT com renovação; a sessão só termina quando a API recusa a renovação (rede ruim não derruba).
- Biometria do aparelho para abrir o app (o sistema confere; nada biométrico é guardado).
- `X-App-Key` em todas as chamadas; chaves privadas nunca no app.
- Painel da equipe com justificativa obrigatória; moderação de texto por expressão; denúncia de conteúdo.
- Rotas protegidas por `lib/auth-guard.ts`; destino depois do login só numa lista permitida.

## Acrescentado nesta etapa (evolução comercial)

- Papéis comerciais (`permissoes.ts`): anunciante (dono, editor, leitor) só age na própria empresa; equipe
  (comercial, moderação, financeiro, administração) só nas ações do papel. Testado.
- Histórico de decisões com justificativa (`auditEntryValid`).
- Portal da empresa e "Configurações e atividades" exigem conta.
- Nenhum acesso administrativo universal e nenhuma senha no código: o papel vem da API (`GET /CommercialAdmin/role`).

## Proposto

Sessões ativas e dispositivos, encerramento remoto, histórico de acessos, passkeys, limite de tentativas e
recuperação de conta mais segura ([modulos/seguranca-identidade.md](modulos/seguranca-identidade.md)). Integrações
externas sempre com chave por instituição, escopo, limite de uso e registro ([modulos/connect.md](modulos/connect.md)).
