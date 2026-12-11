# Encontra-me Connect

**Situação:** atalho Android e links publicados; o resto proposto. **Carregamento:** externo ao app principal.

| Campo | Conteúdo |
|---|---|
| Já existe | Atalho "Pedir ajuda" na tela inicial do Android (módulo nativo local), links do site para cada tela, compartilhamento |
| Propostas | Widget Android (casos perto e "Pedir ajuda"), relógio (atalho de emergência), APIs para instituições autorizadas (casos públicos e envio de relatos com chave institucional), painéis externos |
| Regras | Toda integração com autenticação, autorização, limite de uso e registro; nada de dado pessoal sem autorização |
| Arquitetura | Widget e relógio como módulos nativos separados (só no build que os incluir); API institucional no servidor, com chave por instituição |
| Desempenho | Fora do pacote do app até ser ligado |
| Ativação | Convênio por instituição; revisão jurídica |
| Plano | Etapa 2 |
