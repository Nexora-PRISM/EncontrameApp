# Painel de transparência e impacto social

**Situação:** proposto. **Carregamento:** página pública sob demanda.

| Campo | Conteúdo |
|---|---|
| Objetivo | Mostrar números agregados da plataforma com honestidade |
| Indicadores | Alertas publicados e encerrados, avistamentos recebidos, participações, alcance das divulgações (estimado), empresas apoiadoras e instituições parceiras (só autorizadas), campanhas sociais |
| Regras | Sem dados pessoais, endereços ou telefones; **cada número diz se é medido ou estimado** e de quando é |
| Arquitetura | Página `/transparencia` (web e app) lendo `GET /Transparency/summary`, com cache de 1 hora |
| Modelo de dados | Visão agregada no servidor; nada individual |
| Ativação | Endpoint e aprovação dos números pelos sócios |
| Testes | Marca "estimado" presente; grupos pequenos escondidos |
| Plano | Etapa 2 |
