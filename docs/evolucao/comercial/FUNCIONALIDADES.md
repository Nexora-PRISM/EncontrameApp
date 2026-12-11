# Funcionalidades

Legenda: **Demonstração** = funciona de ponta a ponta com o repositório mock (dados fictícios, só na memória do
aparelho) · **Depende da API** = a tela está pronta, falta o endpoint · **Em breve** = aparece como "Em breve",
sem botão que finge funcionar.

## Para as pessoas

| Funcionalidade | Situação | Observação |
|---|---|---|
| Stories patrocinados (tela cheia, 5 s por imagem, tocar avança/volta, segurar pausa, "Fechar" sempre visível) | Demonstração | Sem som automático |
| Publicação, carrossel e campanha interativa (enquete) | Demonstração | Enquete mostra só o total; a empresa nunca vê quem votou |
| Curtir, salvar, compartilhar, conhecer a empresa, botão de ação | Demonstração | Em empresa fictícia, site e WhatsApp avisam o que abririam em vez de abrir |
| "Por que estou vendo este anúncio?" | Demonstração | Explica região e interesses declarados; nada mais é usado |
| Denunciar anúncio, benefício ou empresa (sem conta) | Demonstração | Na demonstração, avisa que nada foi enviado; com API, só diz "recebemos" com número e hora |
| Página da empresa (seguir, publicações, benefícios, como chegar, site, WhatsApp) | Demonstração | |
| Benefícios (filtro por tipo, regras, salvar) | Demonstração | Vencidos, esgotados e não iniciados não aparecem; golpe denunciado sai do ar até a análise |
| Empresas perto de você (lista) | Demonstração | Sem GPS contínuo; patrocinados no máximo 6; serviços úteis nunca são patrocinados |
| Impacto social | Demonstração | Resultados fictícios identificados; "Quero participar" abre o e-mail |
| Encontra-me Parceiros | Pronto | Lista vem de "Nossos apoiadores" (só marcas autorizadas); proposta por e-mail |
| Configurações e atividades (salvos, curtidas, seguindo, benefícios salvos, anúncios por interesses, regras) | Demonstração | Exige conta. Anúncios por interesses começam desligados |

Na `evolucao-next`, "Perto de você" (`/empresas/locais`) ganhou a vista de mapa, com marcador próprio de local (círculo azul
com ícone; serviço útil em azul-marinho). É uma tela separada: o mapa do Início e o dos alertas não mudaram.

## Para as empresas (portal)

| Funcionalidade | Situação | Observação |
|---|---|---|
| Cadastro com CNPJ (validado), razão social, responsável, contato, categoria, descrição e logotipo | Demonstração | E-mail gratuito é aceito, mas sinalizado para a equipe |
| Estados: incompleto → aguardando verificação → verificado / pendente de correção / reprovado / suspenso | Demonstração | Em análise ou suspenso, o cadastro não é editado; mudar dados de verificado volta para a verificação |
| Documentos de verificação (cartão CNPJ e documento do responsável, obrigatórios; contrato social opcional) | Demonstração (`evolucao-next`) | Imagem até 2 MB; sem os dois obrigatórios o cadastro não vai para verificação. Guardar o arquivo depende da API |
| Criador de anúncios em 10 etapas: formato, imagens, conteúdo, objetivo, região, período e orçamento, prévia, envio, análise, publicação | Demonstração | Bloqueia desaparecimento como propaganda e imitação de aviso de segurança; "grátis", "garantido" e "100%" vão para conferência |
| Campanhas: enviar, pausar, retomar, encerrar | Demonstração | Só as ações válidas para o estado aparecem |
| Resultados: impressões, alcance, cliques, interações, salvamentos, compartilhamentos, visitas, conversas, descartados, regiões | Demonstração | Calculados com as regras de métricas; regiões com menos de 10 pessoas aparecem como "menos de 10" |
| Benefícios criados pela empresa (cupom, desconto, brinde, condição especial) | Demonstração (`evolucao-next`) | Só empresa verificada e com plano que inclui benefícios; nasce "em análise" e só aparece para as pessoas depois de aprovado e dentro do período; a empresa pode retirar |
| Equipe da empresa: convidar editor ou somente leitura, tirar da equipe | Demonstração (`evolucao-next`) | Limite de pessoas do plano; sem convite repetido; o responsável não sai da própria equipe. Na demonstração, nenhum e-mail é enviado |
| Plano (recursos e limites configurados pela Nexora Prism) | Demonstração | Preço "a definir" |
| Assinatura, faturas, Pix, cartão, boleto | Em breve | Nenhum meio de pagamento ligado |

## Para a equipe Nexora Prism (`/equipe/comercial`)

| Funcionalidade | Situação | Observação |
|---|---|---|
| Ativação comercial (liga/desliga tudo para as pessoas) | Demonstração | Exige justificativa e vai para o histórico |
| Empresas: aprovar, pedir correção, reprovar, suspender, reativar | Demonstração | Justificativa obrigatória para pedir correção, reprovar e suspender; suspender tira as campanhas do ar |
| Campanhas: aprovar, pedir alterações, reprovar, suspender | Demonstração | Mostra os problemas de conteúdo detectados |
| Benefícios enviados pelas empresas: aprovar ou reprovar | Demonstração (`evolucao-next`) | Reprovar exige motivo; vai para o histórico |
| Denúncias: retirar do ar ou manter | Demonstração | Sempre com justificativa; quem denunciou não aparece |
| Planos: preço e limite de campanhas | Demonstração | Não aceita preço negativo nem limite inválido |
| Parceiros: estado, contrato, autorização de marca, contrapartidas, "aparece em público?" | Demonstração (só leitura) | |
| Financeiro | Em breve | Sem meio de pagamento |
| Histórico (auditoria) | Demonstração | Quem, quando, o quê e por quê |

## Fora do escopo desta etapa (não feito)

- Publicidade no mapa de alertas, nos alertas, nas notificações ou no "Pedir ajuda" (proibido).
- Vídeo enviado pela empresa (depende de armazenamento de vídeo na API).
- Cobrança real, assinatura de pessoas e compra dentro do app.
