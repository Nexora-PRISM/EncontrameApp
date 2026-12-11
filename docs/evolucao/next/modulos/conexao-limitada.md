# Modo de conexão limitada

**Situação:** base publicada; cache e fila propostos. **Carregamento:** essencial.

| Campo | Conteúdo |
|---|---|
| Já existe | Faixa "Sem conexão", sessão que não cai por rede ruim, prazos maiores para a API acordar, rascunho local do cadastro, cache do React Query em memória |
| Propostas | Guardar no aparelho a última lista pública de casos com "Atualizado às 14h32"; marcar dado antigo como antigo; fila de relatos para envio posterior com o aviso "Ainda não enviado"; retomar envio interrompido |
| Regras | Nada pendente aparece como publicado; informação antiga nunca aparece como atual |
| Arquitetura | Cache persistente com o `local-store` já existente (sem biblioteca nova); fila em `lib/offline-queue.ts` testada |
| Segurança | Fila guarda só o relato da própria pessoa, criptografado pelo armazenamento seguro do sistema quando disponível; apagada após envio |
| Desempenho | Menos transferência ao reabrir; nada roda em segundo plano |
| Ativação | Sem API nova (usa os endpoints de relato) |
| Testes | Pendente × enviado, expiração do cache, reenvio sem duplicar |
| Plano | Etapa 2 |
