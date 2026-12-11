# Pendências e riscos

## Depende da API (não existe)

- Todos os endpoints de `API.md`. O repositório axios do app foi escrito, mas **não testado** contra servidor.
- Armazenamento de logotipos, imagens, vídeos e documentos.
- Chave anônima diária das métricas e limpeza dos eventos antigos.

## Depende de terceiros ou de decisão

| Item | Depende de |
|---|---|
| Preços dos planos e da publicidade | Nexora Prism |
| Meio de pagamento (Mercado Pago, Pagar.me, Stripe, Pix) | Contrato com provedor e credenciais (nenhuma foi criada) |
| Verificação de CNPJ automática | Serviço contratado ou consulta manual |
| Textos legais (termos, política de publicidade) | Jurídico |
| Parcerias com organizações citadas no pedido | Negociação e contrato; nenhuma é apresentada como parceira |
| Publicar | Autorização dos sócios |

## Resolvido na `evolucao-next` (demonstração)

- Marcador próprio de local no `BrandMap` (variantes opcionais `place` e `cluster`), usado só em "Perto de você".
- Criação de benefícios pelo portal, com análise da equipe.
- Equipe da empresa (convites para editor e somente leitura).
- Documentos de verificação obrigatórios antes do envio.

## Não feito (de propósito)

- **Vídeo** enviado pela empresa: precisa de uma biblioteca nova de vídeo (`expo-video`) e de armazenamento na API.
  Instalar pacote não foi possível neste ambiente e a regra é não acrescentar dependência sem necessidade.
- **Contestação** de anúncio reprovado pela empresa: hoje é pelo suporte por e-mail.
- Seção "Empresas" na Central de Ajuda (só quando ativar, para não descrever recurso que não está no ar).

## Riscos

| Risco | Mitigação já no código ou no plano |
|---|---|
| Publicidade parecer alerta | Selo "Patrocinado", sem vermelho, bloqueio de textos que imitam aviso, nenhum anúncio nas telas de segurança |
| Uso de casos como marketing | `adContentIssues` bloqueia; equipe analisa tudo antes de publicar |
| Vazamento de dados para anunciantes | Só totais, grupos < 10 escondidos, nenhum dado individual nos tipos da API |
| Golpe em benefícios | Denúncia sem conta; "golpe" tira do ar na hora; 3 denunciantes diferentes também |
| Base desatualizada | A linha de evolução partiu da `main` de 30/10/2026; a `main` já recebeu grupos, segurança infantil e o redesenho. A integração exige resolver essas diferenças |
| Peso do app | Sem dependências novas; aumento do pacote web medido em `TESTES.md` |
| Seção 16 do primeiro pedido | O documento recebido não tinha a seção 16 e a 15 terminava em "Deix"; o conteúdo foi completado com o "Prompt Mestre" (Encontra-me NEXT), que cobre Parceiros |
