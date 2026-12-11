# Segurança e identidade digital

**Situação:** biometria publicada; o resto proposto. **Carregamento:** essencial.

| Campo | Conteúdo |
|---|---|
| Já existe | JWT com renovação (a sessão só termina quando a API recusa), biometria do aparelho para abrir o app, "Sessões ativas" aparece como "Em breve" |
| Propostas | Sessões ativas e dispositivos, encerrar sessão remotamente, histórico de acessos, passkeys onde a plataforma suportar, recuperação de conta mais segura, limite de tentativas, auditoria de ações administrativas |
| Regras | Nenhum dado biométrico guardado (o sistema operacional confere); não enfraquecer o acesso atual |
| Modelo de dados | `refresh_token` com aparelho e último uso; `access_log` (data, aparelho aproximado, resultado) |
| API | `GET /Auth/sessions`, `DELETE /Auth/sessions/{id}`, `GET /Auth/access-log`; passkeys: `POST /Auth/passkey/*` (WebAuthn) |
| Dependências | Passkeys no app exigem biblioteca nativa compatível com o SDK 57 (avaliar antes) |
| Ativação | Endpoints; trocar "Em breve" pela tela real |
| Testes | Encerrar sessão invalida o token; tentativas em excesso bloqueiam |
| Plano | Etapa 1 (sessões) e Etapa 2 (passkeys) |
