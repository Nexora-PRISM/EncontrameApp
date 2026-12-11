import type { MaterialCommunityIcons } from '@expo/vector-icons';

import { env } from '@/lib/env';
import { msg } from '@/lib/i18n-msg';

/**
 * Perguntas frequentes da Central de Ajuda.
 * Regra: só descrever o que o app faz HOJE. Recurso que ainda não existe é dito como tal.
 * Ao lançar uma funcionalidade nova, atualize a resposta correspondente aqui.
 */
export type HelpCategoryId =
  | 'protecao'
  | 'inicio'
  | 'alertas'
  | 'relatos'
  | 'emergencia'
  | 'rotas'
  | 'conta'
  | 'privacidade'
  | 'golpes'
  | 'sofia';

export type HelpCategory = {
  id: HelpCategoryId;
  title: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
};

export type HelpArticle = {
  id: string;
  category: HelpCategoryId;
  question: string;
  answer: string;
  /** Palavras extras para a busca (sinônimos). */
  keywords?: string;
  /** Só aparece quando o recurso está ligado neste aplicativo (ver lib/env.ts). */
  requires?: 'sightingReports' | 'volunteers' | 'vision' | 'confidentialTips' | 'supporters' | 'tripSharing';
  /** Some quando o recurso está ligado (a resposta antiga dizia que ele ainda não existia). */
  hiddenWhen?: 'tripSharing';
};

/** Recursos que dependem de variável de ambiente: a ajuda só fala deles quando estão ligados. */
const FEATURE_ENABLED: Record<NonNullable<HelpArticle['requires']>, boolean> = {
  sightingReports: env.sightingReportsEnabled,
  volunteers: env.volunteersEnabled,
  vision: env.visionEnabled,
  confidentialTips: env.confidentialTipsEnabled,
  supporters: env.supportersEnabled,
  tripSharing: env.tripSharingEnabled,
};

export const HELP_CATEGORIES: HelpCategory[] = [
  { id: 'protecao', title: msg('Crianças e mulheres'), icon: 'heart-outline' },
  { id: 'inicio', title: msg('Primeiros passos'), icon: 'compass-outline' },
  { id: 'alertas', title: msg('Pessoas desaparecidas'), icon: 'account-search-outline' },
  { id: 'relatos', title: msg('Avistamentos e mapa'), icon: 'map-marker-radius-outline' },
  { id: 'emergencia', title: msg('Emergência'), icon: 'phone-alert' },
  { id: 'rotas', title: msg('Rotas e círculo familiar'), icon: 'map-marker-path' },
  { id: 'conta', title: msg('Cadastro, login e senha'), icon: 'account-key-outline' },
  { id: 'privacidade', title: msg('Privacidade e localização'), icon: 'shield-lock-outline' },
  { id: 'golpes', title: msg('Segurança e golpes'), icon: 'alert-octagon-outline' },
  { id: 'sofia', title: msg('Sofia e grupo de apoio'), icon: 'robot-happy-outline' },
];

const ALL_HELP_ARTICLES: HelpArticle[] = [
  {
    id: 'prioridade',
    category: 'protecao',
    question: msg('O Encontra-me é só para crianças e mulheres?'),
    answer:
      msg('Não. Qualquer pessoa pode usar o app e cadastrar quem desapareceu. A proteção de crianças e de mulheres é uma prioridade do projeto, por isso há atalhos e orientações específicas para elas.'),
    keywords: msg('público todos prioridade'),
  },
  {
    id: 'ficha-identificacao',
    category: 'protecao',
    question: msg('Como deixar os dados prontos caso alguém da família suma?'),
    answer:
      msg('No menu, "Ficha de identificação" guarda foto do rosto, sinais particulares, informações de saúde e comunicação e o telefone de quem cuida — útil para crianças, idosos e pessoas com Alzheimer ou autismo. Antes de um passeio, tire a "foto do dia" com a roupa de hoje; ela some sozinha em 24 horas. A ficha fica só neste aparelho, nada é enviado. Se a pessoa sumir, ligue 190, use "Mostrar para a polícia" e, se quiser, "Comunicar desaparecimento", que abre o cadastro já preenchido para você conferir (as informações de saúde não vão para o cadastro público).'),
    keywords: msg('ficha identificação foto do dia roupa prevenção criança idoso alzheimer autismo'),
  },
  {
    id: 'crianca-desapareceu',
    category: 'protecao',
    question: msg('Uma criança desapareceu. O que faço primeiro?'),
    answer:
      msg('Ligue 190 e procure a delegacia mais próxima imediatamente. Não é preciso esperar 24 horas: a lei determina que a busca por crianças e adolescentes desaparecidos comece logo após a comunicação. Depois, cadastre a criança no app com uma foto recente.'),
    keywords: msg('criança filho filha menor desaparecida 24 horas'),
  },
  {
    id: 'ligue-180',
    category: 'protecao',
    question: msg('Estou sofrendo violência. Para onde ligo?'),
    answer:
      msg('Em perigo agora, ligue 190. Para orientação e denúncia de violência contra a mulher, ligue 180 (Central de Atendimento à Mulher, 24 horas e gratuito). Os dois números estão no botão vermelho "Pedir ajuda".'),
    keywords: msg('violência doméstica mulher 180 agressão'),
  },
  {
    id: 'medida-protetiva',
    category: 'protecao',
    question: msg('O que é medida protetiva?'),
    answer:
      msg('É uma proteção que a Justiça pode dar à mulher em situação de violência doméstica, como afastar o agressor. O pedido pode ser feito na delegacia, de preferência na Delegacia da Mulher (Lei Maria da Penha).'),
    keywords: msg('maria da penha protetiva delegacia mulher'),
  },
  {
    id: 'disque-100',
    category: 'protecao',
    question: msg('Como denuncio risco ou violência contra uma criança?'),
    answer:
      msg('Ligue 100 (Disque Direitos Humanos), gratuito. Se a criança estiver em perigo agora, ligue 190. Você também pode procurar o Conselho Tutelar da sua cidade.'),
    keywords: msg('criança abuso violência conselho tutelar 100'),
  },
  {
    id: 'foto-crianca',
    category: 'protecao',
    question: msg('Que cuidados tomar ao divulgar uma criança?'),
    answer:
      msg('Use uma foto recente só do rosto, sem uniforme ou nome da escola. Não publique endereço, rotina, escola nem documentos. Ao divulgar em redes sociais, inclua só o essencial: nome, foto, cidade e data.'),
    keywords: msg('foto imagem criança exposição escola'),
  },
  {
    id: 'o-que-e',
    category: 'inicio',
    question: msg('O que é o Encontra-me?'),
    answer:
      msg('É um aplicativo de mobilização social para ajudar a encontrar pessoas desaparecidas. Você pode ver casos perto de você no mapa, cadastrar uma pessoa desaparecida e informar onde viu alguém. O Encontra-me é um produto da Nexora Prism.'),
    keywords: msg('sobre app objetivo'),
  },
  {
    id: 'ver-proximos',
    category: 'inicio',
    question: msg('Como vejo pessoas desaparecidas perto de mim?'),
    answer:
      msg('Na tela Início, permita o acesso à localização. As fotos de "Alertas recentes" e o mapa mostram casos próximos. Arraste o mapa para baixo para abrir a lista e role para ver mais. Os botões ao lado de "Alertas recentes" trocam entre foto, com o nome embaixo, e cartão. Os botões no alto do mapa filtram por idade: a borda usa a cor do tema e o botão escolhido fica preenchido. O botão de satélite troca a imagem do mapa. Para buscar por nome ou ver a lista completa, toque na lupa no alto da tela ou em "Ver todos": lá dá para filtrar por cidade, estado, bairro, idade e situação. No celular, o botão Filtros fica acima dos atalhos de idade. Na lista, os botões ao lado do total trocam entre os cartões horizontais e fotos quadradas só com o nome embaixo. O número abaixo dos filtros é o total dessa busca.'),
    keywords: msg('mapa lista perto localização filtro satélite crianças idosos'),
  },
  {
    id: 'notificacoes',
    category: 'inicio',
    question: msg('O app envia notificações?'),
    answer:
      msg('Só se você ligar, em Configurações › Notificações, no aplicativo de celular. O "Lembrete de cadastros salvos" avisa uma vez por dia, às 19h, enquanto houver cadastro feito neste aparelho aguardando envio; ele só é enviado quando você revisa e confirma. Os avisos de casos perto de você, de novos cadastros da sua região e dos casos que você acompanha aparecem como "Em breve" enquanto não forem lançados. Quando estiverem disponíveis, você precisa estar com a conta conectada. Na tela bloqueada, a notificação não mostra nome nem foto. Os avisos podem atrasar e o app não avisa a polícia: em emergência, ligue 190.'),
    keywords: msg('notificação aviso lembrete alerta push acompanhar seguir'),
  },
  {
    id: 'acompanhar-caso',
    category: 'alertas',
    question: msg('Como acompanho um caso?'),
    answer:
      msg('Quando o recurso estiver disponível no seu aplicativo, a página da pessoa mostra o botão "Acompanhar este caso". Com a conta conectada, toque nele e permita as notificações: você recebe um aviso quando o caso mudar de situação ou receber um novo avistamento. Toque de novo para parar. Para desligar todos esses avisos, use Configurações › Notificações.'),
    keywords: msg('acompanhar seguir caso atualização notificação'),
  },
  {
    id: 'avisos-seguranca',
    category: 'relatos',
    question: msg('Posso avisar sobre uma rua perigosa?'),
    answer:
      msg('O mapa do Início mostra losangos amarelos com avisos da comunidade, como "assaltos frequentes" ou "rua deserta à noite". Toque num aviso para ver o horário e a referência do lugar e marcar "Continua assim" ou "Não está mais assim". Para avisar, entre na sua conta e toque em "Adicionar aviso". Fale do lugar, nunca de pessoas: sem nomes, placas ou telefones. O aviso some em 30 dias se ninguém confirmar. São relatos da comunidade, não verificados, e não substituem a polícia: em perigo, use "Pedir ajuda".'),
    keywords: msg('aviso rua perigosa assalto deserta escura iluminação horário segurança comunidade mapa'),
  },
  {
    id: 'rever-tutorial',
    category: 'inicio',
    question: msg('Como vejo o passo a passo do app de novo?'),
    answer:
      msg('Abra o Menu e toque em "Como usar o app". Também dá em Configurações > Aparência e acessibilidade > "Ver o passo a passo de novo". Em qualquer passo, "Pular" fecha o passo a passo.'),
    keywords: msg('tutorial apresentação onboarding passo a passo como usar ajuda'),
  },
  {
    id: 'tema',
    category: 'inicio',
    question: msg('Como deixo o app claro ou escuro?'),
    answer:
      msg('No menu do Início (ícone de três linhas na barra inferior), em "Tema do app", escolha Auto, Claro ou Escuro. A mesma opção fica em Configurações › Aparência e acessibilidade. Auto (automático) acompanha o modo do celular.'),
    keywords: msg('tema escuro claro modo noturno dark aparência cores'),
  },
  {
    id: 'idioma',
    category: 'inicio',
    question: msg('Como mudo o idioma do app?'),
    answer:
      msg('No menu do Início (barra inferior), em "Idioma", toque em PT (português), EN (inglês), ES (espanhol) ou Auto. A mesma opção fica em Configurações › Idioma. Auto segue o idioma do celular; se ele estiver em outro idioma, o app aparece em inglês. Não são traduzidos: o que as pessoas escrevem nos casos e nas conversas e as respostas da Sofia. Os números de emergência continuam os do Brasil (190, 180, 100, 192 e 193).'),
    keywords: msg('idioma língua linguagem inglês espanhol português tradução english español language'),
  },
  {
    id: 'cadastrar',
    category: 'alertas',
    question: msg('Como cadastro uma pessoa desaparecida?'),
    answer:
      msg('Toque em "Cadastrar" na barra inferior, no botão laranja "Cadastrar pessoa" embaixo do mapa no computador, ou abra o menu e escolha "Cadastrar uma pessoa". Preencha o nome completo, a localidade onde a pessoa foi vista pela última vez, a idade e um telefone de contato. No fim do formulário, informe seu vínculo com a pessoa e confirme a declaração de veracidade. Foto, cidade, estado, país e características físicas são opcionais, mas ajudam muito.'),
    keywords: msg('novo alerta cadastro registrar'),
  },
  {
    id: 'divulgar-caso',
    category: 'alertas',
    question: msg('Como divulgo um caso?'),
    answer:
      msg('Abra o caso e toque em "Divulgar este caso". O texto pronto — nome, idade, onde e quando a pessoa foi vista e características — abre no compartilhamento do celular para você mandar por WhatsApp ou redes sociais. Ele não inclui telefone nem endereço.'),
    keywords: msg('divulgar compartilhar whatsapp redes sociais espalhar'),
  },
  {
    id: 'cadastrar-sem-conta',
    category: 'alertas',
    question: msg('Posso cadastrar sem ter conta?'),
    answer:
      msg('Sim, mas o cadastro fica salvo só neste aparelho e aparece como "Cadastro pendente" — ninguém mais o vê. Para enviá-lo, entre na sua conta e toque em "Revisar e enviar" no próprio cadastro ou em Meu perfil: você confere os dados, completa o que faltar e confirma a declaração. Nada é enviado sem essa revisão, nem quando alguém entra numa conta neste aparelho. Você pode apagar esses cadastros em Configurações > Privacidade e localização.'),
    keywords: msg('offline visitante pendente revisar enviar'),
  },
  {
    id: 'vinculo-bo',
    category: 'alertas',
    question: msg('Por que o app pede meu vínculo e o boletim de ocorrência?'),
    answer:
      msg('Para proteger quem está desaparecido e evitar cadastros falsos ou feitos para perseguir alguém — por exemplo, uma mulher que se afastou para se proteger. Você informa seu vínculo com a pessoa e confirma que as informações são verdadeiras. Para crianças e adolescentes (menos de 18 anos), o número do boletim de ocorrência é obrigatório; para adultos, é recomendado. Não é preciso esperar 24 horas para registrar o boletim.'),
    keywords: msg('boletim ocorrência bo vínculo declaração menor criança adolescente'),
  },
  {
    id: 'status',
    category: 'alertas',
    question: msg('O que significam as situações de cada caso?'),
    answer:
      msg('Cada caso mostra uma situação, como Pendente, Procurado, Alerta ou Encontrado. "Cadastro pendente" indica um cadastro que ainda está só no seu aparelho e não foi enviado.'),
    keywords: msg('status pendente procurado alerta encontrado'),
  },
  {
    id: 'encerrar-caso',
    category: 'alertas',
    question: msg('A pessoa foi encontrada. Como encerro o caso?'),
    answer:
      msg('Abra o caso e, no fim da página, toque em "Pedir correção ou atualização". Seu app de e-mail abre com a identificação do caso: conte o que mudou e envie. O pedido só chega à equipe quando você enviar o e-mail. O encerramento direto pelo app ainda não existe.'),
    keywords: msg('encontrada localizada encerrar fechar'),
  },
  {
    id: 'avistamento',
    category: 'relatos',
    question: msg('Como informo que vi uma pessoa?'),
    answer:
      msg('Abra o caso da pessoa e toque para informar um avistamento. Você pode usar sua localização atual, digitar o endereço ou ajustar o ponto no mapa. É preciso estar com a conta conectada.'),
    keywords: msg('vi avistei relato informar'),
  },
  {
    id: 'avistamento-relato',
    category: 'relatos',
    question: msg('O que acontece depois que envio um relato de avistamento?'),
    answer:
      msg('O relato recebe um número e a situação "Recebido". Ele não é publicado: a equipe analisa antes de qualquer mudança no caso, e a situação pode passar para "Aguardando análise", "Em análise", "Considerado relevante", "Não confirmado" ou "Encerrado". A foto, se você anexar, vai só para a análise. Acompanhe tudo em Perfil › Meus relatos. Se o envio não for confirmado, a tela avisa e você pode tentar de novo.'),
    keywords: msg('relato número situação análise meus relatos foto'),
    requires: 'sightingReports',
  },
  {
    id: 'linha-do-tempo',
    category: 'relatos',
    question: msg('O que é a linha do tempo do caso?'),
    answer:
      msg('Na página do caso, toque em "Linha do tempo do caso". Ela mostra, em ordem, o que se sabe do caso: o cadastro, os avistamentos informados e, quando houver, mudanças de situação e atualizações. Cada item diz se a informação foi confirmada, informada no cadastro, está aguardando análise, não foi confirmada ou foi corrigida. Os locais aparecem só com bairro e cidade. Avistamentos não confirmam onde a pessoa está.'),
    keywords: msg('linha do tempo histórico acontecimentos classificação'),
  },
  {
    id: 'quero-ajudar',
    category: 'alertas',
    question: msg('Como posso ajudar como voluntário?'),
    answer:
      msg('No menu, toque em "Quero ajudar". Leia as orientações de segurança, informe a cidade ou o bairro e escolha como quer ajudar, como compartilhar cartazes oficiais ou receber alertas da sua região. Voluntários nunca fazem buscas sozinhos, não abordam pessoas e não recebem dados das famílias. Não existe ranking.'),
    keywords: msg('voluntário voluntariado ajudar colaborar'),
    requires: 'volunteers',
  },
  {
    id: 'vision',
    category: 'alertas',
    question: msg('O que é o Encontra-me Vision (rede de câmeras)?'),
    answer:
      msg('É uma rede de câmeras participantes: moradores, comércios, condomínios e instituições cadastram suas câmeras para ajudar nas buscas. No menu, "Rede de câmeras" mostra só as regiões com mais ou menos cobertura — ninguém assiste a gravações nem vê onde ficam as câmeras. Quem tem câmera pode cadastrá-la e decide cada pedido de preservação de imagens, podendo pausar ou sair quando quiser. As gravações só são analisadas por autoridades habilitadas, com justificativa e registro. A análise compara roupas e acessórios, nunca o rosto, e semelhança não confirma que a pessoa foi encontrada.'),
    keywords: msg('câmera câmeras vision rede gravação imagens preservação'),
    requires: 'vision',
  },
  {
    id: 'pista-confidencial',
    category: 'relatos',
    question: msg('Posso enviar uma informação sem me expor?'),
    answer:
      msg('Sim. No menu ou na página do caso, toque em "Enviar informação confidencial". Sua identidade nunca aparece na área pública e fica guardada separada da informação; só pessoas autorizadas podem abri-la, e cada acesso fica registrado. Você pode escolher não ser contatado. Não é anonimato absoluto: o servidor guarda dados técnicos de acesso exigidos por lei, e a Justiça pode pedir esses dados. Em caso de risco agora, ligue 190.'),
    keywords: msg('confidencial denúncia anônimo sigilo testemunha pista'),
    requires: 'confidentialTips',
  },
  {
    id: 'apoiadores',
    category: 'inicio',
    question: msg('Quem são os apoiadores do Encontra-me?'),
    answer:
      msg('São empresas e organizações que apoiam o projeto. Elas aparecem no fim da lista do Início, no "Sobre o app" e em "Nossos apoiadores", no menu, só depois que a equipe confirma a autorização para mostrar o nome e o logotipo. Apoiar o projeto não dá acesso a dados de casos nem de quem usa o app. Empresas interessadas podem falar com a equipe pela página "Nossos apoiadores".'),
    keywords: msg('apoiador apoiadores patrocinador parceiro empresa marca logotipo'),
    requires: 'supporters',
  },
  {
    id: 'central-apoio',
    category: 'alertas',
    question: msg('Alguém da minha família desapareceu. O que eu faço?'),
    answer:
      msg('Não espere: não existe prazo mínimo para comunicar um desaparecimento. Se houver risco imediato, ligue 190 e registre o boletim de ocorrência. No menu, a "Central de Apoio às Famílias" mostra o passo a passo, o que reunir, como evitar golpes e onde encontrar apoio.'),
    keywords: msg('família desapareceu primeiros passos boletim apoio'),
  },
  {
    id: 'cartaz-qr',
    category: 'alertas',
    question: msg('Como faço um cartaz com QR Code?'),
    answer:
      msg('Abra o caso e toque em "Cartaz com QR Code". Escolha o formato (vertical para imprimir ou quadrado para redes sociais) e o que aparece. O QR Code leva à página do caso, que mostra sempre a situação atual. No computador, use "Imprimir ou salvar em PDF"; no celular, mostre o cartaz na tela ou tire um print. O cartaz nunca mostra telefone, endereço ou documentos, e não é gerado para casos encerrados ou ainda em aprovação.'),
    keywords: msg('cartaz qr code imprimir divulgar pdf'),
  },
  {
    id: 'avistamento-confirmado',
    category: 'relatos',
    question: msg('Um avistamento significa que a pessoa foi encontrada?'),
    answer:
      msg('Não. Um avistamento é uma informação enviada por alguém da comunidade e não é uma confirmação. Em situação urgente, ligue para a polícia (190).'),
    keywords: msg('confirmado verdade verificado'),
  },
  {
    id: 'historico-mapa',
    category: 'relatos',
    question: msg('O que é o histórico no mapa de um caso?'),
    answer:
      msg('São os locais informados para aquela pessoa, em ordem de data. O ponto mais recente aparece destacado.'),
    keywords: msg('histórico trajeto rastro'),
  },
  {
    id: 'botao-telefone',
    category: 'emergencia',
    question: msg('O que faz o botão vermelho "Pedir ajuda"?'),
    answer:
      msg('No celular ele fica no centro da barra inferior; no computador, no alto da tela, ao lado da busca. Ao tocar, você pode acionar o alerta de emergência (com contagem de 10 segundos), escolher para quem ligar (190, 180, 100, 192 ou 193), mandar sua localização a alguém de confiança ou comunicar um desaparecimento. A ligação é feita pelo seu celular, como uma chamada comum: o aplicativo não avisa a polícia sozinho.'),
    keywords: msg('emergência 190 polícia ligar socorro botão vermelho pânico'),
  },
  {
    id: 'numeros-emergencia',
    category: 'emergencia',
    question: msg('Quais números de emergência posso usar?'),
    answer:
      msg('190 — Polícia Militar. 180 — Central de Atendimento à Mulher. 100 — Disque Direitos Humanos (crianças e adolescentes). 192 — SAMU. 193 — Bombeiros. 188 — CVV (apoio emocional, 24 horas). As ligações são gratuitas.'),
    keywords: msg('samu bombeiros cvv telefone'),
  },
  {
    id: 'botao-panico',
    category: 'emergencia',
    question: msg('Como funciona o alerta de emergência?'),
    answer:
      msg('Em "Pedir ajuda", toque em "Acionar alerta de emergência". Começa uma contagem de 10 segundos com um botão grande para cancelar — assim um toque sem querer não vira alerta. Ao fim, o telefone abre com o 190 (você toca em ligar) e sua localização fica pronta para mandar aos seus contatos de confiança por WhatsApp ou SMS. O envio automático do alerta para o Encontra-me só aparece quando estiver disponível, e a tela só diz que ele foi recebido depois da confirmação do servidor.'),
    keywords: msg('pânico alerta contagem 10 segundos cancelar socorro contatos'),
  },
  {
    id: 'contatos-confianca',
    category: 'emergencia',
    question: msg('O que são os contatos de confiança?'),
    answer:
      msg('São até 5 pessoas para quem você manda sua localização com um toque, por WhatsApp ou SMS. Cadastre em Configurações › Emergência › Contatos de confiança. A lista fica salva só neste aparelho e não vai para o servidor. O app abre o WhatsApp ou o SMS com a mensagem pronta: ela só chega quando você toca em enviar.'),
    keywords: msg('contatos confiança família avisar whatsapp sms'),
  },
  {
    id: 'compartilhar-localizacao',
    category: 'emergencia',
    question: msg('Como mando minha localização para alguém?'),
    answer:
      msg('Em "Pedir ajuda", toque em "Compartilhar minha localização" (também em Configurações › Emergência). O app pega sua posição atual e monta uma mensagem com o link do mapa. Escolha um contato de confiança (WhatsApp ou SMS) ou outro aplicativo do celular. Sem permissão de localização, a mensagem vai sem o link.'),
    keywords: msg('localização compartilhar mandar onde estou mapa whatsapp'),
  },
  {
    id: 'chegada-segura',
    category: 'emergencia',
    question: msg('O app pode perguntar se eu cheguei bem?'),
    answer:
      msg('Sim. No menu, "Chegada segura": diga para onde vai (opcional) e em quanto tempo espera chegar. No horário, uma notificação pergunta se você chegou; toque em "Cheguei bem" para encerrar ou peça mais 15 minutos. Se não confirmar, o app mostra a opção de mandar sua localização daquele momento para seus contatos de confiança e de ligar 190. O app não acompanha você pelo mapa e não avisa ninguém sozinho: a mensagem só sai quando você envia. Combine antes com alguém de confiança.'),
    keywords: msg('chegada segura cheguei bem voltar para casa sozinha trajeto lembrete'),
  },
  {
    id: 'atalho-emergencia',
    category: 'emergencia',
    question: msg('Posso pedir ajuda sem abrir o app?'),
    answer:
      msg('Sim, no Android. Entre na sua conta, vá em Configurações › Emergência e ative "Atalho na tela inicial". Depois toque em "Adicionar à tela inicial" e confirme na janela do Android. O ícone vermelho "Pedir ajuda" abre direto a tela de emergência, onde você escolhe o número com um toque. Se o seu celular não adicionar o ícone sozinho, toque e segure o ícone do Encontra-me e arraste "Pedir ajuda" para a tela inicial.'),
    keywords: msg('atalho widget tela inicial sem abrir rápido botão emergência'),
  },
  {
    id: 'atalho-seguranca',
    category: 'emergencia',
    question: msg('O atalho liga ou envia algo sozinho?'),
    answer:
      msg('Não. O atalho só abre a tela "Pedir ajuda". Nada é ligado ou enviado sem você tocar no número ou confirmar a mensagem. Ligar para 190, 180 ou 100 e mandar sua localização nunca exigem login. Para desligar o atalho, vá em Configurações › Emergência.'),
    keywords: msg('atalho seguro acidental desativar'),
  },
  {
    id: 'rotas',
    category: 'rotas',
    question: msg('Posso acompanhar meu trajeto até chegar em casa?'),
    answer:
      msg('O monitoramento ampliado de trajetos é um recurso futuro e ainda não está disponível. Quando for lançado, só funcionará com sua permissão e terminará assim que você chegar ao destino. Mandar sua localização atual para um contato já funciona e é grátis.'),
    keywords: msg('rota trajeto acompanhar caminho'),
    hiddenWhen: 'tripSharing',
  },
  {
    id: 'trajeto-compartilhar',
    category: 'rotas',
    question: msg('Como compartilho meu trajeto com alguém de confiança?'),
    answer:
      msg('No menu, "Trajeto compartilhado" (ou em Chegada segura › Compartilhar com contatos). Primeiro, convide as pessoas em "Contatos e convites": cada uma aceita no app, com a conta dela. Depois, toque em "Compartilhar trajeto", diga de onde sai, para onde vai, em quanto tempo espera chegar e a tolerância, escolha até 5 contatos e confirme que entendeu como funciona. No horário previsto, o app pergunta se você chegou. "Sim, cheguei em segurança" encerra na hora; "Ainda estou em deslocamento" dá mais 15 minutos. Você também pode mudar o destino ou encerrar quando quiser. Para quem não tem conta, marque "Criar também um link de acompanhamento" e mande o link pelo WhatsApp: a pessoa vê seu deslocamento no mapa até você chegar. Você pode desativar o link quando quiser.'),
    keywords: msg('trajeto compartilhar localização tempo real contatos acompanhar caminho casa'),
    requires: 'tripSharing',
  },
  {
    id: 'trajeto-acompanhar',
    category: 'rotas',
    question: msg('Como acompanho o trajeto de alguém?'),
    answer:
      msg('Você só acompanha quem enviou um convite e foi aceito por você, e só os trajetos em que essa pessoa escolheu você. Ninguém começa a acompanhar outra pessoa sozinho. Em "Trajeto compartilhado", veja a última localização com o horário, o destino e a previsão. Se a localização parar de atualizar, pode ser bateria, internet ou o celular desligado: tente falar com a pessoa. Quando ela confirma a chegada ou encerra, a localização some.'),
    keywords: msg('acompanhar trajeto filho filha amiga convite contato de confiança'),
    requires: 'tripSharing',
  },
  {
    id: 'trajeto-sinal-alerta',
    category: 'rotas',
    question: msg('O que é o Sinal de Alerta?'),
    answer:
      msg('Se a pessoa não confirmar a chegada até o fim da tolerância, ou se a localização parar de atualizar, quem acompanha recebe um aviso. Se não conseguir falar com ela, pode acionar o Sinal de Alerta, contando como tentou contato. O alerta vai para a equipe do Encontra-me com a última localização, o horário e o trajeto. Ele não é publicado no app, não diz que a pessoa desapareceu e não chama a polícia: se houver risco, ligue 190. A própria pessoa pode tocar em "Estou bem" para encerrar. Se a família decidir, o cadastro de desaparecimento é feito normalmente e passa pela análise da equipe.'),
    keywords: msg('sinal de alerta não chegou atraso sem sinal sumiu equipe'),
    requires: 'tripSharing',
  },
  {
    id: 'trajeto-privacidade',
    category: 'rotas',
    question: msg('Quem vê minha localização quando compartilho um trajeto?'),
    answer:
      msg('Só os contatos que você escolheu para aquele trajeto, enquanto ele está ativo (no máximo 12 horas). Sua localização nunca aparece para o público nem no mapa do app. Com a tela desligada, ela só é enviada se você permitir, e o celular mostra um aviso fixo. As posições são apagadas 24 horas depois do fim; se houver Sinal de Alerta, ficam guardadas por até 90 dias para a análise da equipe. Você pode desfazer um vínculo de confiança a qualquer momento.'),
    keywords: msg('privacidade localização quem vê apagar dados lgpd'),
    requires: 'tripSharing',
  },
  {
    id: 'circulo',
    category: 'rotas',
    question: msg('O que é o círculo familiar?'),
    answer:
      msg('É um recurso futuro para compartilhar sua segurança com pessoas de confiança, sempre com convite e aceite de cada uma. Ele ainda não está disponível e nunca permitirá acompanhar alguém sem que essa pessoa saiba e concorde.'),
    keywords: msg('família círculo compartilhar'),
  },
  {
    id: 'criar-conta',
    category: 'conta',
    question: msg('Como crio minha conta?'),
    answer:
      msg('Na tela de entrada, escolha criar conta. São pedidos nome, CPF, e-mail, celular e CEP, o aceite das regras de uso e, depois, uma senha. Também é possível começar com sua conta Google. Seu CPF não aparece para outras pessoas no app.'),
    keywords: msg('cadastro registrar criar conta google'),
  },
  {
    id: 'regras',
    category: 'conta',
    question: msg('Quais são as regras de uso?'),
    answer:
      msg('Estão em Configurações > Regras de uso e privacidade. Em resumo: cadastre só casos reais, com vínculo ou autorização da família; não use o app para expor ou perseguir ninguém; e saiba que o uso não é anônimo — seus dados de cadastro identificam sua conta e podem ser usados para apurar abusos. A Política de Privacidade completa está publicada no site e em Sobre. Os Termos de Uso completos ainda estão em revisão jurídica.'),
    keywords: msg('regras termos uso política privacidade responsabilidade'),
  },
  {
    id: 'esqueci-senha',
    category: 'conta',
    question: msg('Esqueci minha senha. E agora?'),
    answer:
      msg('A recuperação de senha pelo próprio app ainda não está disponível. Use "Falar com o suporte", escolha "Cadastro, login ou senha" e escreva o e-mail da sua conta. Nunca envie sua senha para ninguém, nem para o suporte.'),
    keywords: msg('senha esqueci recuperar acesso'),
  },
  {
    id: 'biometria',
    category: 'conta',
    question: msg('Posso entrar com a digital ou o rosto?'),
    answer:
      msg('Sim, no celular. Ative em Configurações > Segurança > "Entrar com biometria". Com ela ligada, ao sair o app só trava a conta; para sair de vez, desligue a biometria antes.'),
    keywords: msg('digital face id biometria'),
  },
  {
    id: 'excluir-conta',
    category: 'conta',
    question: msg('Como excluo minha conta?'),
    answer:
      msg('Em Configurações > Minha conta, toque em "Excluir minha conta" e confirme. A conta e os dados pessoais são apagados na hora. Cadastros de pessoas desaparecidas que você publicou podem continuar no ar. Sem o app instalado, o pedido também pode ser feito pela página da política de privacidade.'),
    keywords: msg('excluir apagar conta deletar'),
  },
  {
    id: 'localizacao',
    category: 'privacidade',
    question: msg('Quando o app usa minha localização?'),
    answer:
      msg('Só enquanto o app está aberto: para mostrar casos perto de você e, quando você pede, para marcar o local de um avistamento ou mandar sua localização a um contato. O Encontra-me não acompanha sua localização em segundo plano.'),
    keywords: msg('gps localização rastreio segundo plano'),
  },
  {
    id: 'permissoes',
    category: 'privacidade',
    question: msg('Como mudo as permissões de localização, câmera ou fotos?'),
    answer:
      msg('Em Configurações > Privacidade e localização, toque em "Abrir ajustes do aparelho". Lá você liga ou desliga cada permissão do Encontra-me.'),
    keywords: msg('permissão câmera fotos galeria'),
  },
  {
    id: 'meus-dados',
    category: 'privacidade',
    question: msg('Como peço acesso ou correção dos meus dados?'),
    answer:
      msg('Use "Falar com o suporte" e escolha "Privacidade e meus dados". Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir acesso, correção e exclusão dos seus dados pessoais.'),
    keywords: msg('lgpd dados pessoais acesso correção'),
  },
  {
    id: 'golpe-dinheiro',
    category: 'golpes',
    question: msg('Alguém pediu dinheiro dizendo ter informações. É golpe?'),
    answer:
      msg('Desconfie. O Encontra-me nunca pede pagamento para divulgar um caso ou passar informações. Não faça depósitos nem PIX para desconhecidos, não envie códigos recebidos por SMS e procure a polícia. Você também pode nos avisar em "Denunciar conteúdo ou golpe".'),
    keywords: msg('golpe pix dinheiro extorsão resgate'),
  },
  {
    id: 'denunciar-cadastro',
    category: 'golpes',
    question: msg('Como denuncio um cadastro falso ou que coloca alguém em risco?'),
    answer:
      msg('Abra o caso e, no fim da página, toque em "Denunciar este cadastro". A denúncia fica registrada para a equipe. Dá para bloquear quem publicou, e o conteúdo dessa conta sai da sua lista. No grupo, cada mensagem de outra pessoa tem Denunciar e Bloquear. Em perigo, ligue 190.'),
    keywords: msg('denúncia denunciar falso remover retirar sou eu perseguição'),
  },
  {
    id: 'golpe-dados',
    category: 'golpes',
    question: msg('Como me proteger ao divulgar um caso?'),
    answer:
      msg('Evite publicar endereço de casa, rotina da família e documentos. Use um telefone de contato que você possa atender e confirme qualquer informação recebida com a polícia antes de agir.'),
    keywords: msg('segurança exposição endereço'),
  },
  {
    id: 'sofia',
    category: 'sofia',
    question: msg('Quem é a Sofia?'),
    answer:
      msg('A Sofia é uma inteligência artificial para conversar e oferecer apoio. Ela não substitui psicólogo, médico ou atendimento de emergência. Em crise, ligue 188 (CVV) ou 192 (SAMU).'),
    keywords: msg('ia inteligência artificial chat apoio'),
  },
  {
    id: 'grupo',
    category: 'sofia',
    question: msg('O que é o grupo de apoio?'),
    answer:
      msg('É uma conversa entre pessoas que usam o app, para troca de apoio. Não compartilhe dados pessoais, endereço ou documentos no grupo.'),
    keywords: msg('grupo conversa comunidade'),
  },
];

export const HELP_ARTICLES: HelpArticle[] = ALL_HELP_ARTICLES.filter(
  (article) => (!article.requires || FEATURE_ENABLED[article.requires]) && !(article.hiddenWhen && FEATURE_ENABLED[article.hiddenWhen]),
);

/** Normaliza para busca sem acento e sem maiúsculas. */
export function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Busca nas perguntas. Com `t`, procura também no texto traduzido (no idioma da tela) —
 * as palavras-chave em português continuam valendo.
 */
export function searchHelp(
  query: string,
  t?: (text: string, vars?: Record<string, string | number>) => string,
): HelpArticle[] {
  const needle = normalizeSearch(query);
  if (!needle) return HELP_ARTICLES;
  const terms = needle.split(/\s+/);
  return HELP_ARTICLES.filter((article) => {
    const original = `${article.question} ${article.answer} ${article.keywords ?? ''}`;
    const translated = t
      ? ` ${t(article.question)} ${t(article.answer)} ${article.keywords ? t(article.keywords) : ''}`
      : '';
    const haystack = normalizeSearch(original + translated);
    return terms.every((term) => haystack.includes(term));
  });
}
