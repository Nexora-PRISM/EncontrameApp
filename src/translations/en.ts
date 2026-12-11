/**
 * Traduções para o inglês, indexadas pelo texto original em português (o texto-fonte do app).
 * Depois de criar ou mudar um texto no app, rode `npm run i18n:check` (scripts/check-i18n.js).
 * Nomes próprios e da marca (Encontra-me, Sofia, WhatsApp, CPF…) ficam iguais de propósito.
 */
export const en: Readonly<Record<string, string>> = {
  // components/bottom-bar.tsx
  'Pedir ajuda': 'Get help',
  'Mostra os números de emergência e como comunicar um desaparecimento':
    'Shows the emergency numbers and how to report a disappearance',
  'Início': 'Home',
  'Cadastrar': 'Register',
  // components/brand-field.tsx
  '{label}, obrigatório': '{label}, required',
  // components/brand-map.tsx
  'Você está aqui': 'You are here',
  // components/brand-map.web.tsx
  'Defina EXPO_PUBLIC_GOOGLE_MAPS_WEB_API_KEY no ambiente':
    'Set EXPO_PUBLIC_GOOGLE_MAPS_WEB_API_KEY in the environment',
  'Não foi possível carregar o mapa': 'Could not load the map',
  // components/brand-select.tsx
  'Escolher': 'Choose',
  // components/chat-typing-dots.tsx
  'Sofia está escrevendo': 'Sofia is typing',
  // components/emergency-sheet.tsx
  'Fechar': 'Close',
  'Escolha o que está acontecendo.': 'Choose what is happening.',
  'Acionar alerta de emergência. Contagem de 10 segundos, com opção de cancelar.':
    'Trigger emergency alert. 10-second countdown, with the option to cancel.',
  'Acionar alerta de emergência': 'Trigger emergency alert',
  'Contagem de 10 segundos para cancelar. Depois abre o 190 e deixa sua localização pronta para seus contatos.':
    '10-second countdown to cancel. Then it opens 190 and gets your location ready for your contacts.',
  'Perigo agora — ligar': 'Danger now — call',
  'Ligar {number}, {name}. {when}': 'Call {number}, {name}. {when}',
  'Ligar {number}, {name}': 'Call {number}, {name}',
  'Não foi possível abrir o telefone. Ligue manualmente para {number}.':
    'Could not open the phone. Dial {number} manually.',
  'Abrindo o telefone para ligar para {number}. Se nada acontecer, disque {number} manualmente.':
    'Opening the phone to call {number}. If nothing happens, dial {number} manually.',
  'Avisar alguém de confiança': 'Tell someone you trust',
  'Compartilhar minha localização': 'Share my location',
  'Mande onde você está por WhatsApp, SMS ou outro aplicativo.':
    'Send where you are by WhatsApp, SMS or another app.',
  'Desaparecimento': 'Disappearance',
  'Comunicar um desaparecimento': 'Report a disappearance',
  'Cadastre a pessoa no app. Faça também o boletim de ocorrência — não é preciso esperar 24 horas.':
    'Register the person in the app. Also file a police report — there is no need to wait 24 hours.',
  'Vi uma pessoa desaparecida': 'I saw a missing person',
  'Encontre o caso e informe onde a viu. Se ela estiver em perigo, ligue 190.':
    'Find the case and tell us where you saw them. If they are in danger, call 190.',
  'A ligação é feita pelo seu celular. O Encontra-me não avisa a polícia sozinho, e sua localização só chega aos seus contatos quando você envia a mensagem.':
    'The call is made from your phone. Encontra-me does not alert the police by itself, and your location only reaches your contacts when you send the message.',
  // components/google-auth-button.tsx
  'Continuar com Google': 'Continue with Google',
  // components/map-my-location-fab.tsx
  'Centralizar na minha localização': 'Center on my location',
  // components/person-alert-icon.tsx
  'Alerta': 'Alert',
  // components/register-fab.tsx
  'Cadastrar uma pessoa': 'Register a person',
  // components/screen-header.tsx
  'Voltar': 'Back',
  // components/settings-list.tsx
  'Em breve': 'Coming soon',
  'em breve': 'coming soon',
  // components/sofia-fab.tsx
  'Conversar com a Sofia': 'Talk to Sofia',
  // constants/emergency.ts
  'Polícia Militar': 'Military Police',
  'Você ou alguém está em perigo agora.': 'You or someone else is in danger right now.',
  'Central de Atendimento à Mulher': "Women's Helpline",
  'Violência contra a mulher. 24 horas, gratuito.':
    'Violence against women. 24 hours, free of charge.',
  'Disque Direitos Humanos': 'Human Rights Hotline',
  'Violência ou risco contra criança ou adolescente.': 'Violence or risk to a child or teenager.',
  'SAMU': 'SAMU (ambulance)',
  'Emergência médica.': 'Medical emergency.',
  'Bombeiros': 'Fire Department',
  'Resgate e incêndio.': 'Rescue and fire.',
  // constants/sofia-palettes.ts
  'Verde acolhedor': 'Welcoming green',
  'Azul sereno': 'Serene blue',
  'Lavanda suave': 'Soft lavender',
  'Areia quente': 'Warm sand',
  // features/ajuda/ajuda.controller.ts
  'Escreva pelo menos {MESSAGE_MIN} caracteres para podermos ajudar.':
    'Write at least {MESSAGE_MIN} characters so we can help.',
  // features/ajuda/help-content.ts
  'Crianças e mulheres': 'Children and women',
  'Primeiros passos': 'Getting started',
  'Pessoas desaparecidas': 'Missing people',
  'Avistamentos e mapa': 'Sightings and map',
  'Emergência': 'Emergency',
  'Rotas e círculo familiar': 'Routes and family circle',
  'Cadastro, login e senha': 'Registration, sign-in and password',
  'Privacidade e localização': 'Privacy and location',
  'Segurança e golpes': 'Safety and scams',
  'Sofia e grupo de apoio': 'Sofia and support group',
  'O Encontra-me é só para crianças e mulheres?': 'Is Encontra-me only for children and women?',
  'Não. Qualquer pessoa pode usar o app e cadastrar quem desapareceu. A proteção de crianças e de mulheres é uma prioridade do projeto, por isso há atalhos e orientações específicas para elas.':
    'No. Anyone can use the app and register someone who has disappeared. Protecting children and women is a priority of the project, which is why there are specific shortcuts and guidance for them.',
  'público todos prioridade': 'audience everyone priority',
  'Uma criança desapareceu. O que faço primeiro?': 'A child has disappeared. What do I do first?',
  'Ligue 190 e procure a delegacia mais próxima imediatamente. Não é preciso esperar 24 horas: a lei determina que a busca por crianças e adolescentes desaparecidos comece logo após a comunicação. Depois, cadastre a criança no app com uma foto recente.':
    'Call 190 and go to the nearest police station right away. There is no need to wait 24 hours: Brazilian law requires the search for missing children and teenagers to start as soon as it is reported. Then register the child in the app with a recent photo.',
  'criança filho filha menor desaparecida 24 horas': 'child son daughter minor missing 24 hours',
  'Estou sofrendo violência. Para onde ligo?': 'I am suffering violence. Who do I call?',
  'Em perigo agora, ligue 190. Para orientação e denúncia de violência contra a mulher, ligue 180 (Central de Atendimento à Mulher, 24 horas e gratuito). Os dois números estão no botão vermelho "Pedir ajuda".':
    'If you are in danger now, call 190. For guidance and to report violence against women, call 180 (Women\'s Helpline, 24 hours and free of charge). Both numbers are on the red "Get help" button.',
  'violência doméstica mulher 180 agressão': 'domestic violence woman 180 assault abuse',
  'O que é medida protetiva?': 'What is a protective order?',
  'É uma proteção que a Justiça pode dar à mulher em situação de violência doméstica, como afastar o agressor. O pedido pode ser feito na delegacia, de preferência na Delegacia da Mulher (Lei Maria da Penha).':
    "It is protection that the courts can grant to a woman experiencing domestic violence, such as keeping the aggressor away. You can request it at a police station, preferably at a Women's Police Station (Maria da Penha Law).",
  'maria da penha protetiva delegacia mulher':
    'maria da penha protective order police station woman',
  'Como denuncio risco ou violência contra uma criança?':
    'How do I report risk or violence against a child?',
  'Ligue 100 (Disque Direitos Humanos), gratuito. Se a criança estiver em perigo agora, ligue 190. Você também pode procurar o Conselho Tutelar da sua cidade.':
    'Call 100 (Human Rights Hotline), free of charge. If the child is in danger right now, call 190. You can also contact the Guardianship Council (Conselho Tutelar) in your city.',
  'criança abuso violência conselho tutelar 100': 'child abuse violence guardianship council 100',
  'Que cuidados tomar ao divulgar uma criança?':
    "What precautions should I take when sharing a child's case?",
  'Use uma foto recente só do rosto, sem uniforme ou nome da escola. Não publique endereço, rotina, escola nem documentos. Ao divulgar em redes sociais, inclua só o essencial: nome, foto, cidade e data.':
    "Use a recent photo of the face only, without a school uniform or the school's name. Do not publish the address, routine, school or documents. When sharing on social media, include only the essentials: name, photo, city and date.",
  'foto imagem criança exposição escola': 'photo picture child exposure school',
  'O que é o Encontra-me?': 'What is Encontra-me?',
  'É um aplicativo de mobilização social para ajudar a encontrar pessoas desaparecidas. Você pode ver casos perto de você no mapa, cadastrar uma pessoa desaparecida e informar onde viu alguém. O Encontra-me é um produto da Nexora Prism.':
    'It is a social mobilization app to help find missing people. You can see cases near you on the map, register a missing person and report where you saw someone. Encontra-me is a Nexora Prism product.',
  'sobre app objetivo': 'about app purpose',
  'Como vejo pessoas desaparecidas perto de mim?': 'How do I see missing people near me?',
  'Como deixo o app claro ou escuro?': 'How do I make the app light or dark?',
  'No menu do Início (ícone de três linhas na barra inferior), em "Tema do app", escolha Auto, Claro ou Escuro. A mesma opção fica em Configurações › Aparência e acessibilidade. Auto (automático) acompanha o modo do celular.':
    'In the Home menu (three-line icon on the bottom bar), under "App theme", choose Auto, Light or Dark. The same option is in Settings › Appearance and accessibility. Auto (automatic) follows your phone\'s mode.',
  'tema escuro claro modo noturno dark aparência cores':
    'theme dark light night mode appearance colors',
  'Como mudo o idioma do app?': "How do I change the app's language?",
  'No menu do Início (barra inferior), em "Idioma", toque em PT (português), EN (inglês), ES (espanhol) ou Auto. A mesma opção fica em Configurações › Idioma. Auto segue o idioma do celular; se ele estiver em outro idioma, o app aparece em inglês. Não são traduzidos: o que as pessoas escrevem nos casos e nas conversas e as respostas da Sofia. Os números de emergência continuam os do Brasil (190, 180, 100, 192 e 193).':
    'In the Home menu (bottom bar), under "Language", tap PT (Portuguese), EN (English), ES (Spanish) or Auto. The same option is in Settings › Language. Auto follows your phone\'s language; if it is set to another language, the app appears in English. Not translated: what people write in cases and conversations, and Sofia\'s replies. The emergency numbers are still the Brazilian ones (190, 180, 100, 192 and 193).',
  'idioma língua linguagem inglês espanhol português tradução english español language':
    'language languages english spanish portuguese translation idioma',
  'Como cadastro uma pessoa desaparecida?': 'How do I register a missing person?',
  'Toque em "Cadastrar" na barra inferior, no botão laranja "Cadastrar pessoa" embaixo do mapa no computador, ou abra o menu e escolha "Cadastrar uma pessoa". Preencha o nome completo, a localidade onde a pessoa foi vista pela última vez, a idade e um telefone de contato. No fim do formulário, informe seu vínculo com a pessoa e confirme a declaração de veracidade. Foto, cidade, estado, país e características físicas são opcionais, mas ajudam muito.':
    'Tap "Register" on the bottom bar, the orange "Register a person" button under the map on a computer, or open the menu and choose "Register a person". Fill in the full name, the place where the person was last seen, the age and a contact phone number. At the end of the form, state your relationship to the person and confirm the truthfulness statement. Photo, city, state, country and physical features are optional, but they help a lot.',
  'novo alerta cadastro registrar': 'new alert registration register report',
  'Como divulgo um caso?': 'How do I share a case?',
  'Abra o caso e toque em "Divulgar este caso". O texto pronto — nome, idade, onde e quando a pessoa foi vista e características — abre no compartilhamento do celular para você mandar por WhatsApp ou redes sociais. Ele não inclui telefone nem endereço.':
    'Open the case and tap "Share this case". The ready-made text — name, age, where and when the person was seen, and features — opens in your phone\'s share menu so you can send it by WhatsApp or social media. It does not include a phone number or address.',
  'divulgar compartilhar whatsapp redes sociais espalhar':
    'share spread whatsapp social media publicize',
  'Posso cadastrar sem ter conta?': 'Can I register without an account?',
  'Sim, mas o cadastro fica salvo só neste aparelho e aparece como "Cadastro pendente" — ninguém mais o vê. Para enviá-lo, entre na sua conta e toque em "Revisar e enviar" no próprio cadastro ou em Meu perfil: você confere os dados, completa o que faltar e confirma a declaração. Nada é enviado sem essa revisão, nem quando alguém entra numa conta neste aparelho. Você pode apagar esses cadastros em Configurações > Privacidade e localização.':
    'Yes, but the registration is saved only on this device and appears as "Pending registration" — no one else sees it. To send it, sign in to your account and tap "Review and send" on the registration itself or in My profile: you check the data, fill in what is missing and confirm the statement. Nothing is sent without this review, not even when someone signs in to an account on this device. You can delete these registrations in Settings > Privacy and location.',
  'offline visitante pendente revisar enviar': 'offline visitor pending review send',
  'Por que o app pede meu vínculo e o boletim de ocorrência?':
    'Why does the app ask for my relationship and the police report?',
  'Para proteger quem está desaparecido e evitar cadastros falsos ou feitos para perseguir alguém — por exemplo, uma mulher que se afastou para se proteger. Você informa seu vínculo com a pessoa e confirma que as informações são verdadeiras. Para crianças e adolescentes (menos de 18 anos), o número do boletim de ocorrência é obrigatório; para adultos, é recomendado. Não é preciso esperar 24 horas para registrar o boletim.':
    'To protect the person who is missing and to prevent false registrations or ones made to stalk someone — for example, a woman who left to protect herself. You state your relationship to the person and confirm that the information is true. For children and teenagers (under 18), the police report number (boletim de ocorrência) is required; for adults, it is recommended. There is no need to wait 24 hours to file the report.',
  'boletim ocorrência bo vínculo declaração menor criança adolescente':
    'police report bo relationship statement minor child teenager',
  'O que significam as situações de cada caso?': 'What does each case status mean?',
  'Cada caso mostra uma situação, como Pendente, Procurado, Alerta ou Encontrado. "Cadastro pendente" indica um cadastro que ainda está só no seu aparelho e não foi enviado.':
    'Each case shows a status, such as Pending, Missing, Alert or Found. "Pending registration" means a registration that is still only on your device and has not been sent.',
  'status pendente procurado alerta encontrado': 'status pending missing alert found',
  'A pessoa foi encontrada. Como encerro o caso?': 'The person was found. How do I close the case?',
  'Abra o caso e, no fim da página, toque em "Pedir correção ou atualização". Seu app de e-mail abre com a identificação do caso: conte o que mudou e envie. O pedido só chega à equipe quando você enviar o e-mail. O encerramento direto pelo app ainda não existe.':
    'Open the case and, at the bottom of the page, tap "Request a correction or update". Your email app opens with the case identification: tell us what changed and send it. The request only reaches the team when you send the email. Closing a case directly in the app does not exist yet.',
  'encontrada localizada encerrar fechar': 'found located close end',
  'Como informo que vi uma pessoa?': 'How do I report that I saw a person?',
  'Abra o caso da pessoa e toque para informar um avistamento. Você pode usar sua localização atual, digitar o endereço ou ajustar o ponto no mapa. É preciso estar com a conta conectada.':
    "Open the person's case and tap to report a sighting. You can use your current location, type the address or adjust the point on the map. You must be signed in to your account.",
  'vi avistei relato informar': 'saw spotted sighting report',
  'Um avistamento significa que a pessoa foi encontrada?':
    'Does a sighting mean the person was found?',
  'Não. Um avistamento é uma informação enviada por alguém da comunidade e não é uma confirmação. Em situação urgente, ligue para a polícia (190).':
    'No. A sighting is information sent by someone in the community and is not a confirmation. In an urgent situation, call the police (190).',
  'confirmado verdade verificado': 'confirmed true verified',
  'O que é o histórico no mapa de um caso?': 'What is the map history of a case?',
  'São os locais informados para aquela pessoa, em ordem de data. O ponto mais recente aparece destacado.':
    'These are the places reported for that person, in date order. The most recent point is highlighted.',
  'histórico trajeto rastro': 'history route trail',
  'O que faz o botão vermelho "Pedir ajuda"?': 'What does the red "Get help" button do?',
  'No celular ele fica no centro da barra inferior; no computador, no alto da tela, ao lado da busca. Ao tocar, você pode acionar o alerta de emergência (com contagem de 10 segundos), escolher para quem ligar (190, 180, 100, 192 ou 193), mandar sua localização a alguém de confiança ou comunicar um desaparecimento. A ligação é feita pelo seu celular, como uma chamada comum: o aplicativo não avisa a polícia sozinho.':
    'On a phone it is in the center of the bottom bar; on a computer, at the top of the screen, next to search. When you tap it, you can trigger the emergency alert (with a 10-second countdown), choose whom to call (190, 180, 100, 192 or 193), send your location to someone you trust or report a disappearance. The call is made from your phone, like a regular call: the app does not alert the police by itself.',
  'emergência 190 polícia ligar socorro botão vermelho pânico':
    'emergency 190 police call help red button panic',
  'Quais números de emergência posso usar?': 'Which emergency numbers can I use?',
  '190 — Polícia Militar. 180 — Central de Atendimento à Mulher. 100 — Disque Direitos Humanos (crianças e adolescentes). 192 — SAMU. 193 — Bombeiros. 188 — CVV (apoio emocional, 24 horas). As ligações são gratuitas.':
    "190 — Military Police. 180 — Women's Helpline. 100 — Human Rights Hotline (children and teenagers). 192 — SAMU (ambulance). 193 — Fire Department. 188 — CVV (emotional support, 24 hours). Calls are free of charge.",
  'samu bombeiros cvv telefone': 'ambulance samu fire department cvv phone',
  'Como funciona o alerta de emergência?': 'How does the emergency alert work?',
  'Em "Pedir ajuda", toque em "Acionar alerta de emergência". Começa uma contagem de 10 segundos com um botão grande para cancelar — assim um toque sem querer não vira alerta. Ao fim, o telefone abre com o 190 (você toca em ligar) e sua localização fica pronta para mandar aos seus contatos de confiança por WhatsApp ou SMS. O envio automático do alerta para o Encontra-me só aparece quando estiver disponível, e a tela só diz que ele foi recebido depois da confirmação do servidor.':
    'In "Get help", tap "Trigger emergency alert". A 10-second countdown starts with a large button to cancel — so an accidental tap does not become an alert. At the end, the phone opens with 190 (you tap call) and your location is ready to send to your trusted contacts by WhatsApp or SMS. Automatic sending of the alert to Encontra-me only appears when it is available, and the screen only says it was received after the server confirms it.',
  'pânico alerta contagem 10 segundos cancelar socorro contatos':
    'panic alert countdown 10 seconds cancel help contacts',
  'O que são os contatos de confiança?': 'What are trusted contacts?',
  'São até 5 pessoas para quem você manda sua localização com um toque, por WhatsApp ou SMS. Cadastre em Configurações › Emergência › Contatos de confiança. A lista fica salva só neste aparelho e não vai para o servidor. O app abre o WhatsApp ou o SMS com a mensagem pronta: ela só chega quando você toca em enviar.':
    'They are up to 5 people to whom you send your location with one tap, by WhatsApp or SMS. Add them in Settings › Emergency › Trusted contacts. The list is saved only on this device and does not go to the server. The app opens WhatsApp or SMS with the message ready: it only arrives when you tap send.',
  'contatos confiança família avisar whatsapp sms': 'trusted contacts family notify whatsapp sms',
  'Como mando minha localização para alguém?': 'How do I send my location to someone?',
  'Em "Pedir ajuda", toque em "Compartilhar minha localização" (também em Configurações › Emergência). O app pega sua posição atual e monta uma mensagem com o link do mapa. Escolha um contato de confiança (WhatsApp ou SMS) ou outro aplicativo do celular. Sem permissão de localização, a mensagem vai sem o link.':
    'In "Get help", tap "Share my location" (also in Settings › Emergency). The app gets your current position and builds a message with the map link. Choose a trusted contact (WhatsApp or SMS) or another app on your phone. Without location permission, the message goes without the link.',
  'localização compartilhar mandar onde estou mapa whatsapp':
    'location share send where am i map whatsapp',
  'Posso pedir ajuda sem abrir o app?': 'Can I ask for help without opening the app?',
  'Sim, no Android. Entre na sua conta, vá em Configurações › Emergência e ative "Atalho na tela inicial". Depois toque em "Adicionar à tela inicial" e confirme na janela do Android. O ícone vermelho "Pedir ajuda" abre direto a tela de emergência, onde você escolhe o número com um toque. Se o seu celular não adicionar o ícone sozinho, toque e segure o ícone do Encontra-me e arraste "Pedir ajuda" para a tela inicial.':
    'Yes, on Android. Sign in to your account, go to Settings › Emergency and turn on "Home screen shortcut". Then tap "Add to home screen" and confirm in the Android window. The red "Get help" icon opens the emergency screen directly, where you choose the number with one tap. If your phone does not add the icon by itself, touch and hold the Encontra-me icon and drag "Get help" to the home screen.',
  'atalho widget tela inicial sem abrir rápido botão emergência':
    'shortcut widget home screen without opening quick button emergency',
  'O atalho liga ou envia algo sozinho?': 'Does the shortcut call or send anything by itself?',
  'Não. O atalho só abre a tela "Pedir ajuda". Nada é ligado ou enviado sem você tocar no número ou confirmar a mensagem. Ligar para 190, 180 ou 100 e mandar sua localização nunca exigem login. Para desligar o atalho, vá em Configurações › Emergência.':
    'No. The shortcut only opens the "Get help" screen. Nothing is called or sent unless you tap the number or confirm the message. Calling 190, 180 or 100 and sending your location never require signing in. To turn off the shortcut, go to Settings › Emergency.',
  'atalho seguro acidental desativar': 'shortcut safe accidental turn off',
  'Posso acompanhar meu trajeto até chegar em casa?': 'Can I track my route until I get home?',
  'rota trajeto acompanhar caminho': 'route path track way',
  'O que é o círculo familiar?': 'What is the family circle?',
  'família círculo compartilhar': 'family circle share',
  'Como crio minha conta?': 'How do I create my account?',
  'Na tela de entrada, escolha criar conta. São pedidos nome, CPF, e-mail, celular e CEP, o aceite das regras de uso e, depois, uma senha. Também é possível começar com sua conta Google. Seu CPF não aparece para outras pessoas no app.':
    'On the welcome screen, choose to create an account. You are asked for your name, CPF (Brazilian taxpayer ID), email, mobile number and CEP (postal code), to accept the terms of use and then to choose a password. You can also start with your Google account. Your CPF is not shown to other people in the app.',
  'cadastro registrar criar conta google': 'registration register create account google sign up',
  'Quais são as regras de uso?': 'What are the terms of use?',
  'Estão em Configurações > Regras de uso e privacidade. Em resumo: cadastre só casos reais, com vínculo ou autorização da família; não use o app para expor ou perseguir ninguém; e saiba que o uso não é anônimo — seus dados de cadastro identificam sua conta e podem ser usados para apurar abusos. A Política de Privacidade completa está publicada no site e em Sobre. Os Termos de Uso completos ainda estão em revisão jurídica.':
    "They are in Settings > Terms of use and privacy. In short: register only real cases, with a relationship to the person or the family's authorization; do not use the app to expose or stalk anyone; and know that use is not anonymous — your registration data identifies your account and may be used to investigate abuse. The full Privacy Policy is published on the website and in About. The full Terms of Use are still under legal review.",
  'regras termos uso política privacidade responsabilidade':
    'rules terms use policy privacy responsibility',
  'Esqueci minha senha. E agora?': 'I forgot my password. What now?',
  'A recuperação de senha pelo próprio app ainda não está disponível. Use "Falar com o suporte", escolha "Cadastro, login ou senha" e escreva o e-mail da sua conta. Nunca envie sua senha para ninguém, nem para o suporte.':
    'Password recovery in the app itself is not available yet. Use "Contact support", choose "Registration, sign-in or password" and write your account\'s email. Never send your password to anyone, not even to support.',
  'senha esqueci recuperar acesso': 'password forgot recover access',
  'Posso entrar com a digital ou o rosto?': 'Can I sign in with my fingerprint or face?',
  'Sim, no celular. Ative em Configurações > Segurança > "Entrar com biometria". Com ela ligada, ao sair o app só trava a conta; para sair de vez, desligue a biometria antes.':
    'Yes, on your phone. Turn it on in Settings > Security > "Sign in with biometrics". With it on, signing out only locks the account; to sign out completely, turn off biometrics first.',
  'digital face id biometria': 'fingerprint face id biometrics',
  'Como excluo minha conta?': 'How do I delete my account?',
  'Em Configurações > Minha conta, toque em "Excluir minha conta" e confirme. A conta e os dados pessoais são apagados na hora. Cadastros de pessoas desaparecidas que você publicou podem continuar no ar. Sem o app instalado, o pedido também pode ser feito pela página da política de privacidade.':
    'In Settings > My account, tap "Delete my account" and confirm. The account and personal data are deleted right away. Missing-person listings you published may stay up. Without the app installed, you can also ask on the privacy policy page.',
  'excluir apagar conta deletar': 'delete erase remove account',
  'Quando o app usa minha localização?': 'When does the app use my location?',
  'Só enquanto o app está aberto: para mostrar casos perto de você e, quando você pede, para marcar o local de um avistamento ou mandar sua localização a um contato. O Encontra-me não acompanha sua localização em segundo plano.':
    'Only while the app is open: to show cases near you and, when you ask, to mark the place of a sighting or send your location to a contact. Encontra-me does not track your location in the background.',
  'gps localização rastreio segundo plano': 'gps location tracking background',
  'Como mudo as permissões de localização, câmera ou fotos?':
    'How do I change the location, camera or photo permissions?',
  'Em Configurações > Privacidade e localização, toque em "Abrir ajustes do aparelho". Lá você liga ou desliga cada permissão do Encontra-me.':
    'In Settings > Privacy and location, tap "Open device settings". There you turn each Encontra-me permission on or off.',
  'permissão câmera fotos galeria': 'permission camera photos gallery',
  'Como peço acesso ou correção dos meus dados?':
    'How do I request access to or correction of my data?',
  'Use "Falar com o suporte" e escolha "Privacidade e meus dados". Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir acesso, correção e exclusão dos seus dados pessoais.':
    'Use "Contact support" and choose "Privacy and my data". Under Brazil\'s General Data Protection Law (LGPD), you can request access to, correction of and deletion of your personal data.',
  'lgpd dados pessoais acesso correção': 'lgpd personal data access correction privacy',
  'Alguém pediu dinheiro dizendo ter informações. É golpe?':
    'Someone asked for money claiming to have information. Is it a scam?',
  'Desconfie. O Encontra-me nunca pede pagamento para divulgar um caso ou passar informações. Não faça depósitos nem PIX para desconhecidos, não envie códigos recebidos por SMS e procure a polícia. Você também pode nos avisar em "Denunciar conteúdo ou golpe".':
    'Be suspicious. Encontra-me never asks for payment to share a case or pass on information. Do not make deposits or PIX transfers to strangers, do not send codes received by SMS, and go to the police. You can also let us know in "Report content or scam".',
  'golpe pix dinheiro extorsão resgate': 'scam pix money extortion ransom fraud',
  'Como denuncio um cadastro falso ou que coloca alguém em risco?':
    'How do I report a fake registration or one that puts someone at risk?',
  'Abra o caso e, no fim da página, toque em "Denunciar este cadastro". A denúncia fica registrada para a equipe. Dá para bloquear quem publicou, e o conteúdo dessa conta sai da sua lista. No grupo, cada mensagem de outra pessoa tem Denunciar e Bloquear. Em perigo, ligue 190.':
    'Open the case and, at the bottom of the page, tap "Report this registration". The report is recorded for the team. You can block the person who published it, and that account\'s content leaves your list. In the group, each other person\'s message has Report and Block. If you are in danger, call 190.',
  'denúncia denunciar falso remover retirar sou eu perseguição':
    'report fake remove take down it is me stalking',
  'Como me proteger ao divulgar um caso?': 'How do I protect myself when sharing a case?',
  'Evite publicar endereço de casa, rotina da família e documentos. Use um telefone de contato que você possa atender e confirme qualquer informação recebida com a polícia antes de agir.':
    "Avoid publishing your home address, your family's routine and documents. Use a contact phone number you can answer and confirm any information you receive with the police before acting.",
  'segurança exposição endereço': 'safety exposure address',
  'Quem é a Sofia?': 'Who is Sofia?',
  'A Sofia é uma inteligência artificial para conversar e oferecer apoio. Ela não substitui psicólogo, médico ou atendimento de emergência. Em crise, ligue 188 (CVV) ou 192 (SAMU).':
    'Sofia is an artificial intelligence for conversation and support. She does not replace a psychologist, a doctor or emergency services. In a crisis, call 188 (CVV) or 192 (SAMU).',
  'ia inteligência artificial chat apoio': 'ai artificial intelligence chat support',
  'O que é o grupo de apoio?': 'What is the support group?',
  'É uma conversa entre pessoas que usam o app, para troca de apoio. Não compartilhe dados pessoais, endereço ou documentos no grupo.':
    'It is a conversation among people who use the app, to exchange support. Do not share personal data, addresses or documents in the group.',
  'grupo conversa comunidade': 'group conversation community',
  // features/ajuda/sections/ajuda-contact-section.tsx
  'Ainda precisa de ajuda?': 'Still need help?',
  'Relatar um problema': 'Report a problem',
  'Falar com o suporte': 'Contact support',
  'Denunciar conteúdo ou golpe': 'Report content or scam',
  'Mensagem pronta no seu e-mail': 'Message ready in your email',
  'Abrimos seu app de e-mail com a mensagem preenchida. Ela só chega até nós quando você tocar em enviar. Você recebe a resposta no seu e-mail.':
    'We opened your email app with the message filled in. It only reaches us when you tap send. You will receive the reply by email.',
  'Ainda não geramos número de protocolo pelo app. Guarde o e-mail enviado como comprovante.':
    'The app does not generate a ticket number yet. Keep the email you sent as proof.',
  'Fechar formulário': 'Close form',
  'Assunto': 'Subject',
  'Mensagem': 'Message',
  'Conte o que aconteceu. Não escreva sua senha.':
    'Tell us what happened. Do not write your password.',
  'Mensagem para o suporte': 'Message to support',
  'Não encontramos um app de e-mail neste aparelho. Escreva para {supportEmail} a partir de qualquer e-mail.':
    'We could not find an email app on this device. Write to {supportEmail} from any email account.',
  'Ao continuar, seu app de e-mail abre com a mensagem para {supportEmail}. A mensagem só é enviada quando você confirmar no e-mail.':
    'When you continue, your email app opens with the message to {supportEmail}. The message is only sent when you confirm it in your email.',
  'Continuar no e-mail': 'Continue in email',
  // features/ajuda/sections/ajuda-faq-section.tsx
  'Pesquisar na ajuda (ex.: senha, avistamento)': 'Search help (e.g., password, sighting)',
  'Pesquisar na ajuda': 'Search help',
  'Limpar pesquisa': 'Clear search',
  'Voltar para as categorias': 'Back to categories',
  'Todas as categorias': 'All categories',
  '1 resultado': '1 result',
  '{count} resultados': '{count} results',
  'Não encontramos nada com essas palavras. Tente outro termo ou fale com o suporte.':
    'We found nothing with those words. Try another term or contact support.',
  // features/alerta-emergencia/alerta-emergencia.controller.ts
  'Alerta recebido pelo servidor do Encontra-me.': 'Alert received by the Encontra-me server.',
  'Alerta de emergência em {ALERT_COUNTDOWN_SECONDS} segundos. Toque em cancelar para parar.':
    'Emergency alert in {ALERT_COUNTDOWN_SECONDS} seconds. Tap cancel to stop.',
  'Alerta cancelado. Nada foi enviado.': 'Alert cancelled. Nothing was sent.',
  // features/alerta-emergencia/sections/alerta-countdown-section.tsx
  'Contagem pausada: responda sobre a localização':
    'Countdown paused: answer the location question',
  'O alerta começa em': 'The alert starts in',
  '1 segundo': '1 second',
  '{count} segundos': '{count} seconds',
  'segundo': 'second',
  'segundos': 'seconds',
  'Cancelar alerta': 'Cancel alert',
  'Quando a contagem terminar:': 'When the countdown ends:',
  'O telefone abre com o {callNumber}. Você toca em ligar.':
    'The phone opens with {callNumber}. You tap call.',
  'Um alerta com sua localização vai para o Encontra-me. Esta tela mostra quando ele for recebido.':
    'An alert with your location goes to Encontra-me. This screen shows when it is received.',
  'Sua localização fica pronta para você mandar a seus contatos de confiança.':
    'Your location is ready for you to send to your trusted contacts.',
  'Não esperar: abrir o telefone com o {callNumber} agora':
    'Do not wait: open the phone with {callNumber} now',
  'Não esperar — ligar {callNumber} agora': 'Do not wait — call {callNumber} now',
  // features/alerta-emergencia/sections/alerta-result-section.tsx
  'Telefone aberto com o {callNumber}': 'Phone opened with {callNumber}',
  'Toque em ligar para falar com a Polícia Militar. Se o telefone não abriu, disque {callNumber}.':
    'Tap call to speak with the Military Police. If the phone did not open, dial {callNumber}.',
  'Não foi possível abrir o telefone': 'Could not open the phone',
  'Disque {callNumber} manualmente.': 'Dial {callNumber} manually.',
  'Ligue para o {callNumber}': 'Call {callNumber}',
  'Toque no botão abaixo para abrir o telefone.': 'Tap the button below to open the phone.',
  'Ligar {callNumber}': 'Call {callNumber}',
  'Alerta automático ainda não disponível': 'Automatic alert not available yet',
  'Por enquanto o Encontra-me não envia o alerta sozinho para ninguém. Avise seus contatos abaixo.':
    'For now, Encontra-me does not send the alert to anyone by itself. Notify your contacts below.',
  'Alerta não enviado: entre na sua conta': 'Alert not sent: sign in to your account',
  'Com a conta conectada, o alerta vai para o Encontra-me. Ligar e mandar a localização funcionam sem conta.':
    'With your account connected, the alert goes to Encontra-me. Calling and sending your location work without an account.',
  'Entrar na conta': 'Sign in',
  'Enviando o alerta… aguarde a confirmação do servidor.':
    "Sending the alert… wait for the server's confirmation.",
  'Alerta recebido pelo Encontra-me': 'Alert received by Encontra-me',
  'Recebido às {time} · protocolo {alertId}.': 'Received at {time} · reference {alertId}.',
  'O servidor avisou 1 contato.': 'The server notified 1 contact.',
  'O servidor avisou {count} contatos.': 'The server notified {count} contacts.',
  'Teste do modo de desenvolvimento: nenhum alerta real foi enviado.':
    'Development mode test: no real alert was sent.',
  'Envio do alerta não confirmado': 'Alert delivery not confirmed',
  'O alerta pode não ter chegado. Ligue {callNumber} e avise seus contatos.':
    'The alert may not have arrived. Call {callNumber} and notify your contacts.',
  'Tentar enviar de novo': 'Try sending again',
  'Avise seus contatos': 'Notify your contacts',
  'Outros números': 'Other numbers',
  'Voltar ao início': 'Back to home',
  // features/biometric/sections/biometric-enroll-section.tsx
  'Agora não': 'Not now',
  // features/cadastrar-pessoa/cadastrar-pessoa.controller.ts
  'Branca': 'White',
  'Preta': 'Black',
  'Parda': 'Mixed race (parda)',
  'Amarela': 'Asian descent (amarela)',
  'Indígena': 'Indigenous',
  'Magro': 'Slim',
  'Médio': 'Medium',
  'Atlético': 'Athletic',
  'Forte': 'Heavy-set',
  'Entre na sua conta': 'Sign in to your account',
  'Para revisar e enviar um cadastro feito neste aparelho, entre na sua conta.':
    'To review and send a registration made on this device, sign in to your account.',
  'Cadastro não encontrado': 'Registration not found',
  'Ele pode já ter sido enviado ou apagado deste aparelho.':
    'It may have already been sent or deleted from this device.',
  'Não foi possível abrir o cadastro': 'Could not open the registration',
  'Tente novamente em instantes.': 'Try again in a moment.',
  'Foto muito grande': 'Photo too large',
  'A foto deve ter no máximo 2 MB.': 'The photo must be at most 2 MB.',
  'Foto inválida': 'Invalid photo',
  'Não foi possível ler a imagem selecionada.': 'Could not read the selected image.',
  'Permissão necessária': 'Permission required',
  'Autorize o acesso à galeria para escolher uma foto.':
    'Allow access to the gallery to choose a photo.',
  'Autorize o acesso à câmera para tirar uma foto.': 'Allow access to the camera to take a photo.',
  'Não foi possível ler a imagem capturada.': 'Could not read the captured image.',
  'Formato inválido': 'Invalid format',
  'Envie apenas fotos PNG ou JPG.': 'Only PNG or JPG photos are accepted.',
  'Não foi possível ler o arquivo selecionado.': 'Could not read the selected file.',
  'Adicionar foto': 'Add photo',
  'Escolha a origem da imagem': 'Choose the image source',
  'Câmera': 'Camera',
  'Galeria': 'Gallery',
  'Cancelar': 'Cancel',
  'Falta pouco': 'Almost there',
  'No fim do formulário, informe seu vínculo com a pessoa, o boletim de ocorrência (obrigatório para crianças e adolescentes) e confirme a declaração.':
    'At the end of the form, state your relationship to the person, the police report number (required for children and teenagers) and confirm the statement.',
  'Sua sessão terminou. Entre de novo para enviar este cadastro.':
    'Your session has ended. Sign in again to send this registration.',
  'Cadastro enviado': 'Registration sent',
  'O caso foi enviado pela sua conta e saiu da lista de cadastros deste aparelho.':
    'The case was sent from your account and left the list of registrations on this device.',
  'Cadastro concluído': 'Registration complete',
  'A pessoa foi cadastrada com sucesso.': 'The person was registered successfully.',
  'Cadastro salvo só neste aparelho. Para enviá-lo, entre na sua conta e toque em "Revisar e enviar" no próprio cadastro ou em Meu perfil.':
    'Registration saved only on this device. To send it, sign in to your account and tap "Review and send" on the registration itself or in My profile.',
  // features/cadastrar-pessoa/legitimacy.ts
  'Mãe ou pai': 'Mother or father',
  'Responsável legal': 'Legal guardian',
  'Outro familiar': 'Other relative',
  'Cônjuge ou companheiro(a)': 'Spouse or partner',
  'Amigo(a)': 'Friend',
  'Outro': 'Other',
  // features/cadastrar-pessoa/sections/cadastrar-pessoa-basic-section.tsx
  'Cadastro feito neste aparelho': 'Registration made on this device',
  'Carregando o cadastro…': 'Loading the registration…',
  'Confira os dados, complete o que faltar e confirme a declaração no fim. Ao enviar, o caso fica ligado à sua conta.':
    'Check the data, fill in what is missing and confirm the statement at the end. When you send it, the case is linked to your account.',
  'Proteja quem você procura': 'Protect the person you are looking for',
  'Não informe endereço de casa, escola, rotina nem documentos — principalmente de crianças e de mulheres em situação de risco. Faça também o boletim de ocorrência: não é preciso esperar 24 horas.':
    'Do not give a home address, school, routine or documents — especially for children and for women at risk. Also file a police report: there is no need to wait 24 hours.',
  'Nome completo': 'Full name',
  'Fulano Beltrano da Silva': 'John Doe',
  'Localidade': 'Location',
  'Ex.: Savassi, Belo Horizonte - MG': 'E.g., Savassi, Belo Horizonte - MG',
  'Onde a pessoa foi vista pela última vez: bairro ou ponto de referência e cidade.':
    'Where the person was last seen: neighborhood or landmark, and city.',
  'De onde a pessoa é (opcional)': 'Where the person is from (optional)',
  'Cidade': 'City',
  'Ex.: Belo Horizonte': 'E.g., Belo Horizonte',
  'Estado': 'State',
  'Ex.: MG': 'E.g., MG',
  'País': 'Country',
  'Ex.: Brasil': 'E.g., Brazil',
  'Bairro': 'Neighborhood',
  'Ex.: Savassi': 'E.g., Savassi',
  'Telefone': 'Phone',
  'Da família ou de quem cadastra, para receber informações sobre a pessoa.':
    "The family's or the registrant's, to receive information about the person.",
  'Foto': 'Photo',
  'Foto escolhida': 'Selected photo',
  'Remover foto': 'Remove photo',
  'Recente e nítida, de preferência só do rosto. PNG ou JPG, até 2 MB.':
    'Recent and sharp, preferably of the face only. PNG or JPG, up to 2 MB.',
  'Apelido': 'Nickname',
  'Fulano': 'Johnny',
  'Idade': 'Age',
  'Porte físico': 'Build',
  'Altura': 'Height',
  '180 cm': '180 cm',
  'Cor/Etnia': 'Skin color/Ethnicity',
  'Roupas': 'Clothes',
  'Camisa branca, calça jeans etc.': 'White shirt, jeans, etc.',
  // features/cadastrar-pessoa/sections/cadastrar-pessoa-details-section.tsx
  'Cabelo': 'Hair',
  'Cabelo preto cacheado': 'Curly black hair',
  'Olhos': 'Eyes',
  'Olhos castanhos': 'Brown eyes',
  'Tatuagem': 'Tattoo',
  'Tatuagem de leão no braço esquerdo': 'Lion tattoo on the left arm',
  'Acessórios': 'Accessories',
  'Brincos, colar, pulseiras etc.': 'Earrings, necklace, bracelets, etc.',
  'Data em que foi vista pela última vez': 'Date last seen',
  'dd/mm/aaaa': 'dd/mm/yyyy',
  'Enviar cadastro': 'Send registration',
  // features/cadastrar-pessoa/sections/cadastrar-pessoa-responsibility-section.tsx
  'Sobre quem está cadastrando': 'About the person registering',
  'Seu vínculo com a pessoa *': 'Your relationship to the person *',
  'Escolha': 'Choose',
  'Número do boletim de ocorrência': 'Police report number',
  'Ex.: 2026-123456': 'E.g., 2026-123456',
  'Para crianças e adolescentes, o número do boletim de ocorrência é obrigatório. Registre na delegacia mais próxima ou, se o seu estado permitir, na delegacia on-line — não é preciso esperar 24 horas.':
    'For children and teenagers, the police report number (boletim de ocorrência) is required. File it at the nearest police station or, if your state allows it, at the online police station — there is no need to wait 24 hours.',
  'Recomendado. Com o boletim de ocorrência, o caso fica mais confiável para a comunidade.':
    'Recommended. With the police report, the case is more trustworthy for the community.',
  'Declaro que as informações são verdadeiras, que tenho vínculo com a pessoa ou autorização da família e que o cadastro não tem como objetivo perseguir ou expor ninguém':
    "I declare that the information is true, that I have a relationship with the person or the family's authorization, and that this registration is not meant to stalk or expose anyone",
  'Declaro que as informações são verdadeiras, que tenho vínculo com a pessoa ou autorização da família e que o cadastro não tem como objetivo perseguir ou expor ninguém. Sei que informações falsas podem levar ao bloqueio da conta e à responsabilização civil e criminal.':
    "I declare that the information is true, that I have a relationship with the person or the family's authorization, and that this registration is not meant to stalk or expose anyone. I know that false information can lead to the account being blocked and to civil and criminal liability.",
  'Ver regras de uso': 'See the terms of use',
  // features/chat/sections/chat-disclaimer-section.tsx
  'Antes de conversar com a Sofia': 'Before talking to Sofia',
  'Sofia é uma inteligência artificial criada para conversar e oferecer apoio e informações. Ela não substitui um terapeuta, psicólogo, psiquiatra, médico ou outro profissional de saúde qualificado.\n\nSofia não realiza diagnósticos, tratamentos ou atendimento de emergência.\n\nSe você estiver em perigo ou passando por uma situação de emergência, procure ajuda profissional ou um serviço de emergência da sua região.':
    'Sofia is an artificial intelligence created to talk and offer support and information. She does not replace a therapist, psychologist, psychiatrist, doctor or other qualified health professional.\n\nSofia does not provide diagnoses, treatment or emergency care.\n\nIf you are in danger or going through an emergency, seek professional help or an emergency service in your area.',
  'Em emergência no Brasil, ligue:': 'In an emergency in Brazil, call:',
  '188 · CVV (apoio emocional)\n192 · SAMU\n193 · Bombeiros\n190 · Polícia Militar':
    '188 · CVV (emotional support)\n192 · SAMU (ambulance)\n193 · Fire Department\n190 · Military Police',
  'Entendi, continuar': 'Got it, continue',
  // features/chat/sections/chat-header-section.tsx
  'Sobre a Sofia': 'About Sofia',
  'Sofia': 'Sofia',
  'aqui com você': 'here with you',
  'Exercícios rápidos': 'Quick exercises',
  'Apagar conversa': 'Delete conversation',
  // features/chat/sections/chat-input-section.tsx
  'Escreva o que está sentindo…': 'Write what you are feeling…',
  'Enviar': 'Send',
  // features/chat/sections/chat-messages-section.tsx
  'Um momento…': 'One moment…',
  // features/compartilhar-localizacao/sections/location-share-section.tsx
  'Enviar minha localização': 'Send my location',
  'Localização obtida às {value}': 'Location obtained at {value}',
  'Buscando sua localização…': 'Getting your location…',
  'Sem permissão de localização': 'No location permission',
  'Não foi possível obter a localização': 'Could not get your location',
  'Precisão não informada pelo GPS.': 'Accuracy not reported by the GPS.',
  'Isso leva alguns segundos.': 'This takes a few seconds.',
  'Você ainda pode avisar seus contatos: a mensagem vai sem o link do mapa.':
    'You can still notify your contacts: the message goes without the map link.',
  'Verifique se o GPS está ligado. A mensagem vai sem o link do mapa.':
    'Check that the GPS is on. The message goes without the map link.',
  'Permitir nos ajustes': 'Allow in settings',
  'Atualizar localização': 'Update location',
  'Enviar por WhatsApp para {name}': 'Send by WhatsApp to {name}',
  'WhatsApp': 'WhatsApp',
  'Enviar SMS para {name}': 'Send SMS to {name}',
  'SMS': 'SMS',
  'Você ainda não tem contatos de confiança. Cadastre até 5 pessoas para avisar com um toque.':
    'You do not have trusted contacts yet. Add up to 5 people to notify with one tap.',
  'Escolher no celular': 'Choose on the phone',
  'Gerenciar contatos de confiança': 'Manage trusted contacts',
  'Cadastrar contatos de confiança': 'Add trusted contacts',
  'Abrimos {opened}. A mensagem só chega quando você tocar em enviar.':
    'We opened {opened}. The message only arrives when you tap send.',
  'O app não envia nada sozinho: ele abre o WhatsApp, o SMS ou o compartilhamento com a mensagem pronta e você confirma o envio.':
    'The app does not send anything by itself: it opens WhatsApp, SMS or the share menu with the message ready, and you confirm sending it.',
  // features/compartilhar-localizacao/use-location-share.ts
  'Não foi possível abrir': 'Could not open',
  'Tente outra opção ou toque em "Escolher no celular".':
    'Try another option or tap "Choose on the phone".',
  'Número inválido': 'Invalid number',
  'Confira o celular de {name} em Contatos de confiança.':
    "Check {name}'s mobile number in Trusted contacts.",
  'Abra os ajustes do celular e permita a localização.':
    "Open your phone's settings and allow location.",
  'o WhatsApp com a mensagem para {name}': 'WhatsApp with the message for {name}',
  'o SMS com a mensagem para {name}': 'SMS with the message for {name}',
  'Minha localização': 'My location',
  'o compartilhamento do celular': "the phone's share menu",
  // features/configuracoes/configuracoes.controller.ts
  'Permitida': 'Allowed',
  'Negada': 'Denied',
  'Não definida': 'Not set',
  'Entrar com biometria': 'Sign in with biometrics',
  'Confirme para ativar o login com biometria.': 'Confirm to turn on biometric sign-in.',
  'Abra os ajustes do celular e procure por Encontra-me.':
    "Open your phone's settings and look for Encontra-me.",
  'Apagar cadastros deste aparelho?': 'Delete registrations on this device?',
  'Os cadastros que ainda não foram enviados serão apagados e não poderão ser recuperados.':
    'Registrations that have not been sent yet will be deleted and cannot be recovered.',
  'Apagar': 'Delete',
  'Pronto': 'Done',
  'Os cadastros salvos neste aparelho foram apagados.':
    'The registrations saved on this device were deleted.',
  'Não foi possível apagar': 'Could not delete',
  'Sair da conta?': 'Sign out?',
  'Com a biometria ligada, sua conta fica travada neste aparelho até você entrar de novo.':
    'With biometrics on, your account stays locked on this device until you sign in again.',
  'Você precisará entrar de novo para enviar cadastros e avistamentos.':
    'You will need to sign in again to send registrations and sightings.',
  'Sair': 'Sign out',
  'Excluir a conta?': 'Delete the account?',
  'A conta e os dados pessoais são apagados agora. Cadastros de pessoas desaparecidas que você publicou podem continuar no ar.':
    'The account and personal data are deleted now. Missing-person listings you published may stay up.',
  'Excluir conta': 'Delete account',
  'Não foi possível excluir a conta': 'Could not delete the account',
  'Tente de novo. Se o app não abrir, escreva para {supportEmail}.':
    'Try again. If the app will not open, write to {supportEmail}.',
  'Conta excluída': 'Account deleted',
  'Seus dados pessoais foram apagados.': 'Your personal data has been deleted.',
  'Apaga a conta e os dados pessoais ligados a ela.': 'Deletes the account and the personal data tied to it.',
  'Para denunciar ou bloquear, entre na sua conta.': 'To report or block, sign in to your account.',
  'Denunciar esta mensagem?': 'Report this message?',
  'A denúncia fica registrada para a equipe analisar.': 'The report is recorded for the team to review.',
  'Denúncia registrada': 'Report recorded',
  'A equipe pode analisar esta denúncia.': 'The team can review this report.',
  'Não foi possível registrar': 'Could not record it',
  'Tente de novo em alguns instantes.': 'Try again in a few moments.',
  'Bloquear esta pessoa?': 'Block this person?',
  'Você deixa de ver as mensagens e os cadastros publicados por esta conta.':
    'You will no longer see messages and listings published by this account.',
  'Bloquear': 'Block',
  'Pessoa bloqueada': 'Person blocked',
  'O conteúdo desta conta saiu da sua lista.': 'This account\'s content left your list.',
  'Não foi possível bloquear': 'Could not block',
  'Denunciar esta mensagem': 'Report this message',
  'Bloquear esta pessoa': 'Block this person',
  'Para denunciar um aviso, entre na sua conta.': 'To report a notice, sign in to your account.',
  'Para denunciar um cadastro, entre na sua conta.': 'To report a listing, sign in to your account.',
  'Para bloquear quem publicou, entre na sua conta.': 'To block the person who published it, sign in to your account.',
  'Bloquear quem publicou?': 'Block the person who published it?',
  'Você deixa de ver os cadastros e as mensagens desta conta.':
    'You will no longer see listings and messages from this account.',
  'Bloquear quem publicou': 'Block the person who published it',
  'A correção abre o seu app de e-mail. A denúncia fica registrada no app para a equipe analisar.':
    'A correction opens your email app. The report is recorded in the app for the team to review.',
  'Continuar': 'Continue',
  'Usa o idioma do navegador. Agora: {language}.': "Uses the browser's language. Now: {language}.",
  'Usa o idioma do celular. Agora: {language}.': "Uses the phone's language. Now: {language}.",
  // features/configuracoes/sections/configuracoes-groups-section.tsx
  'Disponível no aplicativo Android.': 'Available in the Android app.',
  'Atualize o Encontra-me para usar este recurso.': 'Update Encontra-me to use this feature.',
  'Requer Android 7.1 ou mais recente.': 'Requires Android 7.1 or later.',
  'Minha conta': 'My account',
  'Editar perfil e foto': 'Edit profile and photo',
  'Depende de atualização da API.': 'Depends on an API update.',
  'Alterar ou recuperar senha': 'Change or recover password',
  'Enquanto não está no app, peça pela Central de Ajuda.':
    'Until it is in the app, ask through the Help Center.',
  'Saindo…': 'Signing out…',
  'Sair da conta': 'Sign out',
  'Entrar ou criar conta': 'Sign in or create an account',
  'Necessário para enviar cadastros e avistamentos.':
    'Required to send registrations and sightings.',
  'O atalho abre direto a tela "Pedir ajuda". Nada liga ou é enviado sozinho: você toca no número ou confirma o envio da mensagem. Ligar para 190, 180 ou 100 e mandar sua localização nunca exigem login.':
    'The shortcut opens the "Get help" screen directly. Nothing is called or sent by itself: you tap the number or confirm sending the message. Calling 190, 180 or 100 and sending your location never require signing in.',
  'Alerta de emergência': 'Emergency alert',
  'Contagem de 10 segundos para cancelar; depois abre o 190.':
    '10-second countdown to cancel; then it opens 190.',
  'Contatos de confiança': 'Trusted contacts',
  'Para quem mandar sua localização com um toque.': 'Who to send your location to with one tap.',
  'Nenhum contato ainda. Cadastre até 5.': 'No contacts yet. Add up to 5.',
  '1 contato salvo neste aparelho.': '1 contact saved on this device.',
  '{count} contatos salvos neste aparelho.': '{count} contacts saved on this device.',
  'Por WhatsApp, SMS ou outro aplicativo.': 'By WhatsApp, SMS or another app.',
  'Atalho na tela inicial': 'Home screen shortcut',
  'Ativado neste celular.': 'Turned on on this phone.',
  'Peça ajuda sem precisar abrir o app.': 'Ask for help without opening the app.',
  'Entre na sua conta para ativar.': 'Sign in to your account to turn it on.',
  'Adicionar à tela inicial': 'Add to home screen',
  'Coloca o ícone vermelho "Pedir ajuda" ao lado dos seus apps.':
    'Puts the red "Get help" icon next to your apps.',
  'Como funciona': 'How it works',
  'Notificações': 'Notifications',
  'Os avisos são um apoio e podem atrasar ou não chegar. O Encontra-me não avisa a polícia: em emergência, ligue 190. Na tela bloqueada, a notificação não mostra nome nem foto.':
    'Alerts are a support tool and may be delayed or not arrive. Encontra-me does not notify the police: in an emergency, call 190. On the lock screen, the notification shows no name or photo.',
  'Por enquanto, o Encontra-me só envia o lembrete de cadastros salvos neste aparelho. Os avisos de casos ainda não foram lançados.':
    'For now, Encontra-me only sends the reminder about reports saved on this device. Case alerts have not been launched yet.',
  'Notificações bloqueadas no celular': 'Notifications blocked on this phone',
  'Toque para abrir os ajustes e permitir.': 'Tap to open settings and allow them.',
  'Lembrete de cadastros salvos': 'Saved reports reminder',
  'Uma vez por dia, às 19h, enquanto houver cadastro feito neste aparelho aguardando envio.':
    'Once a day, at 7 p.m., while a report made on this device is waiting to be sent.',
  'Casos perto de mim': 'Cases near me',
  'Novos casos perto da sua região aproximada. Usa a localização só se você já permitiu.':
    'New cases near your approximate area. Uses your location only if you have already allowed it.',
  'Novos cadastros da minha região': 'New reports in my region',
  'Pessoas desaparecidas recém-cadastradas na sua cidade e estado.':
    'Missing people recently reported in your city and state.',
  'Atualizações dos casos que acompanho': 'Updates on cases I follow',
  'Quando um caso que você acompanha muda de situação ou recebe avistamento.':
    'When a case you follow changes status or gets a sighting.',
  'Notificações desligadas': 'Notifications turned off',
  'Permita as notificações do Encontra-me nos ajustes do celular para receber avisos.':
    "Allow Encontra-me notifications in your phone's settings to receive alerts.",
  'Abrir ajustes': 'Open settings',
  'Não disponível neste aparelho': 'Not available on this device',
  'Atualize o Encontra-me para receber notificações.': 'Update Encontra-me to receive notifications.',
  'Confira sua conexão e tente de novo.': 'Check your connection and try again.',
  'Avisos indisponíveis neste aparelho': 'Alerts unavailable on this device',
  'Este aparelho não recebe avisos do servidor. Instale o Encontra-me pela loja de aplicativos em um celular.':
    'This device does not receive alerts from the server. Install Encontra-me from the app store on a phone.',
  'Para acompanhar um caso, entre na sua conta.': 'To follow a case, sign in to your account.',
  'Não foi possível parar de acompanhar': 'Could not stop following',
  'Para receber as novidades deste caso, permita as notificações do Encontra-me nos ajustes do celular.':
    "To get updates on this case, allow Encontra-me notifications in your phone's settings.",
  'Você está acompanhando este caso': 'You are following this case',
  'Avisamos quando ele mudar de situação ou receber um novo avistamento. A notificação pode atrasar.':
    'We will let you know when it changes status or gets a new sighting. The notification may be delayed.',
  'Não foi possível acompanhar': 'Could not follow',
  'Acompanhando este caso': 'Following this case',
  'Acompanhar este caso': 'Follow this case',
  'Casos e lembretes': 'Cases and reminders',
  'O app envia notificações?': 'Does the app send notifications?',
  'Só se você ligar, em Configurações › Notificações, no aplicativo de celular. O "Lembrete de cadastros salvos" avisa uma vez por dia, às 19h, enquanto houver cadastro feito neste aparelho aguardando envio; ele só é enviado quando você revisa e confirma. Os avisos de casos perto de você, de novos cadastros da sua região e dos casos que você acompanha aparecem como "Em breve" enquanto não forem lançados. Quando estiverem disponíveis, você precisa estar com a conta conectada. Na tela bloqueada, a notificação não mostra nome nem foto. Os avisos podem atrasar e o app não avisa a polícia: em emergência, ligue 190.':
    'Only if you turn them on, in Settings › Notifications, in the phone app. The "Saved reports reminder" alerts you once a day, at 7 p.m., while a report made on this device is waiting to be sent; it is only sent when you review and confirm it. Alerts about cases near you, new reports in your region and cases you follow show as "Coming soon" until they are launched. When they are available, you need to be signed in. On the lock screen, the notification shows no name or photo. Alerts may be delayed and the app does not notify the police: in an emergency, call 190.',
  'notificação aviso lembrete alerta push acompanhar seguir': 'notification alert reminder push follow',
  'Como acompanho um caso?': 'How do I follow a case?',
  'Quando o recurso estiver disponível no seu aplicativo, a página da pessoa mostra o botão "Acompanhar este caso". Com a conta conectada, toque nele e permita as notificações: você recebe um aviso quando o caso mudar de situação ou receber um novo avistamento. Toque de novo para parar. Para desligar todos esses avisos, use Configurações › Notificações.':
    'When the feature is available in your app, the person\'s page shows the "Follow this case" button. Signed in, tap it and allow notifications: you get an alert when the case changes status or gets a new sighting. Tap again to stop. To turn off all these alerts, use Settings › Notifications.',
  'acompanhar seguir caso atualização notificação': 'follow case update notification',
  'Cadastro aguardando envio': 'Report waiting to be sent',
  'Você tem 1 cadastro salvo neste aparelho. Ele só é enviado quando você revisa e confirma.':
    'You have 1 report saved on this device. It is only sent when you review and confirm it.',
  'Você tem {count} cadastros salvos neste aparelho. Eles só são enviados quando você revisa e confirma.':
    'You have {count} reports saved on this device. They are only sent when you review and confirm them.',
  'O app usa sua localização só enquanto está aberto, para mostrar casos próximos, marcar avistamentos e, quando você pede, mandar sua localização a um contato.':
    'The app uses your location only while it is open, to show nearby cases, mark sightings and, when you ask, send your location to a contact.',
  'Permissão de localização': 'Location permission',
  'No navegador': 'In the browser',
  'No navegador, a permissão é controlada nas configurações do site.':
    'In the browser, the permission is controlled in the site settings.',
  'Abrir ajustes do aparelho': 'Open device settings',
  'Ligue ou desligue localização, câmera e fotos.': 'Turn location, camera and photos on or off.',
  'Cadastros salvos neste aparelho': 'Registrations saved on this device',
  'Não foi possível verificar.': 'Could not check.',
  'Nenhum cadastro aguardando envio.': 'No registrations waiting to be sent.',
  '{localPendingCount} aguardando envio. Toque para apagar.':
    '{localPendingCount} waiting to be sent. Tap to delete.',
  'Como usamos seus dados': 'How we use your data',
  'Resumo no app. A política completa está no site.':
    'Summary in the app. The full policy is on the website.',
  'Segurança': 'Security',
  'Pede sua digital ou rosto para abrir a conta neste celular.':
    'Asks for your fingerprint or face to open the account on this phone.',
  'Disponível só no aplicativo de celular.': 'Available only in the mobile app.',
  'Este aparelho não tem biometria cadastrada.': 'This device has no biometrics set up.',
  'Dicas contra golpes': 'Tips against scams',
  'Sessões ativas': 'Active sessions',
  'Idioma': 'Language',
  'Não são traduzidos: o que as pessoas escrevem nos casos e nas conversas e as respostas da Sofia. Os números de emergência continuam os do Brasil.':
    "Not translated: what people write in cases and conversations, and Sofia's replies. The emergency numbers are still the Brazilian ones.",
  'Idioma do app': 'App language',
  'Aparência e acessibilidade': 'Appearance and accessibility',
  'Tema: Automático segue o modo claro ou escuro do celular. O tamanho do texto acompanha a configuração de fonte do aparelho.':
    "Theme: Automatic follows your phone's light or dark mode. The text size follows the device's font setting.",
  'Tema': 'Theme',
  'Cores do chat da Sofia': 'Sofia chat colors',
  'Ajuda e informações': 'Help and information',
  'Ajuda e suporte': 'Help and support',
  'Sobre o Encontra-me': 'About Encontra-me',
  'Regras de uso e privacidade': 'Terms of use and privacy',
  // features/configuracoes/use-emergency-shortcut-settings.ts
  'Confirme no Android': 'Confirm on Android',
  'Na janela do Android, toque em "Adicionar" para colocar o ícone "Pedir ajuda" na tela inicial.':
    'In the Android window, tap "Add" to put the "Get help" icon on the home screen.',
  'Adicione manualmente': 'Add it manually',
  'Toque e segure o ícone do Encontra-me na tela inicial e arraste "Pedir ajuda" para onde quiser.':
    'Touch and hold the Encontra-me icon on the home screen and drag "Get help" wherever you want.',
  'Desativar o atalho de emergência?': 'Turn off the emergency shortcut?',
  'O ícone "Pedir ajuda" da tela inicial vai parar de funcionar neste celular.':
    'The "Get help" icon on the home screen will stop working on this phone.',
  'Desativar': 'Turn off',
  'Confirme para ativar o atalho de emergência.': 'Confirm to turn on the emergency shortcut.',
  'Não foi possível ativar': 'Could not turn it on',
  'Tente de novo. Se continuar, atualize o Encontra-me pela loja de aplicativos.':
    'Try again. If it keeps happening, update Encontra-me from the app store.',
  'Atalho ativado': 'Shortcut turned on',
  'Quer colocar o ícone "Pedir ajuda" na tela inicial agora?':
    'Do you want to put the "Get help" icon on the home screen now?',
  'Adicionar': 'Add',
  'Depois': 'Later',
  'Toque e segure o ícone do Encontra-me para ver "Pedir ajuda". Você pode arrastá-lo para a tela inicial.':
    'Touch and hold the Encontra-me icon to see "Get help". You can drag it to the home screen.',
  // features/contatos-confianca/contatos-confianca.controller.ts
  'Não foi possível salvar': 'Could not save',
  '{name} foi adicionado(a) aos seus contatos de confiança.':
    '{name} was added to your trusted contacts.',
  'Remover {name}?': 'Remove {name}?',
  'O contato sai só desta lista. Nada é avisado a ele.':
    'The contact is removed only from this list. They are not notified.',
  'Remover': 'Remove',
  '{name} saiu da lista.': '{name} was removed from the list.',
  // features/contatos-confianca/sections/contatos-confianca-section.tsx
  'Pessoas para quem você manda sua localização com um toque, por WhatsApp ou SMS — no alerta de emergência ou em "Compartilhar localização". A lista fica salva só neste aparelho e o app não envia nada sozinho.':
    'People to whom you send your location with one tap, by WhatsApp or SMS — in the emergency alert or in "Share location". The list is saved only on this device and the app does not send anything by itself.',
  'Nenhum contato ainda. Adicione até {max} pessoas.': 'No contacts yet. Add up to {max} people.',
  'Remover {name}': 'Remove {name}',
  'Você chegou ao limite de {max} contatos. Remova um para adicionar outro.':
    'You have reached the limit of {max} contacts. Remove one to add another.',
  'Adicionar contato': 'Add contact',
  'Nome': 'Name',
  'Ex.: Mãe': 'E.g., Mom',
  'Celular com DDD': 'Mobile number with area code',
  'Combine antes com essas pessoas o que fazer ao receber um pedido de ajuda — por exemplo, ligar para você e, se não atender, ligar para o 190.':
    'Agree beforehand with these people on what to do when they receive a request for help — for example, call you and, if you do not answer, call 190.',
  // features/exercises/exercises.controller.ts
  'Inspire': 'Breathe in',
  'Segure': 'Hold',
  'Expire': 'Breathe out',
  // features/exercises/sections/exercise-gratitude-section.tsx
  'Pelo que você é grata(o) agora?': 'What are you grateful for right now?',
  'Escreva algo aqui…': 'Write something here…',
  'Guardado com carinho': 'Saved with care',
  'Guardar': 'Save',
  // features/exercises/sections/exercise-grounding-section.tsx
  'Encontre com calma:\n5 coisas que você vê\n4 que pode tocar\n3 que ouve\n2 que sente cheiro\n1 que pode saborear':
    'Calmly find:\n5 things you can see\n4 you can touch\n3 you can hear\n2 you can smell\n1 you can taste',
  // features/exercises/sections/exercises-list-section.tsx
  'Pequenos gestos que fazem muita diferença': 'Small gestures that make a big difference',
  // features/google-auth/use-google-auth.ts
  'Não foi possível entrar com o Google.': 'Could not sign in with Google.',
  // features/grupo-chat/sections/grupo-chat-input-section.tsx
  'Digite sua mensagem aqui...': 'Type your message here...',
  // features/grupo-chat/sections/grupo-chat-messages-section.tsx
  'Usuário': 'User',
  'Criar uma conta': 'Create an account',
  // features/inicio/sections/inicio-onboarding-section.tsx
  'Passo {value} de {count}': 'Step {value} of {count}',
  'Avistei uma pessoa — quero reportar': 'I spotted a person — I want to report it',
  'Quero cadastrar uma pessoa desaparecida': 'I want to register a missing person',
  // features/inicio/sections/inicio-alerts-section.tsx
  'Nenhuma pessoa próxima.': 'No people nearby.',
  'Pessoas desaparecidas. Deslize para o lado para ver mais.':
    'Missing people. Swipe sideways to see more.',
  'Ver todas': 'See all',
  'Ver detalhes de {fullName}': 'See details for {fullName}',
  // features/inicio/sections/inicio-people-sidebar-section.tsx
  'Pessoas próximas': 'People nearby',
  'Idade: {age}': 'Age: {age}',
  // features/inicio/sections/inicio-top-bar-section.tsx
  'Chat com a Sofia (IA)': 'Chat with Sofia (AI)',
  'Grupo de apoio': 'Support group',
  'Meu perfil': 'My profile',
  'Configurações': 'Settings',
  'Entrar': 'Sign in',
  'Nome, bairro ou cidade': 'Name, neighborhood or city',
  'Buscar pessoas': 'Search people',
  'Limpar busca': 'Clear search',
  'Buscar': 'Search',
  'Ative a localização para ver pessoas próximas.': 'Turn on location to see people nearby.',
  'Fechar menu': 'Close menu',
  'Menu': 'Menu',
  'Tema do app': 'App theme',
  // features/login/login.controller.ts
  'Não foi possível entrar com a digital. Use e-mail e senha.':
    'Could not sign in with your fingerprint. Use email and password.',
  'Entrar com a digital': 'Sign in with fingerprint',
  // features/login/sections/login-form-section.tsx
  'ou': 'or',
  'E-mail / CPF': 'Email / CPF',
  'exemplo@email.com': 'example@email.com',
  'Senha': 'Password',
  'Ocultar senha': 'Hide password',
  'Mostrar senha': 'Show password',
  'Se cadastrar': 'Sign up',
  'Usar outra conta': 'Use another account',
  // features/perfil/sections/perfil-activity-section.tsx
  'Cadastrar pessoa': 'Register a person',
  'Ver casos': 'See cases',
  'Falar com a Sofia': 'Talk to Sofia',
  'Minhas atividades': 'My activity',
  'cadastro aguardando envio': 'registration waiting to be sent',
  'cadastros aguardando envio': 'registrations waiting to be sent',
  'Em breve você verá aqui os alertas que publicou e os avistamentos que enviou.':
    'Soon you will see here the alerts you published and the sightings you sent.',
  'Revisar e enviar': 'Review and send',
  'Estes cadastros foram feitos neste aparelho sem conta. Nada é enviado sem a sua revisão: confira os dados, aceite a declaração e o caso passa a ficar ligado à sua conta.':
    'These registrations were made on this device without an account. Nothing is sent without your review: check the data, accept the statement and the case becomes linked to your account.',
  'Cadastro sem nome': 'Unnamed registration',
  'Toque para revisar e enviar': 'Tap to review and send',
  'Atalhos': 'Shortcuts',
  'Para mandar sua localização com um toque.': 'To send your location with one tap.',
  'Círculo familiar': 'Family circle',
  'Mais': 'More',
  // features/perfil/sections/perfil-hero-section.tsx
  'Visitante': 'Visitor',
  // features/pessoa-detalhe/case-feedback.ts
  'Caso: {name}': 'Case: {name}',
  'Identificação do caso: {id}': 'Case ID: {id}',
  'O que precisa mudar (por exemplo: a pessoa foi encontrada, há um dado errado, tenho uma foto mais recente):':
    'What needs to change (for example: the person was found, some information is wrong, I have a more recent photo):',
  'Meu vínculo com a pessoa:': 'My relationship to the person:',
  'Motivo (cadastro falso, golpe ou pedido de dinheiro, exposição indevida, sou a pessoa cadastrada e estou em segurança, outro):':
    'Reason (fake registration, scam or request for money, improper exposure, I am the registered person and I am safe, other):',
  'Detalhes:': 'Details:',
  // features/pessoa-detalhe/person-share.ts
  'roupas: {clothes}': 'clothes: {clothes}',
  'PESSOA DESAPARECIDA: {name}, {age} anos': 'MISSING PERSON: {name}, {age} years old',
  'PESSOA DESAPARECIDA: {name}': 'MISSING PERSON: {name}',
  'Conhecida como {nickname}.': 'Known as {nickname}.',
  'Vista pela última vez em {place}, em {date}.': 'Last seen in {place}, on {date}.',
  'Vista pela última vez em {place}.': 'Last seen in {place}.',
  'Vista pela última vez em {date}.': 'Last seen on {date}.',
  'Características: {traits}.': 'Features: {traits}.',
  'Se você viu esta pessoa, ligue 190 ou informe pelo app {app}.':
    'If you have seen this person, call 190 or report it through the {app} app.',
  'Veja o caso: {url}': 'See the case: {url}',
  'Divulgado pelo {app} — {slogan}.': 'Shared via {app} — {slogan}.',
  // features/pessoa-detalhe/pessoa-detalhe.controller.ts
  'Este cadastro está salvo só neste aparelho. Entre na sua conta para revisar e enviar — depois disso ele pode receber avistamentos.':
    'This registration is saved only on this device. Sign in to your account to review and send it — after that it can receive sightings.',
  'Este cadastro foi feito neste aparelho e ainda não foi enviado. Revise os dados e confirme para enviá-lo pela sua conta.':
    'This registration was made on this device and has not been sent yet. Review the data and confirm to send it from your account.',
  'Não foi possível abrir o e-mail': 'Could not open the email',
  'Escreva para {supportEmail} e informe a identificação do caso: {id}.':
    'Write to {supportEmail} and include the case ID: {id}.',
  'Permita o acesso à localização para usar este recurso.':
    'Allow location access to use this feature.',
  'Localização atual': 'Current location',
  'Não foi possível obter sua localização.': 'Could not get your location.',
  'Não encontramos esse endereço. Tente outro ou use sua localização.':
    'We could not find that address. Try another one or use your location.',
  'Local não informado': 'Place not provided',
  'Escolha um endereço da lista.': 'Choose an address from the list.',
  'Não foi possível registrar o avistamento. Tente novamente.':
    'Could not record the sighting. Try again.',
  'Pessoa desaparecida': 'Missing person',
  // features/pessoa-detalhe/sections/pessoa-detalhe-feedback-section.tsx
  'Algo errado neste cadastro?': 'Something wrong with this registration?',
  'Peça a correção se houver dados errados ou se a pessoa já foi encontrada. Denuncie se o cadastro for falso, um golpe ou puder colocar alguém em risco — inclusive se você é a pessoa cadastrada, está em segurança e não quer ser localizada.':
    'Request a correction if there is wrong information or if the person has already been found. Report it if the registration is fake, a scam or could put someone at risk — including if you are the registered person, you are safe and you do not want to be found.',
  'Pedir correção ou atualização': 'Request a correction or update',
  'Denunciar este cadastro': 'Report this registration',
  // features/pessoa-detalhe/sections/pessoa-detalhe-hero-section.tsx
  '{age} anos': '{age} years old',
  // features/pessoa-detalhe/sections/pessoa-detalhe-history-section.tsx
  'Histórico de avistamentos': 'Sighting history',
  'Não foi possível carregar o histórico.': 'Could not load the history.',
  'Ainda não há avistamentos com localização.': 'There are no sightings with a location yet.',
  // features/pessoa-detalhe/sections/pessoa-detalhe-info-section.tsx
  'Último local': 'Last place',
  'Visto em': 'Seen on',
  'Etnia': 'Ethnicity',
  'Divulgar este caso': 'Share this case',
  // features/pessoa-detalhe/sections/pessoa-detalhe-sighting-section.tsx
  'Vi essa pessoa por perto': 'I saw this person nearby',
  'Onde você viu?': 'Where did you see them?',
  'Digite para buscar o endereço': 'Type to search for the address',
  'Buscando endereços…': 'Searching addresses…',
  'Toque no mapa ou arraste o pin para indicar o local.':
    'Tap the map or drag the pin to mark the place.',
  'Usar minha localização': 'Use my location',
  'Registrar avistamento': 'Record sighting',
  // features/pessoa-detalhe/sections/pessoa-detalhe-thanks-section.tsx
  'Obrigada por ajudar': 'Thank you for helping',
  'Cada avistamento pode ser o passo que faltava para encontrar {personName}. Sua ajuda é muito importante — de verdade.':
    'Every sighting can be the missing step to find {personName}. Your help really matters.',
  'Cada avistamento pode ser o passo que faltava para alguém voltar para casa. Sua ajuda é muito importante — de verdade.':
    'Every sighting can be the missing step for someone to come home. Your help really matters.',
  'Voltar para o início': 'Back to home',
  // features/pessoas-desaparecidas/pessoas-desaparecidas.controller.ts
  'Todos': 'All',
  'Procurado': 'Missing',
  'Encontrado': 'Found',
  'Última vez vista': 'Last seen',
  'De onde é': 'Where they are from',
  // features/pessoas-desaparecidas/sections/pessoas-desaparecidas-filters-section.tsx
  'Pesquisar': 'Search',
  'Nome ou apelido': 'Name or nickname',
  'Faixa de idade': 'Age range',
  'Todas as idades': 'All ages',
  'Crianças e adolescentes': 'Children and teenagers',
  'Ocultar filtros': 'Hide filters',
  'Filtros (ativos)': 'Filters (active)',
  'Filtros': 'Filters',
  'Status': 'Status',
  'Idade mínima': 'Minimum age',
  'Idade máxima': 'Maximum age',
  'Endereço considerado': 'Address to consider',
  'Belo Horizonte': 'Belo Horizonte',
  'MG': 'MG',
  'Savassi': 'Savassi',
  'Brasil': 'Brazil',
  // features/pessoas-desaparecidas/sections/pessoas-desaparecidas-list-section.tsx
  'Nenhuma pessoa encontrada com esses filtros.': 'No people found with these filters.',
  'Idade: {value}': 'Age: {value}',
  '{count} pessoa': '{count} person',
  '{count} pessoas': '{count} people',
  // features/regras/regras-content.ts
  'O Encontra-me existe para ajudar a encontrar pessoas desaparecidas, com prioridade para crianças e mulheres. Para funcionar com segurança, todas as pessoas que usam o app seguem estas regras.':
    'Encontra-me exists to help find missing people, with priority for children and women. To work safely, everyone who uses the app follows these rules.',
  'Regras da comunidade': 'Community rules',
  'Publique só informações verdadeiras e que você conhece.':
    'Publish only information that is true and that you know.',
  'Cadastre uma pessoa apenas se você tem vínculo com ela ou autorização da família. Para crianças e adolescentes, informe o número do boletim de ocorrência.':
    "Register a person only if you have a relationship with them or the family's authorization. For children and teenagers, provide the police report number.",
  'Não use o app para procurar alguém que se afastou para se proteger, nem para perseguir, vigiar ou expor qualquer pessoa.':
    'Do not use the app to look for someone who left to protect themselves, or to stalk, watch or expose anyone.',
  'Não publique endereço de casa, escola, rotina ou documentos.':
    'Do not publish home addresses, schools, routines or documents.',
  'Em avistamentos, informe só o que você viu. Em perigo, ligue 190.':
    'In sightings, report only what you saw. If someone is in danger, call 190.',
  'Não peça nem ofereça dinheiro por informações. Denuncie golpes.':
    'Do not ask for or offer money for information. Report scams.',
  'Respeite as famílias: nada de ofensas, acusações sem prova, assédio ou discriminação.':
    'Respect the families: no insults, accusations without proof, harassment or discrimination.',
  'Viu algo errado ou abusivo? Denuncie o cadastro, a mensagem do grupo ou o aviso de segurança. Dá para bloquear a conta de quem publicou: o conteúdo dela some da sua lista.':
    'Did you see something wrong or abusive? Report the listing, the group message or the safety notice. You can block the account that published it: their content leaves your list.',
  'Responsabilidade': 'Responsibility',
  'Cada cadastro, avistamento e mensagem fica ligado à conta de quem publicou.':
    'Every registration, sighting and message is linked to the account of whoever published it.',
  'Cadastros feitos sem conta ficam só neste aparelho. Eles só são enviados depois que alguém entra na conta, revisa os dados e confirma a declaração — e passam a ficar ligados a essa conta.':
    'Registrations made without an account stay only on this device. They are only sent after someone signs in, reviews the data and confirms the statement — and they then become linked to that account.',
  'Conteúdo falso, golpe, assédio ou uso malicioso pode ser removido e levar ao bloqueio da conta.':
    'Fake content, scams, harassment or malicious use may be removed and lead to the account being blocked.',
  'Quem publica informações falsas pode responder civil e criminalmente.':
    'Anyone who publishes false information may be held civilly and criminally liable.',
  'Os dados de identificação podem ser entregues às autoridades quando houver ordem judicial ou outra obrigação legal. Por isso, o uso do app não é anônimo.':
    'Identification data may be handed over to the authorities when there is a court order or another legal obligation. That is why using the app is not anonymous.',
  'Seus dados (resumo)': 'Your data (summary)',
  'Conta: nome, CPF, e-mail, celular e CEP — para identificar quem usa o app e apurar abusos.':
    'Account: name, CPF, email, mobile number and CEP — to identify who uses the app and investigate abuse.',
  'Seu CPF não aparece para outras pessoas no app.':
    'Your CPF is not shown to other people in the app.',
  'Cadastros de pessoas: foto e características, para ajudar na busca.':
    'Registrations of people: photo and features, to help with the search.',
  'Localização: usada só com o app aberto, para mostrar casos próximos, marcar avistamentos e, quando você pede, mandar sua localização a um contato.':
    'Location: used only while the app is open, to show nearby cases, mark sightings and, when you ask, send your location to a contact.',
  'Contatos de confiança: ficam salvos só neste aparelho e não vão para o servidor.':
    'Trusted contacts: saved only on this device and never sent to the server.',
  'Digital ou rosto: conferidos pelo próprio celular. O app não recebe sua biometria.':
    'Fingerprint or face: checked by the phone itself. The app does not receive your biometrics.',
  'Você pode pedir acesso, correção ou exclusão dos seus dados (LGPD) pela Central de Ajuda.':
    'You can request access to, correction of or deletion of your data (LGPD) through the Help Center.',
  'A Política de Privacidade completa está publicada. Os Termos de Uso completos ainda estão em revisão jurídica.':
    'The full Privacy Policy is published. The full Terms of Use are still under legal review.',
  'Ler a política de privacidade': 'Read the privacy policy',
  // features/regras/sections/regras-content-section.tsx
  'Dúvidas sobre seus dados': 'Questions about your data',
  // features/signup-password/sections/signup-password-form-section.tsx
  'Pelo menos 8 caracteres, com letras e números. Não use a mesma senha de outros sites.':
    'At least 8 characters, with letters and numbers. Do not use the same password as on other sites.',
  'Confirmar senha': 'Confirm password',
  // features/signup/sections/signup-form-section.tsx
  'CPF': 'CPF',
  'E-mail': 'Email',
  'CEP': 'CEP (postal code)',
  'Li e aceito as regras de uso e a forma como meus dados são usados':
    'I have read and accept the terms of use and how my data is used',
  'Li e aceito as': 'I have read and accept the',
  'regras de uso e privacidade': 'terms of use and privacy',
  '. Sei que meus dados identificam minha conta e podem ser usados para apurar abusos.':
    '. I know that my data identifies my account and may be used to investigate abuse.',
  'Criar conta': 'Create account',
  'Próximo': 'Next',
  // features/signup/sections/signup-google-controls.tsx
  'ou preencha os dados': 'or fill in your details',
  // features/signup/signup.controller.ts
  'A sessão do Google expirou. Toque em Continuar com Google novamente.':
    'The Google session expired. Tap Continue with Google again.',
  'Não foi possível concluir o cadastro.': 'Could not complete the registration.',
  // features/sobre/sections/sobre-info-section.tsx
  'Logo do {name}': '{name} logo',
  'Aplicativo': 'App',
  'Versão': 'Version',
  'Empresa responsável': 'Company responsible',
  'Contato': 'Contact',
  'Site da Nexora Prism': 'Nexora Prism website',
  'Documentos': 'Documents',
  'A política de privacidade está publicada. Os termos de uso completos ainda estão em revisão jurídica.':
    'The privacy policy is published. The full terms of use are still under legal review.',
  'Texto completo, publicado no site.': 'Full text, published on the website.',
  'Resumo das regras da comunidade e do uso dos seus dados.':
    'Summary of the community rules and how your data is used.',
  'Termos de uso': 'Terms of use',
  'Política de privacidade': 'Privacy policy',
  // features/sobre/sobre.controller.ts
  'Escreva para {email}.': 'Write to {email}.',
  'Acesse {site}.': 'Visit {site}.',
  // features/sofia-perfil/sections/sofia-perfil-hero-section.tsx
  'IA de apoio emocional do Encontra-me': "Encontra-me's emotional support AI",
  'Conversar': 'Talk',
  'Exercícios': 'Exercises',
  'Personalizar cores': 'Customize colors',
  'Cores': 'Colors',
  'Sobre': 'About',
  'Sofia é uma inteligência artificial criada para conversar e oferecer apoio. Ela não é psicóloga, terapeuta ou médica e não substitui atendimento humano profissional. Não realiza diagnósticos, tratamentos ou atendimento de emergência.':
    'Sofia is an artificial intelligence created to talk and offer support. She is not a psychologist, therapist or doctor and does not replace professional human care. She does not provide diagnoses, treatment or emergency care.',
  'Em emergência no Brasil': 'In an emergency in Brazil',
  // features/sofia-theme/sections/sofia-theme-picker-section.tsx
  'Aparência': 'Appearance',
  'Tema claro': 'Light theme',
  'Claro': 'Light',
  'Tema escuro': 'Dark theme',
  'Escuro': 'Dark',
  'Cor da Sofia': "Sofia's color",
  // features/sofia-welcome/sections/sofia-welcome-hero-section.tsx
  'Espaço seguro • 100% confidencial': 'Safe space • 100% confidential',
  'Oi, eu sou a Sofia': "Hi, I'm Sofia",
  'Uma IA de apoio emocional, pronta para te escutar sem pressa e sem julgamento. Não substitui um profissional.':
    'An emotional support AI, ready to listen to you without hurry and without judgment. She does not replace a professional.',
  // lib/api-error-modal.tsx
  'Algo deu errado': 'Something went wrong',
  'Entendi': 'Got it',
  // lib/api-errors.ts
  'A requisição demorou demais. Tente novamente.': 'The request took too long. Try again.',
  'Não foi possível conectar. Verifique sua internet.':
    'Could not connect. Check your internet connection.',
  // lib/app-info.ts
  'Mobilização social para encontrar pessoas desaparecidas, com prioridade para a proteção de crianças e mulheres — e aberta a toda a sociedade.':
    'Social mobilization to find missing people, with priority on protecting children and women — and open to all of society.',
  // lib/biometric.ts
  'Entrar com Face ID?': 'Sign in with Face ID?',
  'Quer entrar com a Face ID deste celular da próxima vez?':
    "Do you want to sign in with this phone's Face ID next time?",
  'Usar Face ID': 'Use Face ID',
  'Confirme com a Face ID para ativar o login rápido.':
    'Confirm with Face ID to turn on quick sign-in.',
  'Entrar com Face ID': 'Sign in with Face ID',
  'Use a Face ID para entrar': 'Use Face ID to sign in',
  'Entrar com a digital?': 'Sign in with fingerprint?',
  'Quer entrar com a digital deste celular da próxima vez?':
    "Do you want to sign in with this phone's fingerprint next time?",
  'Usar digital': 'Use fingerprint',
  'Confirme com a digital para ativar o login rápido.':
    'Confirm with your fingerprint to turn on quick sign-in.',
  'Use a digital para entrar': 'Use your fingerprint to sign in',
  'Entrar com biometria?': 'Sign in with biometrics?',
  'Quer entrar com a biometria deste celular da próxima vez?':
    "Do you want to sign in with this phone's biometrics next time?",
  'Usar biometria': 'Use biometrics',
  'Confirme a biometria para ativar o login rápido.':
    'Confirm with biometrics to turn on quick sign-in.',
  'Use a biometria para entrar': 'Use biometrics to sign in',
  // lib/brand-theme.tsx
  'Automático': 'Automatic',
  // lib/dialog.ts
  'Confirmar': 'Confirm',
  // lib/emergency-shortcut.ts
  'Encontra-me: pedir ajuda': 'Encontra-me: get help',
  'Atalho desativado. Para usar de novo, ative em Configurações no Encontra-me.':
    'Shortcut turned off. To use it again, turn it on in Encontra-me Settings.',
  // lib/error-messages.ts
  'Campo obrigatório.': 'Required field.',
  'Formato inválido.': 'Invalid format.',
  'Muito curto.': 'Too short.',
  'Valor fora do permitido.': 'Value out of the allowed range.',
  'Já cadastrado.': 'Already registered.',
  'Imagem inválida.': 'Invalid image.',
  'Imagem vazia.': 'Empty image.',
  'A imagem deve ter no máximo 2 MB.': 'The image must be at most 2 MB.',
  'CPF inválido.': 'Invalid CPF.',
  'Este CPF já está cadastrado.': 'This CPF is already registered.',
  'Informe um e-mail válido.': 'Enter a valid email.',
  'Este e-mail já está cadastrado.': 'This email is already registered.',
  'Informe DDD e número, como (31) 99999-9999.':
    'Enter the area code and number, like (31) 99999-9999.',
  'O CEP deve ter 8 dígitos.': 'The CEP must have 8 digits.',
  'Informe o nome completo.': 'Enter the full name.',
  'A senha deve ter ao menos 8 caracteres.': 'The password must have at least 8 characters.',
  'Use letras e números na senha.': 'Use letters and numbers in the password.',
  'A confirmação não corresponde à senha.': 'The confirmation does not match the password.',
  'Idade inválida.': 'Invalid age.',
  'Informe a idade (pode ser aproximada).': 'Enter the age (it can be approximate).',
  'Use o formato dd/mm/aaaa, com uma data que já passou.':
    'Use the dd/mm/yyyy format, with a date in the past.',
  'Para criar a conta, aceite as regras de uso.': 'To create the account, accept the terms of use.',
  'Informe seu vínculo com a pessoa.': 'State your relationship to the person.',
  'Para crianças e adolescentes, informe o número do boletim de ocorrência.':
    'For children and teenagers, provide the police report number.',
  'Confira o número do boletim de ocorrência.': 'Check the police report number.',
  'Confirme a declaração para continuar.': 'Confirm the statement to continue.',
  'Este número já está na sua lista.': 'This number is already on your list.',
  'Informe o nome do contato.': "Enter the contact's name.",
  'Altura inválida.': 'Invalid height.',
  'Informe o endereço ou use sua localização.': 'Enter the address or use your location.',
  'Informe onde a pessoa foi vista pela última vez.': 'Enter where the person was last seen.',
  'O raio deve ser de até 200 km.': 'The radius must be up to 200 km.',
  'Campo inválido.': 'Invalid field.',
  'Verifique os campos destacados.': 'Check the highlighted fields.',
  'Estes dados já estão cadastrados.': 'This data is already registered.',
  'E-mail/CPF ou senha inválidos.': 'Invalid email/CPF or password.',
  'Não autorizado.': 'Not authorized.',
  'Registro não encontrado.': 'Record not found.',
  'A Sofia está indisponível no momento. Tente novamente em instantes.':
    'Sofia is unavailable right now. Try again in a moment.',
  'Não foi possível concluir. Tente novamente.': 'Could not complete. Try again.',
  // lib/location-share.ts
  'precisão de cerca de {meters} m': 'accuracy of about {meters} m',
  'PRECISO DE AJUDA.': 'I NEED HELP.',
  'às {time}': 'at {time}',
  'Minha localização agora: {link} ({details}).': 'My location now: {link} ({details}).',
  'Não consegui pegar minha localização pelo GPS.': 'I could not get my location from the GPS.',
  'Se não conseguir falar comigo, ligue 190.': 'If you cannot reach me, call 190.',
  'Enviado pelo app Encontra-me.': 'Sent from the Encontra-me app.',
  // lib/person-status.ts
  'Cadastro pendente': 'Pending registration',
  'Pendente': 'Pending',
  'Procurando': 'Searching',
  'Cancelado': 'Cancelled',
  // lib/share.ts
  'Copie o texto para enviar': 'Copy the text to send it',
  // lib/support.ts
  'Dúvida sobre o app': 'Question about the app',
  'Cadastro, login ou senha': 'Registration, sign-in or password',
  'Corrigir ou atualizar um caso': 'Correct or update a case',
  'Privacidade e meus dados': 'Privacy and my data',
  'Excluir minha conta': 'Delete my account',
  // lib/use-photo-picker.ts
  'A foto deve ter no máximo {maxMb} MB.': 'The photo must be at most {maxMb} MB.',
  // pages/alerta-emergencia/index.tsx
  'Alerta cancelado': 'Alert cancelled',
  'Nada foi enviado e o telefone não foi aberto.': 'Nothing was sent and the phone was not opened.',
  'Acionar de novo': 'Trigger again',
  // pages/chat/index.tsx
  'Apagar toda a conversa?': 'Delete the whole conversation?',
  // pages/compartilhar-localizacao/index.tsx
  'Compartilhar localização': 'Share location',
  'Mande onde você está agora para alguém de confiança — por exemplo, ao voltar para casa sozinha ou ao sair com alguém que acabou de conhecer.':
    'Send where you are right now to someone you trust — for example, when going home alone or when going out with someone you just met.',
  // pages/pessoa/[id]/index.tsx
  'Este cadastro não está mais neste aparelho: ele pode ter sido enviado ou apagado.':
    'This registration is no longer on this device: it may have been sent or deleted.',
  'Não encontramos essa pessoa.': 'We could not find this person.',
  // pages/sobre/index.tsx
  'Sobre o app': 'About the app',
  // pages/sofia-theme/index.tsx
  'Personalizar Sofia': 'Customize Sofia',
  'Começar a conversar': 'Start talking',
  // services/emergency/emergency.types.ts
  'O servidor não confirmou o recebimento do alerta.':
    'The server did not confirm receipt of the alert.',
  // features/ajuda/help-content.ts — rotas e círculo familiar
  'O monitoramento ampliado de trajetos é um recurso futuro e ainda não está disponível. Quando for lançado, só funcionará com sua permissão e terminará assim que você chegar ao destino. Mandar sua localização atual para um contato já funciona e é grátis.':
    'Extended route monitoring is a future feature and is not available yet. When it is launched, it will only work with your permission and will end as soon as you reach your destination. Sending your current location to a contact already works and is free.',
  'É um recurso futuro para compartilhar sua segurança com pessoas de confiança, sempre com convite e aceite de cada uma. Ele ainda não está disponível e nunca permitirá acompanhar alguém sem que essa pessoa saiba e concorde.':
    "It is a future feature for sharing your safety with people you trust, always with each person's invitation and consent. It is not available yet and will never allow tracking someone without that person knowing and agreeing.",
  // Rodada 3 — Início novo, passo a passo e filtros por idade
  'Na tela Início, permita o acesso à localização. As fotos de "Alertas recentes" e o mapa mostram casos próximos. Arraste o mapa para baixo para abrir a lista e role para ver mais. Os botões ao lado de "Alertas recentes" trocam entre foto, com o nome embaixo, e cartão. Os botões no alto do mapa filtram por idade: a borda usa a cor do tema e o botão escolhido fica preenchido. O botão de satélite troca a imagem do mapa. Para buscar por nome ou ver a lista completa, toque na lupa no alto da tela ou em "Ver todos": lá dá para filtrar por cidade, estado, bairro, idade e situação. No celular, o botão Filtros fica acima dos atalhos de idade. Na lista, os botões ao lado do total trocam entre os cartões horizontais e fotos quadradas só com o nome embaixo. O número abaixo dos filtros é o total dessa busca.':
    'On the Home screen, allow location access. The photos in "Recent alerts" and the map show nearby cases. Drag the map down to open the list and scroll to see more. The buttons next to "Recent alerts" switch between a photo with the name underneath and a card. The buttons at the top of the map filter by age: the border uses the theme color and the chosen button fills in. The satellite button switches the map image. To search by name or see the full list, tap the magnifying glass at the top of the screen or "See all": there you can filter by city, state, neighborhood, age and status. On a phone, the Filters button sits above the age shortcuts. On the list, the buttons next to the total switch between the horizontal cards and square photos with only the name underneath. The number below the filters is the total for that search.',
  'mapa lista perto localização filtro satélite crianças idosos':
    'map list near location filter satellite children older people',
  'Como vejo o passo a passo do app de novo?': 'How do I see the app walkthrough again?',
  'Abra o Menu e toque em "Como usar o app". Também dá em Configurações > Aparência e acessibilidade > "Ver o passo a passo de novo". Em qualquer passo, "Pular" fecha o passo a passo.':
    'Open the Menu and tap "How to use the app". You can also go to Settings > Appearance and accessibility > "See the walkthrough again". On any step, "Skip" closes the walkthrough.',
  'tutorial apresentação onboarding passo a passo como usar ajuda':
    'tutorial walkthrough onboarding step by step how to use help',
  'Passo a passo reativado': 'Walkthrough turned back on',
  'Ele vai aparecer quando você voltar ao Início.': 'It will appear when you go back to Home.',
  'Ver o passo a passo de novo': 'See the walkthrough again',
  'Alertas recentes': 'Recent alerts',
  'Ver todas as pessoas desaparecidas': 'See all missing people',
  'Ver todos': 'See all',
  'Nenhum alerta nesta faixa de idade por aqui.': 'No alerts for this age group around here.',
  'Ver só as fotos': 'See only the photos',
  'Ver cartões com detalhes': 'See cards with details',
  'Ver mais pessoas': 'See more people',
  'Voltar à fileira': 'Back to the row',
  'Arraste o mapa para baixo para ver mais pessoas. Arraste para cima para voltar à fileira.':
    'Drag the map down to see more people. Drag up to go back to the row.',
  'Como usar o app': 'How to use the app',
  'Ver mapa comum': 'See regular map',
  'Ver imagem de satélite': 'See satellite image',
  'Nenhuma pessoa no mapa por aqui.': 'No one on the map around here.',
  'Nenhuma pessoa desta faixa de idade no mapa.': 'No one from this age group on the map.',
  'Filtrar por faixa de idade': 'Filter by age group',
  'Pessoas': 'People',
  'Apoio': 'Support',
  'Sua conta': 'Your account',
  'Pular': 'Skip',
  'Fecha o passo a passo. Você pode ver de novo pelo Menu, em "Como usar o app".':
    'Closes the walkthrough. You can see it again from the Menu, in "How to use the app".',
  'Começar a usar': 'Start using',
  'Começar o passo a passo': 'Start the walkthrough',
  'Crianças': 'Children',
  'Idosos': 'Older people',
  'Oi! Eu sou a Sofia.': 'Hi! I\'m Sofia.',
  'Vou te mostrar, em poucos passos, como usar o Encontra-me. Se já conhece, toque em "Pular".':
    'In a few steps, I will show you how to use Encontra-me. If you already know it, tap "Skip".',
  'Veja quem está desaparecido perto de você': 'See who is missing near you',
  'No alto da tela ficam as pessoas procuradas perto de você. Os dois botões ao lado do título trocam entre foto, com o nome embaixo, e cartão. Arraste o mapa para baixo para ver a lista e role para carregar mais. Toque para abrir o caso.':
    'The people being searched for near you are at the top of the screen. The two buttons next to the title switch between a photo with the name underneath and a card. Drag the map down to see the list and scroll to load more. Tap to open the case.',
  'Use o mapa': 'Use the map',
  'Viu alguém? Avise.': 'Saw someone? Let us know.',
  'Na página da pessoa, toque em "Vi essa pessoa por perto" e marque onde você viu. Isso ajuda a família.':
    'On the person\'s page, tap "I saw this person nearby" and mark where you saw them. This helps the family.',
  'Em perigo? Botão vermelho.': 'In danger? Red button.',
  'O botão vermelho "Pedir ajuda" fica sempre à vista. No celular, no meio da barra de baixo; no computador, no alto da tela. Ele mostra os números de emergência, como o 190. O app não chama a polícia sozinho.':
    'The red "Get help" button is always in view. On a phone, it sits in the middle of the bottom bar; on a computer, at the top of the screen. It shows the emergency numbers, like 190. The app does not call the police on its own.',
  'Cadastrar e Menu': 'Register and Menu',
  'Para comunicar um desaparecimento, toque em "Cadastrar". No computador, use o botão laranja "Cadastrar pessoa" embaixo do mapa. No "Menu" ficam a Sofia, o seu perfil, as configurações e a ajuda.':
    'To report a disappearance, tap "Register". On a computer, use the orange "Register a person" button under the map. The "Menu" has Sofia, your profile, settings and help.',
  'Pronto! Como você quer começar?': 'All set! How do you want to start?',
  'Para ver este passo a passo de novo, abra o Menu e toque em "Como usar o app".':
    'To see this walkthrough again, open the Menu and tap "How to use the app".',
  'Adultos': 'Adults',
  'Adolescente': 'Teenager',
  'Criança': 'Child',
  'Pessoa idosa': 'Older person',
  'Adulto': 'Adult',
  // Rodada 4 — Avisos de segurança no mapa e cartão flutuante
  'Posso avisar sobre uma rua perigosa?': 'Can I warn about a dangerous street?',
  'O mapa do Início mostra losangos amarelos com avisos da comunidade, como "assaltos frequentes" ou "rua deserta à noite". Toque num aviso para ver o horário e a referência do lugar e marcar "Continua assim" ou "Não está mais assim". Para avisar, entre na sua conta e toque em "Adicionar aviso". Fale do lugar, nunca de pessoas: sem nomes, placas ou telefones. O aviso some em 30 dias se ninguém confirmar. São relatos da comunidade, não verificados, e não substituem a polícia: em perigo, use "Pedir ajuda".':
    'The Home map shows yellow diamonds with community notes, such as "frequent robberies" or "deserted street at night". Tap a note to see the time and the place reference and mark "Still like this" or "No longer like this". To add one, sign in and tap "Add note". Talk about the place, never about people: no names, license plates or phone numbers. A note disappears after 30 days if nobody confirms it. They are unverified community reports and do not replace the police: if you are in danger, use "Get help".',
  'aviso rua perigosa assalto deserta escura iluminação horário segurança comunidade mapa':
    'note dangerous street robbery deserted dark lighting time safety community map',
  'Localização indisponível': 'Location unavailable',
  'Permita o acesso à localização ou toque no mapa para marcar o lugar.':
    'Allow location access or tap the map to mark the place.',
  'Não coloque telefone, CPF, e-mail ou perfil. Fale do lugar, não de pessoas.':
    'Do not include phone numbers, CPF, e-mail or profiles. Talk about the place, not about people.',
  'Marque o local no mapa.': 'Mark the place on the map.',
  'Escolha o tipo de aviso.': 'Choose the type of note.',
  'Escreva uma referência do local (rua, praça ou ponto conhecido).':
    'Write a reference for the place (street, square or landmark).',
  'Confirme a declaração para publicar.': 'Confirm the statement to publish.',
  'Aviso publicado': 'Note published',
  'Ele aparece no mapa para quem estiver por perto e fica {days} dias, ou mais se outras pessoas confirmarem.':
    'It shows on the map for people nearby and stays for {days} days, or longer if others confirm it.',
  'Não foi possível publicar': 'Could not publish',
  'Tente de novo em instantes.': 'Try again in a moment.',
  'Local do aviso': 'Note location',
  'Ajude quem passa por aqui': 'Help people who pass by here',
  'Avise sobre um lugar, não sobre pessoas. É um relato da comunidade e não substitui a polícia: em perigo, use "Pedir ajuda".':
    'Warn about a place, not about people. It is a community report and does not replace the police: if you are in danger, use "Get help".',
  'Onde?': 'Where?',
  'Toque no mapa ou arraste o marcador para ajustar.': 'Tap the map or drag the marker to adjust.',
  'Toque no mapa para marcar o lugar.': 'Tap the map to mark the place.',
  'O que acontece neste lugar?': 'What happens at this place?',
  'Em que horário?': 'At what time?',
  'Referência do local': 'Place reference',
  'Rua, praça ou ponto conhecido': 'Street, square or landmark',
  'Ex.: Rua das Flores, perto da praça': 'E.g.: Rua das Flores, near the square',
  'Observação (opcional)': 'Note (optional)',
  'Ex.: Prefira a avenida depois das 20h.': 'E.g.: Use the avenue after 8 p.m.',
  'Antes de publicar': 'Before publishing',
  'Fale do lugar, não de pessoas: sem nomes, placas, telefones ou aparência de ninguém.':
    'Talk about the place, not about people: no names, license plates, phone numbers or anyone\'s appearance.',
  'Seu nome não aparece no mapa, mas o aviso fica ligado à sua conta. Não é anônimo.':
    'Your name does not appear on the map, but the note is linked to your account. It is not anonymous.',
  'O aviso some em {days} dias se ninguém confirmar. Quem passar por lá pode marcar "Não está mais assim".':
    'The note disappears after {days} days if nobody confirms it. People who pass by can mark "No longer like this".',
  'Avisos falsos, ofensivos ou preconceituosos violam as regras de uso e podem ser removidos.':
    'False, offensive or prejudiced notes break the rules of use and may be removed.',
  'Ler as regras de uso': 'Read the rules of use',
  'Declaro que este aviso é verdadeiro, fala só do lugar e não cita pessoas.':
    'I declare that this note is true, talks only about the place and does not mention people.',
  'Publicar aviso': 'Publish note',
  'Para confirmar ou atualizar um aviso, entre na sua conta. Assim cada pessoa vota uma vez.':
    'To confirm or update a note, sign in. That way each person votes once.',
  'Ver detalhes': 'See details',
  'Na página da pessoa você pode avisar que a viu por perto.':
    'On the person\'s page you can report that you saw them nearby.',
  'Aviso da comunidade': 'Community note',
  '{count} confirmação': '{count} confirmation',
  '{count} confirmações': '{count} confirmations',
  'Continua assim': 'Still like this',
  'Não está mais assim': 'No longer like this',
  'Relato da comunidade, não verificado. Em perigo, use "Pedir ajuda".':
    'Unverified community report. If you are in danger, use "Get help".',
  'Denunciar este aviso': 'Report this note',
  'Denunciar': 'Report',
  'Esconder avisos de segurança': 'Hide safety notes',
  'Mostrar avisos de segurança': 'Show safety notes',
  'Adicionar aviso de segurança': 'Add safety note',
  'Avise sobre uma rua ou lugar perigoso': 'Warn about a dangerous street or place',
  'Adicionar aviso': 'Add note',
  'Avisar sobre um lugar perigoso': 'Warn about a dangerous place',
  'Cada foto no mapa é uma pessoa procurada: toque nela para ver um resumo. Os botões no alto filtram por idade. A borda usa a cor do tema e o botão escolhido fica preenchido.':
    'Each photo on the map is a person being searched for: tap it to see a summary. The buttons at the top filter by age. The border uses the theme color and the chosen button fills in.',
  'Avisos de segurança': 'Safety notes',
  'Os losangos amarelos são avisos da comunidade, como "rua deserta à noite". Toque para ver e confirmar. Para avisar sobre um lugar, use "Adicionar aviso".':
    'The yellow diamonds are community notes, such as "deserted street at night". Tap to see and confirm them. To warn about a place, use "Add note".',
  'Atenção redobrada': 'Extra caution',
  'Lugar arriscado: fique atento ao passar.': 'Risky place: stay alert when passing by.',
  'Assaltos frequentes': 'Frequent robberies',
  'Relatos repetidos de roubo ou furto.': 'Repeated reports of robbery or theft.',
  'Rua deserta': 'Deserted street',
  'Pouco movimento e pouca gente por perto.': 'Little movement and few people around.',
  'Iluminação ruim': 'Poor lighting',
  'Rua escura ou postes apagados.': 'Dark street or street lights off.',
  'Evite neste horário': 'Avoid at this time',
  'Tranquilo em parte do dia, arriscado em outra.': 'Calm at some times of day, risky at others.',
  'Outro cuidado': 'Other caution',
  'Outro motivo para redobrar a atenção.': 'Another reason to be extra careful.',
  'Qualquer horário': 'Any time',
  'Madrugada': 'Early morning',
  'Manhã': 'Morning',
  'Tarde': 'Afternoon',
  'Noite': 'Night',
  'Publicado hoje': 'Published today',
  'Publicado ontem': 'Published yesterday',
  'Publicado há {count} dias': 'Published {count} days ago',
  'Aviso de segurança: {reference}': 'Safety note: {reference}',
  'Identificação do aviso: {id}': 'Note ID: {id}',
  'Motivo (aviso falso, ofensivo, preconceituoso, cita pessoas, já não é verdade, outro):':
    'Reason (false, offensive, prejudiced, mentions people, no longer true, other):',
  'Novo aviso de segurança': 'New safety note',
  '{name}: voltar ao início': '{name}: back to home',
  // evolução · relato de avistamento ("Eu vi essa pessoa") e "Meus relatos"
  'Situação: {status}': 'Status: {status}',
  'O que acontece depois que envio um relato de avistamento?':
    'What happens after I send a sighting report?',
  'O relato recebe um número e a situação "Recebido". Ele não é publicado: a equipe analisa antes de qualquer mudança no caso, e a situação pode passar para "Aguardando análise", "Em análise", "Considerado relevante", "Não confirmado" ou "Encerrado". A foto, se você anexar, vai só para a análise. Acompanhe tudo em Perfil › Meus relatos. Se o envio não for confirmado, a tela avisa e você pode tentar de novo.':
    'The report gets a number and the status "Received". It is not published: the team reviews it before any change to the case, and the status may change to "Awaiting review", "Under review", "Considered relevant", "Not confirmed" or "Closed". If you attach a photo, it goes only to the review. Follow everything in Profile › My reports. If sending is not confirmed, the screen tells you and you can try again.',
  'relato número situação análise meus relatos foto':
    'report number status review my reports photo',
  'Este recurso ainda não está disponível no seu aplicativo.':
    'This feature is not available in your app yet.',
  'Entre na sua conta para ver os relatos que você enviou.':
    'Sign in to see the reports you sent.',
  'Não foi possível carregar seus relatos.': 'Could not load your reports.',
  'Tentar de novo': 'Try again',
  'Você ainda não enviou relatos': 'You haven\'t sent any reports yet',
  'Quando você informar que viu alguém, o relato aparece aqui com a situação da análise.':
    'When you report that you saw someone, the report shows up here with its review status.',
  'Caso nº {id}': 'Case #{id}',
  'Abre a página do caso': 'Opens the case page',
  'Visto em {date}': 'Seen on {date}',
  'Relato nº {id} · enviado em {date}': 'Report #{id} · sent on {date}',
  'com foto': 'with photo',
  'A situação muda conforme a análise da equipe. "Considerado relevante" não quer dizer que a pessoa foi encontrada.':
    'The status changes as the team reviews it. "Considered relevant" does not mean the person was found.',
  'Meus relatos': 'My reports',
  'Os avistamentos que você enviou ficam em "Meus relatos". Em breve você verá aqui também os alertas que publicou.':
    'The sightings you sent are in "My reports". Soon you will also see the alerts you published here.',
  'Você enviou vários relatos sobre este caso há pouco. Para evitar repetições, espere {minutes} min para enviar outro.':
    'You sent several reports about this case a moment ago. To avoid repeats, wait {minutes} min before sending another.',
  'O envio não foi confirmado: seu relato pode não ter chegado. Tente de novo em alguns instantes. Se a pessoa estiver em perigo agora, ligue 190.':
    'Sending was not confirmed: your report may not have arrived. Try again in a few moments. If the person is in danger right now, call 190.',
  'Confira os campos destacados.': 'Check the highlighted fields.',
  'Relato de avistamento': 'Sighting report',
  'Caso: {name} · nº {id}': 'Case: {name} · #{id}',
  'Se a pessoa parece estar em perigo agora, ligue 190 antes de preencher. Não aborde nem siga a pessoa.':
    'If the person seems to be in danger right now, call 190 before filling this in. Do not approach or follow the person.',
  'Ponto de referência': 'Landmark',
  'Ex.: em frente à farmácia': 'E.g., in front of the pharmacy',
  'Data': 'Date',
  'Horário': 'Time',
  'hh:mm': 'hh:mm',
  'O horário é aproximado': 'The time is approximate',
  'O que você viu?': 'What did you see?',
  'Ex.: estava sentada no ponto de ônibus e parecia confusa.':
    'E.g., she was sitting at the bus stop and seemed confused.',
  'Roupa que a pessoa usava': 'Clothes the person was wearing',
  'Ex.: casaco azul e calça jeans': 'E.g., blue coat and jeans',
  'Características visíveis': 'Visible features',
  'Ex.: cabelo preso, mochila vermelha': 'E.g., hair tied up, red backpack',
  'Para onde a pessoa seguia': 'Where the person was heading',
  'Ex.: a pé, em direção ao centro': 'E.g., on foot, toward downtown',
  'Foto (opcional)': 'Photo (optional)',
  'Foto anexada ao relato': 'Photo attached to the report',
  'A foto vai só para a equipe de análise e não é publicada. Não se aproxime nem se arrisque para fotografar.':
    'The photo goes only to the review team and is not published. Do not get close or take risks to take a photo.',
  'Informações complementares': 'Additional information',
  'Algo mais que possa ajudar a análise': 'Anything else that may help the review',
  'Seu relato não é publicado. Ele fica ligado à sua conta e passa por análise antes de qualquer mudança no caso. O local exato não aparece para outras pessoas.':
    'Your report is not published. It stays linked to your account and is reviewed before any change to the case. The exact location is not shown to other people.',
  'Enviar relato': 'Send report',
  'Relato recebido · nº {id}': 'Report received · #{id}',
  'Ele passa por análise antes de qualquer mudança no caso. Acompanhe a situação em "Meus relatos".':
    'It is reviewed before any change to the case. Follow its status in "My reports".',
  'Modo de demonstração: nada foi enviado de verdade.':
    'Demo mode: nothing was actually sent.',
  'Ver meus relatos': 'See my reports',
  'Informe a data.': 'Enter the date.',
  'Use o formato dd/mm/aaaa.': 'Use the format dd/mm/yyyy.',
  'A data não pode estar no futuro.': 'The date cannot be in the future.',
  'Informe o horário, mesmo que aproximado.': 'Enter the time, even if approximate.',
  'Use o formato hh:mm (ex.: 14:30).': 'Use the format hh:mm (e.g., 14:30).',
  'O horário não pode estar no futuro.': 'The time cannot be in the future.',
  'Conte o que você viu.': 'Tell us what you saw.',
  'Escreva pelo menos 10 letras.': 'Write at least 10 characters.',
  'Texto muito longo.': 'The text is too long.',
  'Recebido': 'Received',
  'O servidor recebeu o relato.': 'The server received the report.',
  'Aguardando análise': 'Awaiting review',
  'O relato está na fila da equipe de análise.': 'The report is in the review team\'s queue.',
  'Em análise': 'Under review',
  'Uma pessoa da equipe está verificando o relato.':
    'Someone on the team is checking the report.',
  'Considerado relevante': 'Considered relevant',
  'A equipe considerou a informação útil para o caso. Isso não confirma que era a pessoa.':
    'The team found the information useful for the case. This does not confirm it was the person.',
  'Não confirmado': 'Not confirmed',
  'Não foi possível confirmar a informação.': 'The information could not be confirmed.',
  'Encerrado': 'Closed',
  'A análise deste relato terminou.': 'The review of this report has ended.',
  // evolução · linha do tempo do caso
  'Data não informada': 'Date not provided',
  '{date}, aproximadamente': '{date}, approximately',
  'De {from} para {to}': 'From {from} to {to}',
  'Nova situação: {to}': 'New status: {to}',
  'Organizada pela equipe a partir do cadastro, dos relatos analisados e das mudanças de situação. Só aparece o que pode ser público.':
    'Organized by the team from the registration, the reviewed reports and the status changes. Only what can be public is shown.',
  'Montada com os dados do cadastro e os avistamentos informados. Os avistamentos ainda não passam por análise e não confirmam onde a pessoa está.':
    'Built from the registration data and the reported sightings. Sightings are not reviewed yet and do not confirm where the person is.',
  'Este cadastro ainda está só neste aparelho. A linha do tempo aparece depois que ele for enviado.':
    'This registration is still only on this device. The timeline appears after it is sent.',
  'Não foi possível carregar a linha do tempo.': 'Could not load the timeline.',
  'Ainda não há acontecimentos registrados neste caso.':
    'There are no recorded events in this case yet.',
  'Local: {place}': 'Place: {place}',
  'Por: {actor}': 'By: {actor}',
  'Avistamentos são informações da comunidade e não confirmam onde a pessoa está. Em urgência, ligue 190. A linha do tempo não substitui a investigação das autoridades.':
    'Sightings are information from the community and do not confirm where the person is. In an emergency, call 190. The timeline does not replace the investigation by the authorities.',
  'Classificação: {label}': 'Classification: {label}',
  'Linha do tempo do caso': 'Case timeline',
  'Caso cadastrado': 'Case registered',
  'Avistamento informado': 'Sighting reported',
  'Mudança de situação': 'Status change',
  'Atualização da família': 'Family update',
  'Busca ampliada': 'Search expanded',
  'Informação corrigida': 'Information corrected',
  'Caso encerrado': 'Case closed',
  'Confirmado': 'Confirmed',
  'Verificado pela equipe ou registrado pelo próprio sistema.':
    'Verified by the team or recorded by the system itself.',
  'Informado no cadastro': 'Stated in the registration',
  'Declarado por quem cadastrou o caso. Não foi verificado.':
    'Stated by whoever registered the case. It was not verified.',
  'Recebido e esperando a análise da equipe.': 'Received and waiting for the team\'s review.',
  'Informação da comunidade que não foi verificada.':
    'Information from the community that was not verified.',
  'Substituída por uma informação mais precisa.': 'Replaced by more accurate information.',
  'Família': 'Family',
  'Comunidade': 'Community',
  'Equipe do Encontra-me': 'Encontra-me team',
  'Sistema': 'System',
  'Linha do tempo': 'Timeline',
  'O que é a linha do tempo do caso?':
    'What is the case timeline?',
  'Na página do caso, toque em "Linha do tempo do caso". Ela mostra, em ordem, o que se sabe do caso: o cadastro, os avistamentos informados e, quando houver, mudanças de situação e atualizações. Cada item diz se a informação foi confirmada, informada no cadastro, está aguardando análise, não foi confirmada ou foi corrigida. Os locais aparecem só com bairro e cidade. Avistamentos não confirmam onde a pessoa está.':
    'On the case page, tap "Case timeline". It shows, in order, what is known about the case: the registration, the reported sightings and, when there are any, status changes and updates. Each item says whether the information was confirmed, stated in the registration, is awaiting review, was not confirmed or was corrected. Places show only the neighborhood and city. Sightings do not confirm where the person is.',
  'linha do tempo histórico acontecimentos classificação':
    'timeline history events classification',
  // evolução · cartaz com QR Code e botões agrupados no caso
  'Imprimir ou salvar em PDF': 'Print or save as PDF',
  'No celular, mostre o cartaz na tela ou tire um print. Para imprimir, abra este caso no computador.':
    'On your phone, show the poster on the screen or take a screenshot. To print, open this case on a computer.',
  'Compartilhar texto e link do caso': 'Share the case text and link',
  'O QR Code aparece quando o endereço público do app estiver configurado (EXPO_PUBLIC_WEB_URL).':
    'The QR code appears once the app\'s public address is configured (EXPO_PUBLIC_WEB_URL).',
  'Vertical (para imprimir)': 'Portrait (to print)',
  'Quadrado (redes sociais)': 'Square (social media)',
  'Ajustar o cartaz': 'Adjust the poster',
  'Formato do cartaz': 'Poster format',
  'O que aparece': 'What appears',
  'O cartaz usa só o que já é público na página do caso. Telefone, endereço e documentos nunca aparecem.':
    'The poster only uses what is already public on the case page. Phone numbers, addresses and documents never appear.',
  'Data em que foi vista': 'Date last seen',
  'Roupas e características': 'Clothes and features',
  'Mais opções': 'More options',
  'Salvar como imagem': 'Save as image',
  'Cartaz do caso de {name}': 'Poster for the case of {name}',
  'PESSOA DESAPARECIDA': 'MISSING PERSON',
  'Ajude a encontrar': 'Help find them',
  'QR Code com o link da página do caso': 'QR code with the link to the case page',
  'Aponte a câmera do celular para ver o caso atualizado e avisar se viu esta pessoa.':
    'Point your phone camera here to see the updated case and report if you saw this person.',
  'Veja o caso e avise se viu esta pessoa pelo app {app}.':
    'See the case and report if you saw this person in the {app} app.',
  'Em emergência, ligue 190': 'In an emergency, call 190',
  'Saiba mais sobre o caso': 'Learn more about the case',
  'Ajude a divulgar': 'Help spread the word',
  'Cartaz com QR Code': 'Poster with QR code',
  'Este caso foi encerrado e não deve mais ser divulgado. Se encontrar um cartaz antigo, não compartilhe.':
    'This case was closed and should no longer be shared. If you find an old poster, do not share it.',
  'O cartaz fica disponível depois que a equipe aprovar o caso.':
    'The poster becomes available after the team approves the case.',
  'Voltar para o caso': 'Back to the case',
  'Cartaz do caso': 'Case poster',
  'Como faço um cartaz com QR Code?': 'How do I make a poster with a QR code?',
  'Abra o caso e toque em "Cartaz com QR Code". Escolha o formato (vertical para imprimir ou quadrado para redes sociais) e o que aparece. O QR Code leva à página do caso, que mostra sempre a situação atual. No computador, use "Imprimir ou salvar em PDF"; no celular, mostre o cartaz na tela ou tire um print. O cartaz nunca mostra telefone, endereço ou documentos, e não é gerado para casos encerrados ou ainda em aprovação.':
    'Open the case and tap "Poster with QR code". Choose the format (portrait to print or square for social media) and what appears. The QR code leads to the case page, which always shows the current status. On a computer, use "Print or save as PDF"; on a phone, show the poster on the screen or take a screenshot. The poster never shows phone numbers, addresses or documents, and it is not made for closed cases or cases still awaiting approval.',
  'cartaz qr code imprimir divulgar pdf': 'poster qr code print share pdf',
  // evolução · Painel da equipe (moderação, busca e IA)
  'Ocultar este conteúdo?': 'Hide this content?',
  'Manter este conteúdo?': 'Keep this content?',
  'O conteúdo deixa de aparecer no app. A decisão pode ser revista depois.':
    'The content stops appearing in the app. The decision can be reviewed later.',
  'A denúncia é encerrada e o conteúdo continua no app.':
    'The report is closed and the content stays in the app.',
  'Ocultar': 'Hide',
  'Manter': 'Keep',
  'Não foi possível concluir': 'Could not complete',
  'Sem situação': 'No status',
  'Mudar a situação para {status}?': 'Change the status to {status}?',
  'Quem acompanha o caso pode ser avisado da mudança.':
    'People following the case may be notified of the change.',
  'Marcar o relato como "{status}"?': 'Mark the report as "{status}"?',
  'Quem enviou o relato vê a nova situação em "Meus relatos".':
    'Whoever sent the report sees the new status in "My reports".',
  'Ampliar a busca para {level}?': 'Expand the search to {level}?',
  'Pessoas com alertas ligados na nova área podem receber o aviso. A ampliação fica registrada.':
    'People with alerts turned on in the new area may receive the notice. The expansion is recorded.',
  'Pausar os alertas deste caso?': 'Pause the alerts for this case?',
  'Retomar os alertas deste caso?': 'Resume the alerts for this case?',
  'Nenhum alerta novo sai até a busca ser retomada.':
    'No new alert goes out until the search is resumed.',
  'Os alertas voltam a seguir as regras de região e limite.':
    'Alerts go back to following the region and limit rules.',
  'Aceitar a sugestão para análise?': 'Accept the suggestion for review?',
  'Descartar a sugestão?': 'Discard the suggestion?',
  'Aceitar não confirma nada: a sugestão vira um item de análise da equipe.':
    'Accepting confirms nothing: the suggestion becomes an item for the team to review.',
  'A sugestão sai da fila.': 'The suggestion leaves the queue.',
  'Informe o número do caso.': 'Enter the case number.',
  'Não foi possível verificar o acesso.': 'Could not check access.',
  'Esta área é só para a equipe do Encontra-me.':
    'This area is only for the Encontra-me team.',
  'Dados de demonstração: nada aqui é um caso, relato ou decisão de verdade.':
    'Demo data: nothing here is a real case, report or decision.',
  'Sugestões da IA': 'AI suggestions',
  'A IA não confirma identidade nem faz reconhecimento facial. A compatibilidade é só uma indicação técnica.':
    'The AI does not confirm identity or do facial recognition. Compatibility is only a technical indication.',
  'Nenhuma sugestão aguardando revisão.': 'No suggestions awaiting review.',
  'Relatos: {ids}': 'Reports: {ids}',
  'Aceitar para análise': 'Accept for review',
  'Descartar': 'Discard',
  'Acompanhamento da busca': 'Search monitoring',
  'Não foi possível carregar o acompanhamento da busca.':
    'Could not load the search monitoring.',
  'Alcance atual · {km} km': 'Current reach · {km} km',
  'Alcance atual': 'Current reach',
  'Alertas enviados': 'Alerts sent',
  'Entregues: não informado': 'Delivered: not reported',
  'Alertas entregues': 'Alerts delivered',
  'Relatos recebidos': 'Reports received',
  'Alertas enviados ou entregues não são pessoas mobilizadas: são só avisos que chegaram aos aparelhos.':
    'Alerts sent or delivered are not people mobilized: they are only notices that reached devices.',
  'Alertas pausados': 'Alerts paused',
  'Teia do caso': 'Case web',
  'Linha contínua: validada por uma pessoa. Tracejada: sugerida ou aguardando análise.':
    'Solid line: validated by a person. Dashed: suggested or awaiting review.',
  'Regiões com mais atividade': 'Most active regions',
  '{region}: {count} relatos': '{region}: {count} reports',
  'Últimas atualizações': 'Latest updates',
  'Ampliar a busca': 'Expand the search',
  'A busca já está no alcance máximo.': 'The search is already at maximum reach.',
  'Novo alcance': 'New reach',
  'Retomar os alertas': 'Resume alerts',
  'Pausar os alertas': 'Pause alerts',
  'Relatos para análise': 'Reports to review',
  'Nenhum relato aguardando análise.': 'No reports awaiting review.',
  'Relato nº {id}': 'Report #{id}',
  'Roupas: {value}': 'Clothes: {value}',
  'Direção: {value}': 'Direction: {value}',
  'Situação do caso': 'Case status',
  'Situação atual: {status}': 'Current status: {status}',
  'Caso encerrado: a situação não muda mais.': 'Case closed: the status no longer changes.',
  'Mudar para {status}': 'Change to {status}',
  'Justificativa da decisão': 'Reason for the decision',
  'Ex.: família confirmou por telefone que a informação está correta.':
    'E.g., the family confirmed by phone that the information is correct.',
  'Escreva a justificativa antes de decidir.': 'Write the reason before deciding.',
  'Painel da equipe': 'Team panel',
  'Denúncias, relatos e acompanhamento das buscas.':
    'Reports, sightings and search monitoring.',
  'Cadastro de caso': 'Case registration',
  'Mensagem do grupo de apoio': 'Support group message',
  'Aviso de segurança': 'Safety note',
  'Outro conteúdo': 'Other content',
  'Golpe': 'Scam',
  'Informação falsa': 'False information',
  'Abuso ou ofensa': 'Abuse or offense',
  'Outro motivo': 'Other reason',
  'Cidades vizinhas': 'Neighboring cities',
  'Outros países': 'Other countries',
  'Sugerida pela IA': 'Suggested by the AI',
  'Validada por pessoa': 'Validated by a person',
  'Descartada': 'Discarded',
  'Ponto inicial': 'Starting point',
  'Região alcançada': 'Region reached',
  'Informação recebida': 'Information received',
  'Voluntário': 'Volunteer',
  'Instituição': 'Institution',
  'Relatos que podem estar ligados': 'Reports that may be related',
  'Possível cadastro duplicado': 'Possible duplicate registration',
  'Informações que se contradizem': 'Contradicting information',
  'Nova região de interesse': 'New region of interest',
  'Indicação fraca': 'Weak indication',
  'Indicação moderada': 'Moderate indication',
  'Indicação forte': 'Strong indication',
  'Denúncias abertas': 'Open reports',
  'Não foi possível carregar as denúncias.': 'Could not load the reports.',
  'Nenhuma denúncia aberta.': 'No open reports.',
  'nº {id}': '#{id}',
  'Ver o caso': 'See the case',
  'Toda decisão pede uma justificativa, que vai junto com a decisão. Nenhuma sugestão da IA muda um caso sozinha.':
    'Every decision needs a reason, sent along with it. No AI suggestion changes a case on its own.',
  'Fila de trabalho': 'Work queue',
  'Abrir um caso': 'Open a case',
  'Situação, relatos, acompanhamento da busca e sugestões da IA de um caso.':
    'A case\'s status, reports, search monitoring and AI suggestions.',
  'Número do caso': 'Case number',
  'Abrir caso': 'Open case',
  // evolução · etapas 5 a 8 (rede de busca, Quero ajudar, crianças, Central de Apoio)
  'Proteja a criança': 'Protect the child',
  'Não cite escola, endereço de casa, condomínio ou rotina. Use referências gerais, como o bairro ou uma praça. Revise: {fields}.':
    'Do not mention school, home address, building complex or routine. Use general references, like the neighborhood or a square. Review: {fields}.',
  'Proteção reforçada: não informe escola, endereço de casa, condomínio ou rotina da criança. Use referências gerais, como o bairro ou uma praça.':
    'Extra protection: do not give the child\'s school, home address, building complex or routine. Use general references, like the neighborhood or a square.',
  'Nas primeiras horas': 'In the first hours',
  'Não espere: não existe prazo mínimo para comunicar um desaparecimento. A lei trata a busca como urgente.':
    'Do not wait: there is no minimum time to report a disappearance. The law treats the search as urgent.',
  'Se houver risco imediato, ligue 190.': 'If there is immediate danger, call 190.',
  'Registre o boletim de ocorrência na delegacia mais próxima ou na delegacia on-line, se o seu estado oferecer.':
    'File a police report at the nearest police station or online, if your state offers it.',
  'Para crianças e adolescentes, a investigação deve começar imediatamente.':
    'For children and teenagers, the investigation must start immediately.',
  'Avise pessoas próximas: família, amigos e conhecidos.':
    'Tell people close to you: family, friends and acquaintances.',
  'Procure em hospitais e serviços de acolhimento da região.':
    'Check hospitals and shelters in the area.',
  'Como registrar o boletim de ocorrência': 'How to file a police report',
  'Leve um documento seu e, se tiver, um documento da pessoa.':
    'Bring your ID and, if you have it, the person\'s ID.',
  'Leve uma foto recente e nítida.': 'Bring a recent, clear photo.',
  'Informe o último local e o horário em que a pessoa foi vista.':
    'Say the last place and time the person was seen.',
  'Conte as roupas, as características e qualquer condição de saúde (isso é para a polícia, não para publicar).':
    'Describe the clothes, features and any health condition (this is for the police, not for publishing).',
  'Guarde o número do boletim: ele é pedido no cadastro do Encontra-me.':
    'Keep the report number: it is requested in the Encontra-me registration.',
  'Cuidado com golpes': 'Beware of scams',
  'Ninguém cobra para encontrar uma pessoa. Desconfie de pedidos de dinheiro.':
    'Nobody charges to find a person. Be wary of requests for money.',
  'Não pague nenhum "resgate" sem falar com a polícia.':
    'Do not pay any "ransom" without talking to the police.',
  'Não publique seu endereço nem documentos nas redes.':
    'Do not post your address or documents on social media.',
  'Divulgue só o cartaz e o link oficiais do caso.':
    'Share only the case\'s official poster and link.',
  'Quando a pessoa for encontrada': 'When the person is found',
  'Avise a polícia para atualizar o boletim de ocorrência.':
    'Tell the police so they update the report.',
  'Peça o encerramento do caso no Encontra-me, em "Pedir correção ou atualização", na página do caso.':
    'Ask to close the case in Encontra-me, under "Request a correction or update" on the case page.',
  'Peça para apagarem cartazes e publicações antigas.':
    'Ask people to delete old posters and posts.',
  'A privacidade da pessoa encontrada vem primeiro: não divulgue onde ela está nem o que aconteceu.':
    'The found person\'s privacy comes first: do not share where they are or what happened.',
  'Foto recente e nítida': 'Recent, clear photo',
  'Roupas que a pessoa usava': 'Clothes the person was wearing',
  'Altura, cabelo, olhos e sinais': 'Height, hair, eyes and marks',
  'Último local e horário em que foi vista': 'Last place and time seen',
  'Celular e redes sociais da pessoa': 'The person\'s phone and social media',
  'Lugares que ela costuma frequentar': 'Places they usually go',
  'Amigos e contatos próximos': 'Friends and close contacts',
  'Condições de saúde e remédios (só para a polícia)':
    'Health conditions and medication (for the police only)',
  'Distância dos avisos de casos perto': 'Distance for nearby case alerts',
  'Quero ajudar': 'I want to help',
  'Central de Apoio às Famílias': 'Family Support Center',
  'Criança ou adolescente: prioridade': 'Child or teenager: priority',
  'Se você vir esta criança ou adolescente, ligue 190 e depois avise pelo app.':
    'If you see this child or teenager, call 190 and then report it in the app.',
  'Sugerir onde divulgar': 'Suggest where to share',
  'O envio não foi confirmado. Tente de novo em alguns instantes.':
    'Sending was not confirmed. Try again in a few moments.',
  'Cadastro de voluntário recebido. Modo de demonstração: nada foi enviado de verdade.':
    'Volunteer registration received. Demo mode: nothing was actually sent.',
  'Cadastro de voluntário recebido. Obrigado por ajudar!':
    'Volunteer registration received. Thank you for helping!',
  'Sair do voluntariado?': 'Leave volunteering?',
  'Você deixa de receber pedidos e alertas de voluntariado.':
    'You will stop receiving volunteering requests and alerts.',
  'Você saiu do voluntariado.': 'You left volunteering.',
  'Compartilhar cartazes oficiais': 'Share official posters',
  'Divulgar campanhas autorizadas': 'Share authorized campaigns',
  'Informar avistamentos': 'Report sightings',
  'Receber alertas da minha região': 'Receive alerts for my area',
  'Ajudar a distribuir informações': 'Help distribute information',
  'Participar de ações de apoio autorizadas': 'Take part in authorized support actions',
  'Sugerir regiões e conexões relevantes': 'Suggest relevant regions and connections',
  'Cadastro de voluntário': 'Volunteer registration',
  'Para se cadastrar como voluntário, entre na sua conta.':
    'To register as a volunteer, sign in to your account.',
  'Seu cadastro de voluntário': 'Your volunteer registration',
  'Quero me cadastrar': 'I want to sign up',
  'Cidade ou bairro onde pode ajudar': 'City or neighborhood where you can help',
  'Ex.: Contagem': 'E.g., Contagem',
  'Informe a cidade ou o bairro.': 'Enter the city or neighborhood.',
  'Como você quer ajudar?': 'How do you want to help?',
  'Escolha pelo menos uma forma de ajudar.': 'Choose at least one way to help.',
  'Quando você costuma ter tempo (opcional)': 'When you usually have time (optional)',
  'Ex.: fins de semana': 'E.g., weekends',
  'Avisos': 'Notices',
  'Receber pedidos de ajuda da minha região': 'Receive help requests for my area',
  'Confirme que vai seguir as orientações.': 'Confirm that you will follow the guidelines.',
  'Li e vou seguir as orientações de segurança':
    'I have read and will follow the safety guidelines',
  'Salvar alterações': 'Save changes',
  'Sair do voluntariado': 'Leave volunteering',
  'Nunca faça buscas sozinho em lugares perigosos.': 'Never search alone in dangerous places.',
  'Não entre em propriedades nem aborde pessoas.':
    'Do not enter properties or approach people.',
  'Não entre em confronto. Se houver risco, ligue 190.':
    'Do not get into confrontations. If there is danger, call 190.',
  'Não compartilhe dados das famílias nem de quem enviou informações.':
    'Do not share the families\' data or that of people who sent information.',
  'Não existe ranking: toda ajuda conta igual.':
    'There is no ranking: all help counts the same.',
  'Antes de ajudar': 'Before helping',
  'Sugestão recebida. Modo de demonstração: nada foi enviado de verdade.':
    'Suggestion received. Demo mode: nothing was actually sent.',
  'Sugestão recebida. A equipe analisa antes de ampliar a divulgação.':
    'Suggestion received. The team reviews it before expanding the outreach.',
  'Um passo de cada vez. Aqui está o que fazer, o que reunir e onde encontrar apoio.':
    'One step at a time. Here is what to do, what to gather and where to find support.',
  'O que reunir': 'What to gather',
  'As marcações ficam salvas só neste aparelho.':
    'Your checkmarks are saved only on this device.',
  'Cuide de você': 'Take care of yourself',
  'Você não precisa passar por isso sozinho. A Sofia conversa a qualquer hora (ela não substitui profissionais), e o grupo de apoio reúne pessoas que passam pela mesma situação.':
    'You don\'t have to go through this alone. Sofia talks at any time (she does not replace professionals), and the support group brings together people going through the same situation.',
  'Ligar para o CVV (188)': 'Call CVV (188)',
  'O CVV atende 24 horas, de graça, para apoio emocional.':
    'CVV answers 24 hours a day, free of charge, for emotional support.',
  'Conhece um lugar onde vale divulgar este caso? Conte qual e por quê. A equipe analisa antes de ampliar a divulgação.':
    'Know a place where this case is worth sharing? Tell us where and why. The team reviews it before expanding the outreach.',
  'Cidade ou bairro': 'City or neighborhood',
  'Ex.: Betim': 'E.g., Betim',
  'Por que essa região?': 'Why this region?',
  'Ex.: ela tem parentes lá e costumava visitar.':
    'E.g., she has relatives there and used to visit.',
  'Não informe endereço de casa nem dados de outras pessoas.':
    'Do not give a home address or other people\'s data.',
  'Enviar sugestão': 'Send suggestion',
  'Você pode ajudar a divulgar casos e a passar informações para a equipe, com segurança e sem se expor.':
    'You can help share cases and pass information to the team, safely and without exposing yourself.',
  'Como posso ajudar como voluntário?':
    'How can I help as a volunteer?',
  'No menu, toque em "Quero ajudar". Leia as orientações de segurança, informe a cidade ou o bairro e escolha como quer ajudar, como compartilhar cartazes oficiais ou receber alertas da sua região. Voluntários nunca fazem buscas sozinhos, não abordam pessoas e não recebem dados das famílias. Não existe ranking.':
    'In the menu, tap "I want to help". Read the safety guidelines, enter your city or neighborhood and choose how you want to help, such as sharing official posters or receiving alerts for your area. Volunteers never search alone, do not approach people and do not receive the families\' data. There is no ranking.',
  'voluntário voluntariado ajudar colaborar':
    'volunteer volunteering help collaborate',
  'Alguém da minha família desapareceu. O que eu faço?':
    'Someone in my family is missing. What do I do?',
  'Não espere: não existe prazo mínimo para comunicar um desaparecimento. Se houver risco imediato, ligue 190 e registre o boletim de ocorrência. No menu, a "Central de Apoio às Famílias" mostra o passo a passo, o que reunir, como evitar golpes e onde encontrar apoio.':
    'Do not wait: there is no minimum time to report a disappearance. If there is immediate danger, call 190 and file a police report. In the menu, the "Family Support Center" shows the steps, what to gather, how to avoid scams and where to find support.',
  'família desapareceu primeiros passos boletim apoio':
    'family missing first steps report support',
  // Evolução — Encontra-me Vision
  'O que é o Encontra-me Vision (rede de câmeras)?':
    'What is Encontra-me Vision (camera network)?',
  'É uma rede de câmeras participantes: moradores, comércios, condomínios e instituições cadastram suas câmeras para ajudar nas buscas. No menu, "Rede de câmeras" mostra só as regiões com mais ou menos cobertura — ninguém assiste a gravações nem vê onde ficam as câmeras. Quem tem câmera pode cadastrá-la e decide cada pedido de preservação de imagens, podendo pausar ou sair quando quiser. As gravações só são analisadas por autoridades habilitadas, com justificativa e registro. A análise compara roupas e acessórios, nunca o rosto, e semelhança não confirma que a pessoa foi encontrada.':
    'It is a network of participating cameras: residents, shops, condominiums and institutions register their cameras to help with searches. In the menu, "Camera network" only shows regions with more or less coverage — nobody watches recordings or sees where the cameras are. Camera owners can register them and decide on each image preservation request, and can pause or leave whenever they want. Recordings are only analyzed by authorized authorities, with a justification and a record. The analysis compares clothes and accessories, never the face, and similarity does not confirm that the person was found.',
  'câmera câmeras vision rede gravação imagens preservação':
    'camera cameras vision network recording images preservation',
  'Rede de câmeras (Encontra-me Vision)': 'Camera network (Encontra-me Vision)',
  'Câmera cadastrada': 'Camera registered',
  'Alterações salvas': 'Changes saved',
  'A câmera fica "Aguardando verificação" até a equipe conferir os dados. Ela só participa depois disso.':
    'The camera stays "Awaiting verification" until the team checks the details. It only takes part after that.',
  'Pausar a participação?': 'Pause participation?',
  'A câmera deixa de aparecer nas buscas até você pedir para voltar.':
    'The camera stops appearing in searches until you ask to come back.',
  'Pausar': 'Pause',
  'Encerrar a participação?': 'End participation?',
  'A câmera sai da rede. Os pedidos já registrados continuam no histórico.':
    'The camera leaves the network. Requests already recorded remain in the history.',
  'Encerrar': 'End',
  'Pedir para voltar?': 'Ask to come back?',
  'A câmera passa de novo pela verificação da equipe antes de participar.':
    'The camera goes through the team verification again before taking part.',
  'Pedir para voltar': 'Ask to come back',
  'Pedido {id} registrado no modo de demonstração (nada foi enviado de verdade). Na versão real, a equipe confere a instituição e a pessoa antes de liberar.':
    'Request {id} recorded in demo mode (nothing was actually sent). In the real version, the team checks the institution and the person before granting access.',
  'Pedido {id} recebido. A equipe confere a instituição e a pessoa antes de liberar; a habilitação não é automática.':
    'Request {id} received. The team checks the institution and the person before granting access; enablement is not automatic.',
  'Use o formato dd/mm/aaaa e hh:mm.': 'Use the format dd/mm/yyyy and hh:mm.',
  'Resumo': 'Summary',
  'Câmeras': 'Cameras',
  'Preservação': 'Preservation',
  'Correspondências': 'Matches',
  'Trajeto': 'Route',
  'Outras fontes': 'Other sources',
  'Histórico': 'History',
  'Escreva a justificativa (pelo menos 15 letras).':
    'Write the justification (at least 15 letters).',
  'Intervalo inválido': 'Invalid time range',
  'Confira a data e o horário do último local conhecido.':
    'Check the date and time of the last known location.',
  'Pedido de preservação de imagens': 'Image preservation request',
  'Assista ao trecho antes': 'Watch the clip first',
  'Só dá para confirmar uma correspondência depois de abrir o trecho de vídeo.':
    'A match can only be confirmed after opening the video clip.',
  'Aceitar preservar as gravações?': 'Agree to preserve the recordings?',
  'Recusar o pedido?': 'Decline the request?',
  'Você se compromete a não apagar as gravações desse intervalo. A entrega das imagens é combinada depois, com registro.':
    'You commit to not deleting the recordings from that period. Handing over the images is arranged later, with a record.',
  'A recusa fica registrada. Se houver ordem judicial, ela chega por canal oficial, separado deste pedido.':
    'The refusal is recorded. If there is a court order, it arrives through an official channel, separate from this request.',
  'Aceitar': 'Accept',
  'Recusar': 'Decline',
  'Verificada: passou a participar': 'Verified: started taking part',
  'Participação pausada': 'Participation paused',
  'Participação encerrada': 'Participation ended',
  'Pediu para voltar a participar': 'Asked to take part again',
  'Dados atualizados': 'Details updated',
  'Pedido de preservação recebido': 'Preservation request received',
  'Imagens fornecidas': 'Images provided',
  'Nunca escreva aqui senha, usuário, IP ou endereço de acesso da câmera. Se um dia for preciso conectar o equipamento, isso será combinado com você, por um canal próprio.':
    'Never write the camera\'s password, username, IP or access address here. If the equipment ever needs to be connected, this will be arranged with you through a separate channel.',
  'Nome da câmera': 'Camera name',
  'Ex.: Entrada da loja': 'E.g., Shop entrance',
  'Tipo de local': 'Type of place',
  'Bairro ou região': 'Neighborhood or region',
  'O que a câmera mostra': 'What the camera shows',
  'Ex.: calçada em frente à loja e parte da rua':
    'E.g., sidewalk in front of the shop and part of the street',
  'Só a região aparece para a comunidade. O nome, o que a câmera mostra e a posição ficam restritos a você e às autoridades habilitadas.':
    'Only the region is shown to the community. The name, what the camera shows and its position are restricted to you and authorized authorities.',
  'Equipamento (opcional)': 'Equipment (optional)',
  'Ex.: câmera fixa com gravador': 'E.g., fixed camera with recorder',
  'Posição da câmera (opcional)': 'Camera position (optional)',
  'Posição salva. Ela não aparece para a comunidade.':
    'Position saved. It is not shown to the community.',
  'Use a localização do aparelho só se você estiver no local da câmera.':
    'Only use the device\'s location if you are where the camera is.',
  'Atualizar posição': 'Update position',
  'Usar a localização deste aparelho': 'Use this device\'s location',
  'Remover posição': 'Remove position',
  'Horário em que grava (deixe em branco se grava o dia todo)':
    'Recording hours (leave blank if it records all day)',
  'Das': 'From',
  'Até': 'Until',
  'Por quantos dias as gravações ficam guardadas': 'How many days recordings are kept',
  'Muitos equipamentos apagam as gravações sozinhos depois de alguns dias. Esse prazo ajuda a pedir a preservação a tempo.':
    'Many devices delete recordings on their own after a few days. This period helps request preservation in time.',
  'Como as imagens podem ser entregues': 'How the images can be delivered',
  'Quando você aceita fornecer gravações': 'When you agree to provide recordings',
  'Declaração do responsável': 'Owner\'s statement',
  'Sou responsável por esta câmera, ela não filma o interior da casa de outras pessoas, e entendo que participar não libera as imagens: cada pedido passa por mim ou por procedimento legal.':
    'I am responsible for this camera, it does not film the inside of other people\'s homes, and I understand that taking part does not release the images: each request goes through me or through a legal procedure.',
  'Cadastrar câmera': 'Register camera',
  'Participação': 'Participation',
  'Encerrar participação': 'End participation',
  'A equipe técnica cuida do funcionamento do sistema e não tem acesso a operações, gravações ou dados dos casos. Um acesso excepcional precisa de autorização, justificativa e registro.':
    'The technical team looks after how the system runs and has no access to operations, recordings or case data. Exceptional access needs authorization, a justification and a record.',
  'Esta área é só para autoridades e profissionais habilitados. Cada acesso é individual, limitado à função e registrado.':
    'This area is only for authorized authorities and professionals. Each access is individual, limited to the role and recorded.',
  'Seu pedido de habilitação {id} está em análise desde {date}. A equipe confere a instituição e a pessoa antes de liberar.':
    'Your enablement request {id} has been under review since {date}. The team checks the institution and the person before granting access.',
  'Pedir habilitação institucional': 'Request institutional access',
  'Use os dados da sua instituição. A equipe confirma por canal oficial antes de liberar qualquer acesso.':
    'Use your institution\'s details. The team confirms through an official channel before granting any access.',
  'Instituição ou órgão': 'Institution or agency',
  'Informe a instituição.': 'Enter the institution.',
  'Cargo ou função': 'Position or role',
  'Informe o cargo.': 'Enter the position.',
  'Matrícula ou identificação funcional': 'Employee ID or official identification',
  'Informe a matrícula.': 'Enter the employee ID.',
  'E-mail institucional': 'Institutional email',
  'Para que você precisa do acesso': 'Why you need access',
  'Explique em pelo menos 20 letras.': 'Explain in at least 20 letters.',
  'Enviar pedido de habilitação': 'Send access request',
  'Operações de busca': 'Search operations',
  'Abrir operação de busca': 'Open search operation',
  'Não foi possível carregar as operações.': 'Could not load the operations.',
  'Nenhuma operação aberta.': 'No open operations.',
  'Último local conhecido: {place}': 'Last known location: {place}',
  'Em {date} · raio de {radius}': 'On {date} · radius of {radius}',
  'Aberta': 'Open',
  'Encerrada': 'Closed',
  '{count} pedidos em andamento': '{count} requests in progress',
  '{count} correspondências para revisar': '{count} matches to review',
  'Sua função': 'Your role',
  'A liberação de funções para outras pessoas é feita pela equipe, com registro (gerenciamento de permissões).':
    'Roles for other people are granted by the team, with a record (permission management).',
  'Controle': 'Control',
  'Auditoria de acessos e decisões': 'Audit of access and decisions',
  'Gerenciar permissões da equipe': 'Manage team permissions',
  'Integrações institucionais': 'Institutional integrations',
  'Nenhuma integração real está ligada. Cada uma depende de convênio, autorização do responsável e avaliação técnica e jurídica.':
    'No real integration is turned on. Each one depends on an agreement, the owner\'s authorization and a technical and legal assessment.',
  'Câmeras IP e RTSP autorizadas': 'Authorized IP and RTSP cameras',
  'Sistemas de videomonitoramento': 'Video monitoring systems',
  'Armazenamento de gravações': 'Recording storage',
  'Análise visual por IA (sem reconhecimento facial)':
    'AI visual analysis (no facial recognition)',
  'Sistemas de órgãos públicos': 'Public agency systems',
  'Possíveis correspondências': 'Possible matches',
  'A IA compara só roupa, mochila, acessórios, direção e horário. Semelhança não é identificação: ninguém é dado como encontrado por uma correspondência.':
    'The AI only compares clothes, backpack, accessories, direction and time. Similarity is not identification: nobody is considered found because of a match.',
  'Reconhecimento facial e outras análises biométricas: desligados.':
    'Facial recognition and other biometric analyses: turned off.',
  'Nenhuma correspondência até agora.': 'No matches so far.',
  'Características compatíveis:': 'Compatible features:',
  'Por que a IA apontou: {text}': 'Why the AI pointed it out: {text}',
  'Limitações:': 'Limitations:',
  'Sugestão inicial da IA: {value}': 'Initial AI suggestion: {value}',
  'Sem sugestão da IA.': 'No AI suggestion.',
  'Revisado por {name} em {date}: {note}': 'Reviewed by {name} on {date}: {note}',
  'Ver o trecho (fica registrado)': 'View the clip (recorded)',
  'Trajeto possível': 'Possible route',
  'O trajeto usa só o último local conhecido e correspondências confirmadas ou prováveis. Sem evidência suficiente, o app não desenha caminho.':
    'The route only uses the last known location and confirmed or probable matches. Without enough evidence, the app does not draw a path.',
  'Falta o último local conhecido para montar um trajeto.':
    'The last known location is missing to build a route.',
  'Evidências insuficientes para indicar um trajeto. Continue pedindo preservação e revisando as correspondências.':
    'Not enough evidence to indicate a route. Keep requesting preservation and reviewing matches.',
  'Mapa do trajeto possível com {count} pontos.':
    'Map of the possible route with {count} points.',
  'Direção geral provável: {direction} · {distance} percorridos entre os pontos.':
    'Likely overall direction: {direction} · {distance} covered between the points.',
  'Sem direção geral definida.': 'No overall direction defined.',
  '↓ {distance} em {minutes} min': '↓ {distance} in {minutes} min',
  'deslocamento improvável — revisar': 'unlikely movement — review',
  'Último local conhecido': 'Last known location',
  'Fora do trajeto': 'Off the route',
  'Registros inconclusivos ou anteriores ao último local conhecido. Ficam visíveis, mas não entram na linha.':
    'Inconclusive records or records from before the last known location. They stay visible but are not part of the line.',
  'Próximas câmeras a consultar (sugestão)': 'Next cameras to check (suggestion)',
  'na direção do deslocamento': 'in the direction of movement',
  'Informações de outras fontes': 'Information from other sources',
  'Moradores, comércios, voluntários e instituições. Cada informação tem origem, horário, confiabilidade e histórico de avaliação.':
    'Residents, shops, volunteers and institutions. Each piece of information has a source, time, reliability and review history.',
  'Nenhuma informação recebida.': 'No information received.',
  'Origem (restrita): {label}': 'Source (restricted): {label}',
  'Recebida em {date}': 'Received on {date}',
  'fato por volta de {time}': 'event around {time}',
  'Justificativa da próxima ação': 'Justification for the next action',
  'Ex.: conferir passagem logo após o último local conhecido.':
    'E.g., check passage right after the last known location.',
  'Data e horário: {date}': 'Date and time: {date}',
  'Descrição informada: {text}': 'Description given: {text}',
  'Escopo: {text}': 'Scope: {text}',
  'Justificativa: {text}': 'Justification: {text}',
  'Responsáveis: {names}': 'Responsible: {names}',
  'Raio da busca': 'Search radius',
  'Câmeras no raio': 'Cameras in the radius',
  'Pedidos em andamento': 'Requests in progress',
  'Correspondências para revisar': 'Matches to review',
  'Reduzir o raio': 'Reduce the radius',
  'Ampliar o raio': 'Expand the radius',
  'Há {count} câmeras participantes fora do raio atual.':
    'There are {count} participating cameras outside the current radius.',
  'Câmera desligada, sem gravação ou fora do raio não prova que a pessoa não passou por ali.':
    'A camera that was off, has no recording or is outside the radius does not prove the person did not pass by.',
  'Câmeras participantes no raio': 'Participating cameras in the radius',
  'Mapa com o último local conhecido e {count} câmeras no raio.':
    'Map with the last known location and {count} cameras in the radius.',
  'Ordem de prioridade: primeiro as gravações que vão ser apagadas antes, depois as mais perto.':
    'Priority order: first the recordings that will be deleted soonest, then the closest ones.',
  'Nenhuma câmera participante dentro do raio.': 'No participating camera inside the radius.',
  'a {distance} do último local': '{distance} from the last location',
  'Tempo até o prazo de guarda acabar: {left}': 'Time until the retention period ends: {left}',
  'Responsável: {name}': 'Owner: {name}',
  'O que mostra: {text}': 'What it shows: {text}',
  'Preparar pedido de preservação': 'Prepare preservation request',
  'Pedidos de preservação de imagens': 'Image preservation requests',
  'O app prepara o texto do pedido; quem envia é a equipe, por e-mail ou ofício, e depois registra aqui. Nada é enviado automaticamente, e o responsável não é obrigado a fornecer imagens sem procedimento legal.':
    'The app prepares the request text; the team sends it, by email or official letter, and then records it here. Nothing is sent automatically, and the owner is not required to provide images without a legal procedure.',
  'Nenhum pedido ainda.': 'No requests yet.',
  'Intervalo: {from} até {to}': 'Time range: {from} to {to}',
  'Prazo de guarda do equipamento: {date}': 'Equipment retention period: {date}',
  'Compartilhar o texto do pedido': 'Share the request text',
  'Histórico da operação': 'Operation history',
  'Auditoria desta operação': 'Audit of this operation',
  'Só a coordenação e a auditoria veem quem acessou o quê.':
    'Only coordination and audit see who accessed what.',
  'Carregando…': 'Loading…',
  'Nenhum registro.': 'No records.',
  'Permitido': 'Allowed',
  'Negado': 'Denied',
  '{value} m': '{value} m',
  '{value} km': '{value} km',
  'Mapa esquemático: posições aproximadas, sem ruas.':
    'Schematic map: approximate positions, no streets.',
  'Trecho liberado até {time}. O acesso fica registrado.':
    'Clip available until {time}. Access is recorded.',
  'Abrir o trecho': 'Open the clip',
  'Quadro sintético de demonstração, sem gravação real.':
    'Synthetic demo frame, no real recording.',
  'SINTÉTICO': 'SYNTHETIC',
  'Aberto por {name} em {when}': 'Opened by {name} on {when}',
  'Material sintético de demonstração: nenhuma gravação real.':
    'Synthetic demo material: no real recording.',
  'Acesso liberado até {time} e registrado na auditoria.':
    'Access granted until {time} and recorded in the audit.',
  'Demonstração: ver o Vision como': 'Demo: view Vision as',
  'Perfis fictícios. Na versão real, a função vem da conta e a habilitação institucional é verificada pela equipe.':
    'Fictitious profiles. In the real version, the role comes from the account and institutional access is verified by the team.',
  'Cobertura de câmeras participantes': 'Participating camera coverage',
  'Regiões onde moradores, comércios e instituições cadastraram câmeras para ajudar nas buscas.':
    'Regions where residents, shops and institutions registered cameras to help with searches.',
  'Aqui ninguém assiste a gravações nem vê onde ficam as câmeras. As imagens só são usadas por autoridades habilitadas, com pedido registrado.':
    'Here nobody watches recordings or sees where the cameras are. Images are only used by authorized authorities, with a recorded request.',
  'Não foi possível carregar a cobertura.': 'Could not load the coverage.',
  'Ainda não há câmeras participantes.': 'There are no participating cameras yet.',
  'Pouca cobertura não quer dizer que ninguém viu nada. Se você souber de algo, conte pelo caso da pessoa.':
    'Low coverage does not mean nobody saw anything. If you know something, tell us through the person\'s case.',
  'Como participar': 'How to take part',
  'Viu alguém desaparecido?': 'Did you see a missing person?',
  'Abra o caso da pessoa e toque em "Vi essa pessoa por perto".':
    'Open the person\'s case and tap "I saw this person nearby".',
  'Tenho câmera e quero ajudar': 'I have a camera and want to help',
  'Cadastre sua câmera. Você decide cada pedido e pode sair quando quiser.':
    'Register your camera. You decide on each request and can leave whenever you want.',
  'Pedidos de preservação recebidos': 'Preservation requests received',
  'Autoridades e profissionais': 'Authorities and professionals',
  'O acesso institucional é individual, verificado pela equipe e registrado. Dizer que é autoridade não libera nada.':
    'Institutional access is individual, verified by the team and recorded. Saying you are an authority does not unlock anything.',
  'Ambiente institucional': 'Institutional area',
  'Operações de busca, preservação de imagens e trajetos.':
    'Search operations, image preservation and routes.',
  'Só para autoridades e profissionais habilitados.':
    'Only for authorized authorities and professionals.',
  'Saúde técnica do Vision': 'Vision technical health',
  'A equipe técnica vê o funcionamento do sistema, nunca operações ou gravações.':
    'The technical team sees how the system is running, never operations or recordings.',
  'Como o Encontra-me Vision funciona': 'How Encontra-me Vision works',
  'menos de 1 hora': 'less than 1 hour',
  '{hours} h': '{hours} h',
  '{days} d': '{days} d',
  '{days} d e {hours} h': '{days} d and {hours} h',
  'Sua função não permite esta ação. A tentativa ficou registrada na auditoria.':
    'Your role does not allow this action. The attempt was recorded in the audit.',
  'Esta câmera não é da sua conta.': 'This camera does not belong to your account.',
  'Este passo não é possível na situação atual.':
    'This step is not possible in the current situation.',
  'Confira os dados e tente de novo.': 'Check the details and try again.',
  'Não foi possível concluir agora. Tente de novo em alguns instantes.':
    'Could not finish right now. Try again in a few moments.',
  'Câmera da prefeitura': 'City hall camera',
  'Câmera de trânsito': 'Traffic camera',
  'Câmera pública oficial': 'Official public camera',
  'Comércio ou loja': 'Business or shop',
  'Casa': 'Home',
  'Condomínio': 'Condominium',
  'Empresa de segurança': 'Security company',
  'Sistema de órgão público': 'Public agency system',
  'Envio do arquivo pelo responsável': 'File sent by the owner',
  'Câmera IP (RTSP), quando permitido': 'IP camera (RTSP), when allowed',
  'Sistema de videomonitoramento': 'Video monitoring system',
  'Gravação na nuvem do fabricante': 'Manufacturer\'s cloud recording',
  'Gravador no local (DVR/NVR)': 'On-site recorder (DVR/NVR)',
  'Aguardando verificação': 'Awaiting verification',
  'Participando': 'Taking part',
  'Pausada pelo responsável': 'Paused by the owner',
  'Analiso cada pedido de preservação': 'I review each preservation request',
  'Só com pedido formal de autoridade': 'Only with a formal request from an authority',
  'Só com ordem judicial': 'Only with a court order',
  'Maior cobertura': 'More coverage',
  'Cobertura média': 'Medium coverage',
  'Pouca cobertura': 'Little coverage',
  'Responsável por câmera': 'Camera owner',
  'Agente institucional': 'Institutional agent',
  'Coordenação institucional': 'Institutional coordination',
  'Auditoria': 'Audit',
  'Equipe técnica (Nexora Prism)': 'Technical team (Nexora Prism)',
  'Ver a cobertura por região': 'View coverage by region',
  'Cadastrar e gerenciar as próprias câmeras': 'Register and manage your own cameras',
  'Responder pedidos de preservação': 'Answer preservation requests',
  'Ver operações de busca': 'View search operations',
  'Ampliar ou reduzir o raio': 'Expand or reduce the radius',
  'Pedir preservação de imagens': 'Request image preservation',
  'Assistir a trechos autorizados': 'Watch authorized clips',
  'Confirmar ou descartar correspondências': 'Confirm or discard matches',
  'Avaliar a confiabilidade das informações': 'Rate the reliability of information',
  'Ver a auditoria': 'View the audit',
  'Ver a saúde técnica do sistema': 'View the system\'s technical health',
  'Gravação dentro do prazo': 'Recording within the retention period',
  'Prazo acabando — peça a preservação já': 'Period ending — request preservation now',
  'Pode já ter sido apagada': 'May already have been deleted',
  'Não grava nesse horário': 'Does not record at that time',
  'Não guarda gravações': 'Does not keep recordings',
  'Preparado, ainda não enviado': 'Prepared, not sent yet',
  'Enviado, aguardando resposta': 'Sent, awaiting reply',
  'Responsável aceitou preservar': 'Owner agreed to preserve',
  'Responsável recusou': 'Owner declined',
  'Imagens recebidas': 'Images received',
  'Prazo vencido': 'Deadline passed',
  'Voltar para rascunho': 'Back to draft',
  'Registrar que foi enviado': 'Record that it was sent',
  'Aceitar preservar': 'Agree to preserve',
  'Registrar imagens recebidas': 'Record images received',
  'Marcar prazo vencido': 'Mark deadline passed',
  'Cancelar pedido': 'Cancel request',
  'Prazo de guarda já passou': 'Retention period has passed',
  'Menos de 24 horas': 'Less than 24 hours',
  'Menos de 3 dias': 'Less than 3 days',
  'Dentro do prazo': 'Within the period',
  'Confirmada por pessoa': 'Confirmed by a person',
  'Provável': 'Probable',
  'Inconclusiva': 'Inconclusive',
  'Alguém da equipe assistiu ao trecho e confirmou que é compatível com a descrição.':
    'Someone on the team watched the clip and confirmed it matches the description.',
  'A IA encontrou várias características compatíveis. Ainda precisa de revisão humana.':
    'The AI found several compatible features. It still needs human review.',
  'Poucas características compatíveis ou imagem ruim. Não serve para indicar trajeto.':
    'Few compatible features or poor image. Not usable to indicate a route.',
  'Alguém da equipe revisou e concluiu que não é a pessoa procurada.':
    'Someone on the team reviewed it and concluded it is not the person being searched for.',
  'Confiança alta': 'High confidence',
  'Confiança média': 'Medium confidence',
  'Confiança baixa': 'Low confidence',
  'Cor da roupa': 'Clothing color',
  'Tipo de roupa': 'Type of clothing',
  'Mochila': 'Backpack',
  'Bolsa': 'Bag',
  'Acessório': 'Accessory',
  'Direção': 'Direction',
  'Veículo': 'Vehicle',
  'Outra característica': 'Other feature',
  'Fato informado': 'Reported fact',
  'Confirmado por pessoa': 'Confirmed by a person',
  'Hipótese': 'Hypothesis',
  'Inconclusivo': 'Inconclusive',
  'norte': 'north',
  'nordeste': 'northeast',
  'leste': 'east',
  'sudeste': 'southeast',
  'sul': 'south',
  'sudoeste': 'southwest',
  'oeste': 'west',
  'noroeste': 'northwest',
  'Morador': 'Resident',
  'Comerciante': 'Shopkeeper',
  'Empresa': 'Company',
  'Sistema público participante': 'Participating public system',
  'Ainda não avaliada': 'Not rated yet',
  'Confiabilidade baixa': 'Low reliability',
  'Confiabilidade média': 'Medium reliability',
  'Confiabilidade alta': 'High reliability',
  'Dê um nome de 3 a 60 letras (ex.: "Entrada da loja").':
    'Give a name of 3 to 60 letters (e.g., "Shop entrance").',
  'Escolha o tipo de local.': 'Choose the type of place.',
  'Informe o bairro ou região.': 'Enter the neighborhood or region.',
  'Informe a cidade.': 'Enter the city.',
  'Conte em poucas palavras o que a câmera mostra.':
    'Say in a few words what the camera shows.',
  'Localização inválida. Tente usar a localização de novo.':
    'Invalid location. Try using the location again.',
  'Use o formato 08:00 nos dois horários, ou deixe os dois em branco.':
    'Use the 08:00 format in both times, or leave both blank.',
  'Informe de 1 a 90 dias.': 'Enter 1 to 90 days.',
  'Escolha como as imagens podem ser entregues.': 'Choose how the images can be delivered.',
  'Escolha em que condição você aceita fornecer gravações.':
    'Choose under which condition you agree to provide recordings.',
  'Marque a declaração para continuar.': 'Check the statement to continue.',
  'Não escreva senha, usuário, IP ou endereço de acesso da câmera.':
    'Do not write the camera\'s password, username, IP or access address.',
  'Informe a localização do último local conhecido.':
    'Enter the location of the last known place.',
  'Descreva o último local conhecido.': 'Describe the last known location.',
  'Informe data e horário.': 'Enter date and time.',
  'Escolha um raio.': 'Choose a radius.',
  'Descreva o escopo (pelo menos 10 letras).': 'Describe the scope (at least 10 letters).',
  'O Encontra-me Vision ainda não está disponível.':
    'Encontra-me Vision is not available yet.',
  'Dados de demonstração: câmeras, responsáveis e regiões são fictícios. Nenhuma câmera real está conectada.':
    'Demo data: cameras, owners and regions are fictitious. No real camera is connected.',
  'Uma rede de câmeras participantes que ajuda autoridades a reconstruir o caminho de uma pessoa desaparecida, sempre com autorização e registro.':
    'A network of participating cameras that helps authorities reconstruct a missing person\'s path, always with authorization and a record.',
  'Cada consulta, trecho aberto e decisão fica registrado com pessoa, função, horário e justificativa — inclusive as tentativas negadas. Na API real, o registro não pode ser alterado nem apagado pela tela.':
    'Every lookup, opened clip and decision is recorded with person, role, time and justification — including denied attempts. In the real API, the record cannot be changed or deleted from the screen.',
  'Registros': 'Records',
  'Tentativas negadas': 'Denied attempts',
  'Filtro': 'Filter',
  'Mostrar só as tentativas negadas': 'Show only denied attempts',
  'Não foi possível carregar a auditoria.': 'Could not load the audit.',
  'Sem permissão ou sem justificativa.': 'No permission or no justification.',
  'Semelhança visual não é prova. Nenhuma pessoa é dada como encontrada por uma correspondência, e o reconhecimento facial está desligado.':
    'Visual similarity is not proof. Nobody is considered found because of a match, and facial recognition is turned off.',
  'Nova operação de busca': 'New search operation',
  'Só a coordenação institucional abre operações de busca.':
    'Only institutional coordination opens search operations.',
  'Preencher com um exemplo fictício': 'Fill in with a fictitious example',
  'Toda operação tem caso, escopo, justificativa, responsáveis e histórico. A justificativa vai para a auditoria.':
    'Every operation has a case, scope, justification, people responsible and history. The justification goes to the audit.',
  'Latitude': 'Latitude',
  'Longitude': 'Longitude',
  'Raio inicial': 'Initial radius',
  'Descrição visual informada (roupas, mochila, acessórios)':
    'Visual description given (clothes, backpack, accessories)',
  'A análise usa só características não biométricas: roupa, mochila, acessórios, direção e horário.':
    'The analysis only uses non-biometric features: clothes, backpack, accessories, direction and time.',
  'Escopo': 'Scope',
  'Justificativa': 'Justification',
  'Abrir operação': 'Open operation',
  'Operação {id}': 'Operation {id}',
  'Esta área é só para autoridades e profissionais habilitados.':
    'This area is only for authorized authorities and professionals.',
  'Não foi possível carregar a operação.': 'Could not load the operation.',
  'Minha câmera': 'My camera',
  'Câmera não encontrada nesta conta.': 'Camera not found in this account.',
  'Minhas câmeras': 'My cameras',
  'Você continua no controle: cadastrar a câmera não libera imagens para ninguém. Cada pedido chega para você decidir, e você pode pausar ou sair quando quiser.':
    'You stay in control: registering the camera does not release images to anyone. Each request comes to you to decide, and you can pause or leave whenever you want.',
  'Cadastrar uma câmera': 'Register a camera',
  'Pedidos': 'Requests',
  '{count} aguardando': '{count} waiting',
  'Câmeras cadastradas': 'Registered cameras',
  'Não foi possível carregar suas câmeras.': 'Could not load your cameras.',
  'Nenhuma câmera cadastrada ainda.': 'No camera registered yet.',
  'Guarda gravações por {days} dias': 'Keeps recordings for {days} days',
  'Pedidos de preservação': 'Preservation requests',
  'Preservar é só não deixar o equipamento apagar as gravações daquele intervalo. Este pedido não obriga você a entregar imagens, e nada é enviado sem a sua decisão.':
    'Preserving just means not letting the equipment delete the recordings from that period. This request does not oblige you to hand over images, and nothing is sent without your decision.',
  'Não publique as imagens em redes sociais: isso pode atrapalhar a busca e expor pessoas inocentes.':
    'Do not post the images on social media: it can hinder the search and expose innocent people.',
  'Não foi possível carregar os pedidos.': 'Could not load the requests.',
  'Nenhum pedido recebido.': 'No requests received.',
  'Pedido {id}': 'Request {id}',
  'Gravações de {from} até {to}': 'Recordings from {from} to {to}',
  'Pelo prazo do seu equipamento, podem ser apagadas a partir de {date}.':
    'Based on your equipment\'s retention period, they may be deleted from {date}.',
  'Quem pede: {name} — {institution}': 'Requested by: {name} — {institution}',
  'Esconder o texto do pedido': 'Hide the request text',
  'Ler o texto completo do pedido': 'Read the full request text',
  'Ex.: gravações guardadas em um pendrive': 'E.g., recordings saved on a USB drive',
  'Histórico do pedido': 'Request history',
  // Evolução — Central de Inteligência
  'Posso enviar uma informação sem me expor?':
    'Can I send information without exposing myself?',
  'Sim. No menu ou na página do caso, toque em "Enviar informação confidencial". Sua identidade nunca aparece na área pública e fica guardada separada da informação; só pessoas autorizadas podem abri-la, e cada acesso fica registrado. Você pode escolher não ser contatado. Não é anonimato absoluto: o servidor guarda dados técnicos de acesso exigidos por lei, e a Justiça pode pedir esses dados. Em caso de risco agora, ligue 190.':
    'Yes. In the menu or on the case page, tap "Send confidential information". Your identity never appears in the public area and is stored separately from the information; only authorized people can open it, and each access is recorded. You can choose not to be contacted. It is not absolute anonymity: the server keeps technical access data required by law, and the courts can request that data. If there is a risk right now, call 190.',
  'confidencial denúncia anônimo sigilo testemunha pista':
    'confidential report anonymous secrecy witness tip',
  'Diga o que precisa acessar e por quê (pelo menos 15 letras).':
    'Say what you need to access and why (at least 15 letters).',
  'Pedido {id} registrado. O acesso só é liberado depois da aprovação de quem responde pelos dados, por tempo limitado e com registro.':
    'Request {id} recorded. Access is only granted after approval by whoever is responsible for the data, for a limited time and with a record.',
  'Cronologia': 'Chronology',
  'Pistas': 'Tips',
  'Arquivos': 'Files',
  'Mobilização': 'Mobilization',
  'Encerramento': 'Closure',
  'Confirme o segundo fator (autenticação em dois fatores) para fazer isto.':
    'Confirm the second factor (two-factor authentication) to do this.',
  'Preencha fundamento, referência do pedido, escopo e a data final (dd/mm/aaaa).':
    'Fill in the legal basis, request reference, scope and end date (dd/mm/yyyy).',
  'Encerrar o caso?': 'Close the case?',
  'Os alertas e a mobilização param, a página pública passa a mostrar só a situação, e os registros ficam preservados.':
    'Alerts and mobilization stop, the public page only shows the status, and records are preserved.',
  'Use o computador': 'Use a computer',
  'A geração do pacote funciona na versão web do app, num computador.':
    'Package generation works in the web version of the app, on a computer.',
  'Gerar o pacote?': 'Generate the package?',
  'A exportação fica registrada com finalidade, fundamento, destinatário e quem autorizou. Nada é enviado automaticamente: você entrega o arquivo pelo canal combinado.':
    'The export is recorded with purpose, legal basis, recipient and who authorized it. Nothing is sent automatically: you deliver the file through the agreed channel.',
  'Gerar': 'Generate',
  'Exportação não registrada': 'Export not recorded',
  'O registro não foi confirmado, por isso o pacote não foi entregue. Tente de novo.':
    'The record was not confirmed, so the package was not delivered. Try again.',
  'Não foi possível gerar o pacote': 'Could not generate the package',
  'Eu ({name})': 'Me ({name})',
  'Eu': 'Me',
  '{name} (demonstração)': '{name} (demo)',
  'Demonstração: ver a Central como': 'Demo: view the Center as',
  'Segundo fator confirmado (simulado)': 'Second factor confirmed (simulated)',
  'Perfis fictícios. Na versão real, a função vem da conta, a habilitação é verificada pela equipe e o segundo fator é pedido a cada sessão.':
    'Fictitious profiles. In the real version, the role comes from the account, access is verified by the team and the second factor is requested every session.',
  'Central de pistas': 'Tip center',
  'A identidade de quem enviou cada pista fica guardada em separado. Abrir exige justificativa, segundo fator e fica registrado. Ela nunca aparece na área pública.':
    'The identity of whoever sent each tip is stored separately. Opening it requires a justification and a second factor, and is recorded. It never appears in the public area.',
  'Organização automática': 'Automatic organization',
  'Regras do app cruzam horário, lugar e texto das pistas. São sugestões para análise humana: não confirmam identidade nem apontam suspeitos.':
    'App rules cross-check time, place and text of the tips. They are suggestions for human review: they do not confirm identity or point to suspects.',
  'Nenhuma relação encontrada.': 'No relationship found.',
  '{minutes} min de diferença': '{minutes} min apart',
  'Hipótese de deslocamento: {ids}': 'Movement hypothesis: {ids}',
  'Relato não verificado': 'Unverified report',
  'Aconteceu por volta de {date}': 'Happened around {date}',
  'Horário não informado': 'Time not given',
  'Identidade (sigilosa)': 'Identity (confidential)',
  'Sem nome informado': 'No name given',
  'Este acesso ficou registrado na auditoria. Não copie para outros sistemas.':
    'This access was recorded in the audit. Do not copy it to other systems.',
  'Quem enviou deixou contato. A identidade está guardada em separado.':
    'The sender left contact details. The identity is stored separately.',
  'Enviada sem identificação.': 'Sent without identification.',
  'Abrir identidade (fica registrado)': 'Open identity (recorded)',
  'Preservação de informações': 'Information preservation',
  'Com pedido formal e fundamento legal, os registros do caso ficam preservados: originais, origem, datas, histórico de alterações e quem consultou, exportou ou compartilhou.':
    'With a formal request and legal basis, the case records are preserved: originals, source, dates, change history and who viewed, exported or shared them.',
  'Nenhuma preservação registrada.': 'No preservation recorded.',
  'Ativa': 'Active',
  'Vencida': 'Expired',
  'Liberada': 'Released',
  'Pedida em {date} por {name}': 'Requested on {date} by {name}',
  'até {date}': 'until {date}',
  'Registrar preservação': 'Record preservation',
  'Fundamento': 'Legal basis',
  'Referência do pedido (ofício, processo)':
    'Request reference (official letter, case number)',
  'O que preservar': 'What to preserve',
  'Preservar até': 'Preserve until',
  'Mobilização geográfica': 'Geographic mobilization',
  'Alertas só para quem autorizou e está dentro de uma área ativa, no máximo {perDay} por dia e com pelo menos {gap} horas entre alertas do mesmo caso. Ninguém é rastreado: o servidor só compara a área com a localização que a pessoa permitiu usar. Os alertas param sozinhos quando o caso é encerrado.':
    'Alerts only for people who allowed them and are inside an active area, at most {perDay} per day and at least {gap} hours between alerts for the same case. Nobody is tracked: the server only compares the area with the location the person allowed to be used. Alerts stop on their own when the case is closed.',
  'Motivo: {text}': 'Reason: {text}',
  'Ampliar para {distance}': 'Expand to {distance}',
  'Retomar': 'Resume',
  'Protocolo de encerramento': 'Closure protocol',
  'Encerrado em {date} por {name}.': 'Closed on {date} by {name}.',
  'Na área pública fica só "Pessoa localizada". Foto, último local, endereço, destino e condição da pessoa não são divulgados.':
    'The public area only shows "Person located". Photo, last location, address, destination and the person\'s condition are not disclosed.',
  'Na área pública fica só "Caso encerrado". Foto, último local e detalhes não são divulgados.':
    'The public area only shows "Case closed". Photo, last location and details are not disclosed.',
  'Ao encerrar, estes passos acontecem juntos:': 'When closing, these steps happen together:',
  'Encontrar a pessoa não autoriza divulgar endereço, destino, condição pessoal ou outras informações privadas.':
    'Finding the person does not authorize disclosing address, destination, personal condition or other private information.',
  'Resultado': 'Outcome',
  'Pessoa localizada': 'Person located',
  'Encerramento administrativo (sem localização)': 'Administrative closure (not located)',
  'Encerrar o caso': 'Close the case',
  'Só a administração institucional encerra casos.':
    'Only institutional administration closes cases.',
  'Ex.: requisição do delegado responsável, ofício nº…':
    'E.g., request from the police chief in charge, official letter no.…',
  'Preservações ativas': 'Active preservations',
  'Ligações com outros módulos': 'Links with other modules',
  'Operação de câmeras {id} (Vision)': 'Camera operation {id} (Vision)',
  'Relatos de avistamento: {ids}': 'Sighting reports: {ids}',
  'Cada registro guarda a sua origem. A mesma informação vinda de módulos diferentes aparece uma vez só.':
    'Each record keeps its source. The same information coming from different modules appears only once.',
  'Exportar dossiê para autoridades': 'Export dossier to authorities',
  'Tudo': 'All',
  'Origem: {origin}': 'Source: {origin}',
  'Arquivos do caso': 'Case files',
  'Os arquivos originais nunca são alterados. Organização, visualização e exportação usam cópias controladas, e cada passo fica no histórico de custódia.':
    'Original files are never changed. Organization, viewing and export use controlled copies, and each step goes into the custody history.',
  'recebido em {date}': 'received on {date}',
  '{size} bytes': '{size} bytes',
  'O prazo de guarda mostrado é provisório (demonstração). A política real de retenção e descarte é decisão dos sócios e do jurídico.':
    'The retention period shown is provisional (demo). The real retention and disposal policy is a decision for the partners and the legal team.',
  'Providências': 'Actions taken',
  'Exportações': 'Exports',
  'Nenhuma exportação.': 'No exports.',
  'autorizado por {name}': 'authorized by {name}',
  'Finalidade: {text}': 'Purpose: {text}',
  'Manifesto (SHA-256): {hash}': 'Manifest (SHA-256): {hash}',
  'vence {date}': 'expires {date}',
  'simulado: não funciona sem a API': 'simulated: does not work without the API',
  'Revogar': 'Revoke',
  'Link seguro por {hours} h': 'Secure link for {hours} h',
  'Link seguro exige a API: o pacote fica no servidor, o acesso pede autenticação, cada download fica registrado e o link pode ser revogado. Nada é enviado automaticamente.':
    'A secure link requires the API: the package stays on the server, access requires authentication, each download is recorded and the link can be revoked. Nothing is sent automatically.',
  'Este arquivo não é um manifesto do Encontra-me (manifesto-integridade.json).':
    'This file is not an Encontra-me manifest (manifesto-integridade.json).',
  'Enviar informação confidencial': 'Send confidential information',
  'Central de Inteligência': 'Intelligence Center',
  'Ambiente para autoridades habilitadas. O acesso é verificado e registrado.':
    'Area for authorized authorities. Access is verified and recorded.',
  'Informação sensível': 'Sensitive information',
  'Público': 'Public',
  'Analista institucional': 'Institutional analyst',
  'Administração institucional': 'Institutional administration',
  'Consultar dossiês': 'View dossiers',
  'Registrar anotação': 'Add a note',
  'Analisar pista': 'Review tip',
  'Abrir identidade de quem enviou a pista': 'Open the identity of who sent the tip',
  'Ajustar a mobilização': 'Adjust mobilization',
  'Exportar dossiê': 'Export dossier',
  'Autorizar exportação': 'Authorize export',
  'Criar ou revogar link seguro': 'Create or revoke secure link',
  'Encerrar caso': 'Close case',
  'Ver a saúde técnica': 'View technical health',
  'Pedir acesso excepcional': 'Request exceptional access',
  'Pista confidencial recebida': 'Confidential tip received',
  'Pacote de exportação gerado': 'Export package generated',
  'Arquivo recebido': 'File received',
  'Fato documentado': 'Documented fact',
  'Em busca': 'Searching',
  'Localizada': 'Located',
  'Nova': 'New',
  'Relevante': 'Relevant',
  'Não confirmada': 'Not confirmed',
  'Repetida': 'Duplicate',
  'Pista confidencial': 'Confidential tip',
  'Telefone da equipe': 'Team phone line',
  'Câmera (Vision)': 'Camera (Vision)',
  'Podem estar ligadas (perto no tempo e no lugar)': 'May be linked (close in time and place)',
  'Parecem repetidas': 'Look like duplicates',
  'Divergem: lugares distantes quase no mesmo horário':
    'Conflict: distant places at almost the same time',
  'Comum': 'Ordinary',
  'Dados pessoais': 'Personal data',
  'Sigiloso': 'Confidential',
  'Identidade de testemunha': 'Witness identity',
  'Requisição de autoridade competente': 'Request from a competent authority',
  'Ordem judicial': 'Court order',
  'Pedido ou consentimento da família': 'Family request or consent',
  'Proteção da vida ou da integridade física': 'Protection of life or physical safety',
  'Descreva a finalidade (pelo menos 15 letras).':
    'Describe the purpose (at least 15 letters).',
  'Escolha o fundamento.': 'Choose the legal basis.',
  'Informe a instituição e o nome de quem recebe.':
    'Enter the institution and the name of the recipient.',
  'Use um e-mail institucional (.gov.br, .jus.br, .mp.br, .def.br, .leg.br ou .mil.br).':
    'Use an institutional email (.gov.br, .jus.br, .mp.br, .def.br, .leg.br or .mil.br).',
  'Confirme o destinatário por canal oficial antes de exportar.':
    'Confirm the recipient through an official channel before exporting.',
  'Informe quem autorizou.': 'Enter who authorized it.',
  'Identidade de testemunha ou documento sigiloso exige autorização de outra pessoa.':
    'Witness identity or a confidential document requires authorization from another person.',
  'Escolha pelo menos um item.': 'Choose at least one item.',
  'Conte com um pouco mais de detalhe (pelo menos 20 letras).':
    'Give a bit more detail (at least 20 letters).',
  'Informe um contato válido ou escolha "Não quero ser contatado".':
    'Enter a valid contact or choose "I don\'t want to be contacted".',
  'Marque que você leu como funciona a confidencialidade.':
    'Check that you read how confidentiality works.',
  'Não quero ser contatado': 'I don\'t want to be contacted',
  'Pela minha conta no app': 'Through my account in the app',
  'Por telefone': 'By phone',
  'Por e-mail': 'By email',
  'Situação do caso atualizada': 'Case status updated',
  'Notificações de busca interrompidas': 'Search notifications stopped',
  'Áreas de mobilização encerradas': 'Mobilization areas ended',
  'Página pública e cartaz atualizados': 'Public page and poster updated',
  'Alertas antigos marcados como encerrados': 'Old alerts marked as closed',
  'Registros preservados conforme prazos e pedidos legais':
    'Records preserved according to legal deadlines and requests',
  'Foto, último local e detalhes retirados da área pública':
    'Photo, last location and details removed from the public area',
  'Histórico de mudanças mantido': 'Change history kept',
  'Encerramento administrativo registrado': 'Administrative closure recorded',
  'Pausada': 'Paused',
  'Funcionando': 'Working',
  'Lento ou instável': 'Slow or unstable',
  'Fora do ar': 'Down',
  'Não conectado': 'Not connected',
  'Dentro do prazo de guarda': 'Within the retention period',
  'Guarda legal (preservação ativa)': 'Legal hold (active preservation)',
  'Prazo vencido: revisar descarte seguro': 'Period ended: review secure disposal',
  'Foto atual': 'Current photo',
  'Foto antiga': 'Old photo',
  'Documento': 'Document',
  'Vídeo': 'Video',
  'Outro arquivo': 'Other file',
  'Ativo': 'Active',
  'Vencido': 'Expired',
  'Revogado': 'Revoked',
  'Central técnica': 'Technical center',
  'A Central de Inteligência ainda não está disponível.':
    'The Intelligence Center is not available yet.',
  'Só a equipe técnica da Nexora Prism acessa esta área.':
    'Only the Nexora Prism technical team can access this area.',
  'Não foi possível carregar a saúde do sistema.': 'Could not load the system health.',
  'Dados de demonstração: os estados abaixo são simulados.':
    'Demo data: the statuses below are simulated.',
  'Esta área mostra o funcionamento da plataforma, nunca o conteúdo dos dossiês, pistas ou gravações. Os registros técnicos chegam sem dados pessoais.':
    'This area shows how the platform is running, never the content of dossiers, tips or recordings. Technical logs arrive without personal data.',
  'Disponibilidade': 'Availability',
  'Conferido em {date}': 'Checked on {date}',
  'Alertas de segurança': 'Security alerts',
  'Registros técnicos (sem conteúdo dos casos)': 'Technical logs (no case content)',
  'Integrações': 'Integrations',
  'Acesso excepcional a conteúdo': 'Exceptional access to content',
  'Só em último caso (por exemplo, para corrigir um arquivo corrompido). O pedido precisa de aprovação de quem responde pelos dados, vale por tempo limitado e fica registrado.':
    'Only as a last resort (for example, to fix a corrupted file). The request needs approval from whoever is responsible for the data, is valid for a limited time and is recorded.',
  'O que precisa acessar': 'What you need to access',
  'Auditoria da Central': 'Center audit',
  'Só a administração institucional e a auditoria veem este registro.':
    'Only institutional administration and audit see this record.',
  'Corrente íntegra: {count} registros conferidos. Cada registro guarda o hash do anterior; qualquer alteração ou remoção aparece aqui.':
    'Chain intact: {count} records checked. Each record keeps the hash of the previous one; any change or removal shows up here.',
  'Corrente quebrada a partir do registro {seq}: algum registro foi alterado, removido ou fora de ordem.':
    'Chain broken from record {seq}: a record was changed, removed or put out of order.',
  'Teste: simular alteração de um registro (só nesta tela)':
    'Test: simulate a change to a record (this screen only)',
  'Só a administração institucional exporta dossiês.':
    'Only institutional administration exports dossiers.',
  'Pacote gerado e exportação registrada': 'Package generated and export recorded',
  'Registro: {id} em {date}': 'Record: {id} on {date}',
  'Modo de demonstração: o registro é fictício e fica só neste aparelho.':
    'Demo mode: the record is fictitious and stays only on this device.',
  'Arquivo: {name} ({count} arquivos dentro)': 'File: {name} ({count} files inside)',
  'SHA-256 do manifesto: {hash}': 'Manifest SHA-256: {hash}',
  'Senha do pacote (mostrada só agora)': 'Package password (shown only now)',
  'Envie a senha por outro canal (telefone ou mensagem separada), nunca junto com o arquivo. O destinatário abre o arquivo .html no navegador e digita a senha.':
    'Send the password through another channel (phone or a separate message), never together with the file. The recipient opens the .html file in the browser and types the password.',
  'O relatório abriu numa nova janela: escolha "Salvar como PDF" na impressão.':
    'The report opened in a new window: choose "Save as PDF" when printing.',
  'Nada foi enviado automaticamente. Entregue o arquivo pelo canal combinado com a autoridade.':
    'Nothing was sent automatically. Deliver the file through the channel agreed with the authority.',
  'O SHA-256 permite conferir se cada arquivo continua igual ao que foi registrado. Ele não certifica, sozinho, a autenticidade ou a veracidade do conteúdo.':
    'SHA-256 lets you check whether each file is still the same as when it was recorded. On its own, it does not certify the authenticity or truthfulness of the content.',
  'Baixar o manifesto (texto)': 'Download the manifest (text)',
  'Gerar outro pacote': 'Generate another package',
  'Voltar ao dossiê': 'Back to the dossier',
  'Exportar exige o segundo fator confirmado nesta sessão.':
    'Exporting requires the second factor confirmed in this session.',
  'A geração do pacote funciona na versão web do app, num computador. Aqui dá para revisar a seleção.':
    'Package generation works in the web version of the app, on a computer. Here you can review the selection.',
  '1. O que vai no pacote': '1. What goes in the package',
  'Começa com a opção mais protetora: identidade de testemunhas e documentos sigilosos ficam de fora, e dados pessoais (CPF, telefone, e-mail, CEP, placa) são ocultados nos textos. Nomes não são detectados: revise.':
    'It starts with the most protective option: witness identities and confidential documents are left out, and personal data (CPF, phone, email, postal code, license plate) is hidden in the texts. Names are not detected: review them.',
  'Ocultar dados pessoais': 'Hide personal data',
  'Ocultar dados pessoais (gera cópia controlada; o original não muda)':
    'Hide personal data (creates a controlled copy; the original does not change)',
  '2. Para quem e por quê': '2. To whom and why',
  'Finalidade': 'Purpose',
  'Instituição destinatária': 'Recipient institution',
  'Nome de quem recebe': 'Recipient name',
  'E-mail institucional de quem recebe': 'Recipient\'s institutional email',
  'Destinatário confirmado por canal oficial':
    'Recipient confirmed through an official channel',
  'Confirmei o destinatário por canal oficial (telefone do órgão, ofício ou sistema da instituição).':
    'I confirmed the recipient through an official channel (the agency\'s phone, an official letter or the institution\'s system).',
  '3. Quem autoriza': '3. Who authorizes',
  'Você incluiu identidade de testemunha ou documento sigiloso: a exportação precisa da autorização de outra pessoa da administração.':
    'You included a witness identity or a confidential document: the export needs authorization from another person in the administration.',
  'Autorizado por': 'Authorized by',
  '4. Como entregar': '4. How to deliver',
  'Formato da entrega': 'Delivery format',
  'Pacote criptografado (recomendado)': 'Encrypted package (recommended)',
  'Arquivo .html protegido por senha (AES-256). A senha aparece uma vez e vai por outro canal.':
    'Password-protected .html file (AES-256). The password appears once and goes through another channel.',
  'Baixar o ZIP sem senha': 'Download the ZIP without a password',
  'Relatórios, anexos, índice e manifesto SHA-256. Use só em canal seguro.':
    'Reports, attachments, index and SHA-256 manifest. Use only over a secure channel.',
  'Relatório institucional em PDF': 'Institutional report as PDF',
  'Abre o relatório para imprimir ou salvar em PDF.':
    'Opens the report to print or save as PDF.',
  'Link seguro com prazo, autenticação e revogação: depois de registrar, no histórico do dossiê (precisa da API).':
    'Secure link with expiry, authentication and revocation: after recording, in the dossier history (requires the API).',
  'Gerar e registrar a exportação': 'Generate and record the export',
  'Dossiê {id}': 'Dossier {id}',
  'Não foi possível carregar o dossiê.': 'Could not load the dossier.',
  'Sua função: {role}': 'Your role: {role}',
  'Fatos documentados, relatos não verificados e hipóteses aparecem separados. Nada aqui identifica suspeitos ou substitui a decisão das autoridades.':
    'Documented facts, unverified reports and hypotheses appear separately. Nothing here identifies suspects or replaces the decision of the authorities.',
  'Dossiês': 'Dossiers',
  'Não foi possível carregar os dossiês.': 'Could not load the dossiers.',
  'Nenhum dossiê.': 'No dossiers.',
  '{count} pistas para analisar': '{count} tips to review',
  'A equipe técnica não tem acesso automático aos dossiês. Um acesso excepcional precisa de pedido justificado, aprovação e registro.':
    'The technical team has no automatic access to dossiers. Exceptional access needs a justified request, approval and a record.',
  'A auditoria vê quem acessou o quê, sem abrir os dossiês.':
    'Audit sees who accessed what, without opening the dossiers.',
  'Esta área é só para autoridades e profissionais habilitados. A habilitação é verificada pela equipe; dizer que é autoridade não libera nada.':
    'This area is only for authorized authorities and professionals. Access is verified by the team; saying you are an authority does not unlock anything.',
  'Ambientes e ferramentas': 'Areas and tools',
  'Operações de câmeras (Vision)': 'Camera operations (Vision)',
  'Auditoria (registro encadeado)': 'Audit (chained record)',
  'Verificar integridade de um pacote': 'Verify a package integrity',
  'Central técnica (Nexora Prism)': 'Technical center (Nexora Prism)',
  'Segurança e governança': 'Security and governance',
  'Dependem da API: nada disso está ligado de verdade ainda.':
    'These depend on the API: none of this is actually turned on yet.',
  'Autenticação em dois fatores': 'Two-factor authentication',
  'Sessões ativas e encerramento remoto': 'Active sessions and remote sign-out',
  'Permissões individuais por função': 'Individual permissions by role',
  'Política de retenção e descarte': 'Retention and disposal policy',
  'Resposta a incidentes de segurança': 'Security incident response',
  'Informação confidencial': 'Confidential information',
  'O envio de informação confidencial ainda não está disponível. Em caso de emergência, ligue 190.':
    'Sending confidential information is not available yet. In an emergency, call 190.',
  'Número de protocolo: {id}': 'Protocol number: {id}',
  'A equipe analisa antes de qualquer uso. Guarde o número de protocolo.':
    'The team reviews it before any use. Keep the protocol number.',
  'O app não avisa a polícia sozinho. Se houver risco agora, ligue 190.':
    'The app does not alert the police on its own. If there is a risk right now, call 190.',
  'Enviar outra informação': 'Send other information',
  'Sua identidade nunca aparece na área pública e fica guardada separada da informação. Só pessoas autorizadas podem abri-la, e cada acesso fica registrado. Não é anonimato absoluto: o servidor guarda dados técnicos de acesso exigidos por lei, e a Justiça pode pedir esses dados.':
    'Your identity never appears in the public area and is stored separately from the information. Only authorized people can open it, and each access is recorded. It is not absolute anonymity: the server keeps technical access data required by law, and the courts can request that data.',
  'Sobre o caso {id}': 'About case {id}',
  'O que você sabe': 'What you know',
  'Ex.: vi uma pessoa parecida perto do ponto de ônibus, por volta das 18h.':
    'E.g., I saw a similar person near the bus stop, around 6 p.m.',
  'Parece que o texto tem telefone, e-mail ou documento. Para sua proteção, use o campo de contato abaixo e tire esses dados do texto.':
    'The text seems to contain a phone number, email or ID number. For your protection, use the contact field below and remove that data from the text.',
  'Quando aconteceu (opcional)': 'When it happened (optional)',
  'Ex.: ontem, por volta das 18h': 'E.g., yesterday, around 6 p.m.',
  'Onde (opcional)': 'Where (optional)',
  'Ex.: praça perto da padaria': 'E.g., square near the bakery',
  'A equipe pode falar com você?': 'Can the team contact you?',
  'Como podemos chamar você (opcional)': 'What we can call you (optional)',
  'Li como funciona a confidencialidade': 'I read how confidentiality works',
  'Li como funciona a confidencialidade e entendo que informação falsa atrapalha a busca.':
    'I read how confidentiality works and understand that false information hinders the search.',
  'Enviar informação': 'Send information',
  'Não vá atrás da pessoa nem de suspeitos. Se houver risco agora, ligue 190.':
    'Do not go after the person or suspects. If there is a risk right now, call 190.',
  'Verificar integridade': 'Verify integrity',
  'Para quem recebeu um pacote do Encontra-me: confira se cada arquivo continua igual ao registrado no manifesto. O cálculo é feito neste computador; nada é enviado.':
    'For those who received an Encontra-me package: check whether each file is still the same as recorded in the manifest. The calculation is done on this computer; nothing is sent.',
  'A verificação funciona na versão web do app, num computador.':
    'Verification works in the web version of the app, on a computer.',
  '1. Escolher o manifesto (manifesto-integridade.json)':
    '1. Choose the manifest (manifesto-integridade.json)',
  'Manifesto do caso {id}, com {count} arquivos.':
    'Manifest for case {id}, with {count} files.',
  '2. Escolher os arquivos para conferir': '2. Choose the files to check',
  'Confere com o manifesto': 'Matches the manifest',
  'Diferente do manifesto: o arquivo mudou': 'Different from the manifest: the file changed',
  'Não está no manifesto': 'Not in the manifest',
  'Escolha o manifesto para comparar.': 'Choose the manifest to compare.',
  'Limpar': 'Clear',
  // Nossos apoiadores (apoiadores, equipe/apoiadores, use-photo-picker)
  'Abre o site oficial fora do app': 'Opens the official website outside the app',
  'Olá! Quero saber como minha empresa ou organização pode apoiar o Encontra-me.': 'Hi! I would like to know how my company or organization can support Encontra-me.',
  'Nenhum app de e-mail encontrado': 'No email app found',
  'Esta área ainda não está disponível.': 'This area is not available yet.',
  'Não foi possível carregar os apoiadores.': 'Could not load the supporters.',
  'Ainda não há apoiadores publicados.': 'No supporters have been published yet.',
  'Demonstração: empresas fictícias, só para testar a seção.': 'Demo: fictitious companies, only to test this section.',
  'As marcas só aparecem com autorização das empresas. As categorias organizam o reconhecimento e não indicam valores. Apoiar o projeto não dá acesso a dados de casos nem de quem usa o app.': 'Brands only appear with the companies\' permission. Categories organize the recognition and do not reflect amounts. Supporting the project gives no access to case data or to data about the people who use the app.',
  'Quer apoiar o Encontra-me?': 'Want to support Encontra-me?',
  'Abre o seu app de e-mail com a mensagem pronta. Ela só chega à equipe quando você enviar.': 'Opens your email app with the message ready. It only reaches the team when you send it.',
  'Falar com a equipe': 'Contact the team',
  'Empresas e organizações interessadas em apoiar a causa.': 'Companies and organizations interested in supporting the cause.',
  'Nossos apoiadores': 'Our supporters',
  'Conheça nossos apoiadores': 'Meet our supporters',
  'Abrir o site de {name}?': 'Open the {name} website?',
  'O site {site} abre fora do Encontra-me.': 'The website {site} opens outside Encontra-me.',
  'Abrir site': 'Open website',
  'Não foi possível abrir o site': 'Could not open the website',
  'Informe o nome da empresa ou organização.': 'Enter the name of the company or organization.',
  'O nome está muito curto.': 'The name is too short.',
  'Use até 80 caracteres.': 'Use up to 80 characters.',
  'Use o endereço completo com https:// (ex.: https://www.exemplo.com.br).': 'Use the full address with https:// (e.g. https://www.example.com).',
  'Escolha a categoria.': 'Choose the category.',
  'Use até 200 caracteres.': 'Use up to 200 characters.',
  'Para publicar, confirme a autorização de uso da marca.': 'To publish, confirm the permission to use the brand.',
  'Use uma imagem PNG, JPG ou WebP de até 300 KB.': 'Use a PNG, JPG or WebP image of up to 300 KB.',
  'Confira este campo.': 'Check this field.',
  'Apoiador salvo': 'Supporter saved',
  'A marca passa a aparecer no app.': 'The brand now appears in the app.',
  'Ficou salvo sem aparecer no app.': 'Saved without appearing in the app.',
  'Excluir {name}?': 'Delete {name}?',
  'A marca e o logotipo saem do app e do cadastro. Para tirar do ar sem apagar, use "Publicar no app".': 'The brand and logo are removed from the app and from the records. To take it offline without deleting, use "Publish in the app".',
  'Excluir': 'Delete',
  'Não foi possível excluir': 'Could not delete',
  'Falta a autorização da marca': 'Brand permission missing',
  'Abra o apoiador e confirme a autorização de uso do nome e do logotipo antes de publicar.': 'Open the supporter and confirm the permission to use the name and logo before publishing.',
  'Nossos apoiadores está desligado neste ambiente (EXPO_PUBLIC_ENABLE_SUPPORTERS).': 'Our supporters is turned off in this environment (EXPO_PUBLIC_ENABLE_SUPPORTERS).',
  'Apoiador não encontrado.': 'Supporter not found.',
  'Nome da empresa ou organização': 'Company or organization name',
  'Site oficial': 'Official website',
  'Categoria': 'Category',
  'Serve só para organizar o reconhecimento. Não depende de valores.': 'Only used to organize the recognition. It does not depend on amounts.',
  'Logotipo': 'Logo',
  'Logotipo de {name}': '{name} logo',
  'Apoiador': 'Supporter',
  'Sem logotipo': 'No logo',
  'Trocar logotipo': 'Change logo',
  'Escolher logotipo': 'Choose logo',
  'Remover logotipo': 'Remove logo',
  'PNG, JPG ou WebP, até 300 KB. Fundo transparente ou branco funciona melhor. Sem logotipo, o nome aparece no lugar.': 'PNG, JPG or WebP, up to 300 KB. A transparent or white background works best. Without a logo, the name is shown instead.',
  'Autorização de uso da marca': 'Permission to use the brand',
  'Marque só com autorização por escrito da empresa para mostrar o nome e o logotipo no Encontra-me. Sem ela, a marca não é publicada.': 'Only check this with written permission from the company to show its name and logo on Encontra-me. Without it, the brand is not published.',
  'Autorização confirmada': 'Permission confirmed',
  'Onde está a autorização': 'Where the permission is kept',
  'Ex.: contrato assinado, e-mail do responsável': 'E.g. signed contract, email from the person in charge',
  'Exibição': 'Display',
  'Publicar no app': 'Publish in the app',
  'Aparece na página Nossos apoiadores.': 'Appears on the Our supporters page.',
  'Mostrar no Início e no Sobre': 'Show on Home and About',
  'Também aparece na seção resumida, no fim da lista do Início.': 'Also appears in the short section at the end of the Home list.',
  'Cadastrar apoiador': 'Add supporter',
  'Excluir apoiador': 'Delete supporter',
  'Só a equipe publica marcas. Publicar exige autorização por escrito da empresa para usar o nome e o logotipo. As categorias organizam o reconhecimento e não dependem de valores.': 'Only the team publishes brands. Publishing requires written permission from the company to use its name and logo. Categories organize the recognition and do not depend on amounts.',
  'Novo apoiador': 'New supporter',
  'Ver como o público vê': 'See it as the public does',
  'Nenhum apoiador cadastrado.': 'No supporters registered.',
  'Subir na ordem': 'Move up',
  'Descer na ordem': 'Move down',
  'Publicado': 'Published',
  'Não publicado': 'Not published',
  'No Início': 'On Home',
  'Autorização confirmada em {date}': 'Permission confirmed on {date}',
  'Sem autorização da marca': 'No brand permission',
  'Editar': 'Edit',
  'Tirar do ar': 'Take offline',
  'Publicar': 'Publish',
  'Tirar do Início': 'Remove from Home',
  'Mostrar no Início': 'Show on Home',
  'Patrocinador': 'Sponsor',
  'Parceiro': 'Partner',
  'Patrocinadores': 'Sponsors',
  'Parceiros': 'Partners',
  'Apoiadores': 'Supporters',
  'Patrocina o projeto de forma contínua.': 'Sponsors the project on an ongoing basis.',
  'Trabalha junto em ações, divulgação ou serviços.': 'Works with us on campaigns, outreach or services.',
  'Apoia a causa de outras formas.': 'Supports the cause in other ways.',
  'Empresas e organizações que acreditam na importância de unir tecnologia, sociedade e solidariedade para ajudar a encontrar pessoas desaparecidas.': 'Companies and organizations that believe in bringing together technology, society and solidarity to help find missing people.',
  'A imagem deve ter no máximo {maxKb} KB.': 'The image must be at most {maxKb} KB.',
  'Envie apenas imagens PNG, JPG ou WebP.': 'Upload only PNG, JPG or WebP images.',
  'Editar apoiador': 'Edit supporter',
  'Institucional': 'Institutional',
  'Cadastrar marcas, confirmar a autorização, publicar e ordenar.': 'Add brands, confirm permission, publish and reorder.',
  // Novidades: ponto no mapa do cadastro, ficha de identificação, ajuda
  'Como deixar os dados prontos caso alguém da família suma?': 'How can I have the details ready in case someone in my family goes missing?',
  'No menu, "Ficha de identificação" guarda foto do rosto, sinais particulares, informações de saúde e comunicação e o telefone de quem cuida — útil para crianças, idosos e pessoas com Alzheimer ou autismo. Antes de um passeio, tire a "foto do dia" com a roupa de hoje; ela some sozinha em 24 horas. A ficha fica só neste aparelho, nada é enviado. Se a pessoa sumir, ligue 190, use "Mostrar para a polícia" e, se quiser, "Comunicar desaparecimento", que abre o cadastro já preenchido para você conferir (as informações de saúde não vão para o cadastro público).': 'In the menu, "ID sheet" keeps a face photo, distinguishing marks, health and communication notes and the caregiver\'s phone number — useful for children, older people and people with Alzheimer\'s or autism. Before an outing, take the "photo of the day" with today\'s clothes; it disappears by itself after 24 hours. The sheet stays only on this device; nothing is sent. If the person goes missing, call 190, use "Show to the police" and, if you want, "Report a disappearance", which opens the registration already filled in for you to check (health notes do not go into the public registration).',
  'ficha identificação foto do dia roupa prevenção criança idoso alzheimer autismo': 'id sheet identification photo of the day clothes prevention child older person alzheimer autism',
  'Quem são os apoiadores do Encontra-me?': 'Who are the supporters of Encontra-me?',
  'São empresas e organizações que apoiam o projeto. Elas aparecem no fim da lista do Início, no "Sobre o app" e em "Nossos apoiadores", no menu, só depois que a equipe confirma a autorização para mostrar o nome e o logotipo. Apoiar o projeto não dá acesso a dados de casos nem de quem usa o app. Empresas interessadas podem falar com a equipe pela página "Nossos apoiadores".': 'They are companies and organizations that support the project. They appear at the end of the Home list, in "About the app" and in "Our supporters" in the menu, only after the team confirms permission to show their name and logo. Supporting the project gives no access to case data or to data about the people who use the app. Interested companies can contact the team through the "Our supporters" page.',
  'apoiador apoiadores patrocinador parceiro empresa marca logotipo': 'supporter supporters sponsor partner company brand logo',
  'Não foi possível usar esse ponto. Tente de novo.': 'Could not use that point. Try again.',
  'Escreva primeiro o local (bairro ou ponto de referência e cidade).': 'First type the place (neighborhood or landmark and city).',
  'Não encontramos esse local no mapa. Ajuste o texto ou use a sua localização.': 'We could not find that place on the map. Adjust the text or use your location.',
  'Não foi possível procurar o local agora.': 'Could not search for the place right now.',
  'Dados da ficha de identificação': 'Details from the ID sheet',
  'Confira tudo antes de enviar. As informações de saúde e comunicação não entram no cadastro público: mostre a ficha à polícia.': 'Check everything before sending. Health and communication notes do not go into the public registration: show the sheet to the police.',
  'Ponto no mapa (opcional)': 'Point on the map (optional)',
  'Ajuda a avisar quem está perto. Marque onde a pessoa foi vista, nunca o endereço de casa. O ponto fica com precisão de cerca de 100 metros e aparece no mapa do app.': 'Helps alert people nearby. Mark where the person was seen, never the home address. The point is accurate to about 100 meters and appears on the app map.',
  'Ponto marcado com a sua localização atual. Confira se é mesmo onde a pessoa foi vista.': 'Point marked with your current location. Check that it really is where the person was seen.',
  'Tirar o ponto do mapa': 'Remove the point from the map',
  'Marcar o local digitado': 'Mark the place you typed',
  'Estou nesse local agora': 'I am at that place now',
  'Informe o nome.': 'Enter the name.',
  'Use a data no formato dd/mm/aaaa.': 'Use the date format dd/mm/yyyy.',
  'Telefone inválido. Use DDD + número.': 'Invalid phone. Use area code + number.',
  'Limite de fichas': 'Sheet limit',
  'Este aparelho guarda até {limit} fichas. Apague uma antes de criar outra.': 'This device keeps up to {limit} sheets. Delete one before creating another.',
  'Ficha salva': 'Sheet saved',
  'Ela fica só neste aparelho. Nada foi enviado.': 'It stays only on this device. Nothing was sent.',
  'Comunicar o desaparecimento?': 'Report the disappearance?',
  'Ligue 190 se ainda não ligou. O cadastro abre com os dados da ficha para você conferir; as observações de saúde não vão para o cadastro público.': 'Call 190 if you have not yet. The registration opens with the sheet details for you to check; health notes do not go into the public registration.',
  'Abrir o cadastro': 'Open the registration',
  'Apagar esta ficha?': 'Delete this sheet?',
  'Os dados e as fotos saem deste aparelho e não dá para desfazer.': 'The details and photos are removed from this device and this cannot be undone.',
  '{age} anos hoje': '{age} years old today',
  'Ligue 190 pelo telefone do aparelho.': 'Call 190 using the phone app.',
  'Ficha não encontrada neste aparelho.': 'Sheet not found on this device.',
  'Mostrar para a polícia': 'Show to the police',
  'Comunicar desaparecimento': 'Report a disappearance',
  'Foto do rosto': 'Face photo',
  'Recente, de frente e nítida. Para crianças, atualize a cada 6 meses.': 'Recent, front-facing and sharp. For children, update it every 6 months.',
  'Esta foto tem mais de 6 meses. Crianças mudam rápido: tire uma nova.': 'This photo is more than 6 months old. Children change fast: take a new one.',
  'Data de nascimento': 'Date of birth',
  'Altura (cm)': 'Height (cm)',
  'Sinais particulares': 'Distinguishing marks',
  'Pintas, cicatrizes, tatuagens, aparelho nos dentes…': 'Moles, scars, tattoos, braces…',
  'Saúde e comunicação': 'Health and communication',
  'Ex.: tem Alzheimer e pode não saber o próprio nome; é autista e não fala; usa insulina.': 'E.g. has Alzheimer\'s and may not know their own name; is autistic and does not speak; uses insulin.',
  'Só aparece na ficha que você mostra à polícia. Nunca vai para o cadastro público.': 'Only appears on the sheet you show to the police. Never goes into the public registration.',
  'Telefone de quem cuida': 'Caregiver\'s phone',
  'Foto do dia (opcional)': 'Photo of the day (optional)',
  'Antes de um passeio, evento ou viagem, fotografe a roupa de hoje. A foto some sozinha em 24 horas.': 'Before an outing, event or trip, take a photo of today\'s clothes. The photo disappears by itself after 24 hours.',
  'Vale até {time}.': 'Valid until {time}.',
  'Roupa de hoje': 'Today\'s clothes',
  'Ex.: camiseta amarela, bermuda jeans, tênis azul': 'E.g. yellow T-shirt, denim shorts, blue sneakers',
  'Salvar ficha': 'Save sheet',
  'Apagar ficha': 'Delete sheet',
  'Trocar foto': 'Change photo',
  'Prepare antes, ganhe tempo depois': 'Prepare ahead, save time later',
  'Monte a ficha de quem precisa de mais cuidado — uma criança, um idoso, alguém com Alzheimer ou autismo. Se a pessoa sumir, foto, sinais e informações de saúde já estão prontos para mostrar à polícia e para o cadastro no app.': 'Build a sheet for someone who needs extra care — a child, an older person, someone with Alzheimer\'s or autism. If the person goes missing, photo, marks and health notes are ready to show to the police and for the registration in the app.',
  'Fica só neste aparelho: nada é enviado. Quem usar este aparelho consegue ver.': 'It stays only on this device: nothing is sent. Anyone using this device can see it.',
  'Não foi possível abrir as fichas deste aparelho.': 'Could not open the sheets on this device.',
  'Nenhuma ficha ainda.': 'No sheets yet.',
  'Foto do dia até {time}': 'Photo of the day until {time}',
  'Sem foto do dia': 'No photo of the day',
  'Atualize a foto do rosto': 'Update the face photo',
  'Nova ficha': 'New sheet',
  'Ligar 190': 'Call 190',
  'Ficha de identificação': 'ID sheet',
  'Foto de {date}': 'Photo from {date}',
  'Foto do dia': 'Photo of the day',
  'Roupa de hoje · {date}': 'Today\'s clothes · {date}',
  'Preparada pela família no app Encontra-me e atualizada em {date}. Não é documento oficial.': 'Prepared by the family in the Encontra-me app and updated on {date}. Not an official document.',
  // Novidades: chegada segura
  'O app pode perguntar se eu cheguei bem?': 'Can the app ask whether I arrived safely?',
  'Sim. No menu, "Chegada segura": diga para onde vai (opcional) e em quanto tempo espera chegar. No horário, uma notificação pergunta se você chegou; toque em "Cheguei bem" para encerrar ou peça mais 15 minutos. Se não confirmar, o app mostra a opção de mandar sua localização daquele momento para seus contatos de confiança e de ligar 190. O app não acompanha você pelo mapa e não avisa ninguém sozinho: a mensagem só sai quando você envia. Combine antes com alguém de confiança.': 'Yes. In the menu, "Safe arrival": say where you are going (optional) and how long you expect to take. At that time, a notification asks whether you arrived; tap "I arrived safely" to finish or ask for 15 more minutes. If you do not confirm, the app offers to send your location at that moment to your trusted contacts and to call 190. The app does not follow you on the map and does not alert anyone by itself: the message only goes out when you send it. Agree on it beforehand with someone you trust.',
  'chegada segura cheguei bem voltar para casa sozinha trajeto lembrete': 'safe arrival arrived safely going home alone trip reminder',
  'Que bom que você chegou bem.': 'Glad you arrived safely.',
  'Encerrar a chegada segura?': 'End the safe arrival?',
  'O lembrete é cancelado.': 'The reminder is canceled.',
  'Chegada segura encerrada.': 'Safe arrival ended.',
  'O Encontra-me não acompanha você pelo mapa e não avisa ninguém sozinho. No horário, o app pergunta se você chegou. Se não chegou, você escolhe mandar a sua localização daquele momento.': 'Encontra-me does not follow you on the map and does not alert anyone by itself. At the agreed time, the app asks whether you arrived. If you did not, you choose to send your location at that moment.',
  'Para onde você vai? (opcional)': 'Where are you going? (optional)',
  'Ex.: casa, faculdade, trabalho': 'E.g. home, college, work',
  'Em quanto tempo você espera chegar?': 'How long do you expect to take?',
  'Seus contatos de confiança: {names}.': 'Your trusted contacts: {names}.',
  'Você ainda não tem contatos de confiança. Cadastre alguém para avisar mais rápido, se precisar.': 'You do not have trusted contacts yet. Add someone so you can alert them faster if needed.',
  'Dica: combine com alguém antes de sair e diga que vai usar a chegada segura.': 'Tip: agree with someone before leaving and tell them you will use safe arrival.',
  'Começar': 'Start',
  'Faltam {time}. Chegada combinada para {clock}.': '{time} left. Arrival agreed for {clock}.',
  'Faltam': 'Time left',
  'Chegada em {place} combinada para {clock}': 'Arrival at {place} agreed for {clock}',
  'Chegada combinada para {clock}': 'Arrival agreed for {clock}',
  'Às {clock}, uma notificação pergunta se você chegou.': 'At {clock}, a notification asks whether you arrived.',
  'Sem notificação neste aparelho: volte ao app no horário combinado.': 'No notification on this device: come back to the app at the agreed time.',
  'Cheguei bem': 'I arrived safely',
  'Preciso de mais 15 minutos': 'I need 15 more minutes',
  'Você ainda não confirmou que chegou': 'You have not confirmed your arrival yet',
  'Se está tudo bem, toque em "Cheguei bem". Se precisar, avise alguém de confiança ou ligue 190.': 'If everything is fine, tap "I arrived safely". If you need to, alert someone you trust or call 190.',
  'Chegada segura': 'Safe arrival',
  'O app pergunta se você chegou no horário combinado. Sem rastreamento.': 'The app asks whether you arrived at the agreed time. No tracking.',
  'Você chegou bem?': 'Did you arrive safely?',
  'Toque para confirmar. Se precisar, mande sua localização para quem você confia.': 'Tap to confirm. If you need to, send your location to someone you trust.',
  'Ainda não confirmei que cheguei bem.': 'I have not confirmed that I arrived safely yet.',
  // Novidades: B.O. pela internet e direitos (Central de Apoio)
  'Abrir o site oficial?': 'Open the official website?',
  'Não existe prazo de espera de 24 horas. A busca e a localização de pessoas desaparecidas são prioridade com caráter de urgência para o poder público.': 'There is no 24-hour waiting period. Searching for and locating missing people is an urgent priority for the authorities.',
  'Lei 13.812/2019, art. 3º': 'Law 13,812/2019, art. 3',
  'Ao receber a comunicação, a polícia deve adotar as providências para localizar a pessoa, e o desaparecimento é registrado imediatamente no Cadastro Nacional de Pessoas Desaparecidas.': 'When notified, the police must take the necessary steps to locate the person, and the disappearance is immediately entered in the National Registry of Missing Persons.',
  'Lei 13.812/2019, art. 8º': 'Law 13,812/2019, art. 8',
  'As investigações continuam até a pessoa ser localizada.': 'Investigations continue until the person is located.',
  'Lei 13.812/2019, art. 9º': 'Law 13,812/2019, art. 9',
  'Para crianças e adolescentes, a investigação começa imediatamente, com aviso a portos, aeroportos, Polícia Rodoviária e empresas de transporte.': 'For children and adolescents, the investigation starts immediately, with alerts to ports, airports, the Highway Police and transport companies.',
  'Estatuto da Criança e do Adolescente, art. 208, § 2º (Lei 11.259/2005)': 'Child and Adolescent Statute (ECA), art. 208, § 2 (Law 11,259/2005)',
  'Boletim de ocorrência pela internet': 'Police report online',
  'Alguns estados aceitam o registro de desaparecimento pela internet; outros pedem que você vá à delegacia. Escolha o seu estado.': 'Some states accept missing person reports online; others ask you to go to a police station. Choose your state.',
  'Escolha o estado': 'Choose the state',
  'Aceita o registro de desaparecimento pela internet': 'Accepts missing person reports online',
  'Aceita pela internet, com condições': 'Accepts online, with conditions',
  'Delegacia on-line: não confirmamos se aceita desaparecimento': 'Online police station: we have not confirmed whether it accepts missing person reports',
  'Abrir o site oficial': 'Open the official website',
  'Ainda não conferimos o site deste estado': 'We have not checked this state\'s website yet',
  'Vá à delegacia mais próxima. Se preferir tentar pela internet, procure a delegacia virtual no site oficial da Polícia Civil do estado (o endereço termina em .gov.br).': 'Go to the nearest police station. If you prefer to try online, look for the virtual police station on the state Civil Police official website (the address ends in .gov.br).',
  'Em risco agora, ligue 190. Links conferidos em {date}; os sites podem mudar.': 'In danger now, call 190. Links checked on {date}; websites may change.',
  'Seus direitos': 'Your rights',
  'Se a delegacia não quiser registrar, você pode procurar a Defensoria Pública ou o Ministério Público do seu estado.': 'If the police station refuses to register it, you can contact the Public Defender\'s Office or the Public Prosecutor\'s Office in your state.',
  'Informação geral, não substitui orientação jurídica.': 'General information; it does not replace legal advice.',
  'A Delegacia Eletrônica da Polícia Civil registra a comunicação de desaparecimento.': 'The Civil Police Electronic Police Station registers missing person reports.',
  'Pela Delegacia Virtual, um familiar maior de 18 anos com CPF registra o desaparecimento. Se o pedido não for validado, a polícia orienta ir a uma unidade.': 'Through the Virtual Police Station, a family member over 18 with a CPF registers the disappearance. If the request is not validated, the police will ask you to go to a station.',
  'Pela internet, para pessoas a partir de 12 anos. Para crianças com menos de 12 anos, vá a uma delegacia da Polícia Civil.': 'Online for people aged 12 and over. For children under 12, go to a Civil Police station.',
  'A Delegacia Virtual da Polícia Civil aceita o registro de desaparecimento de pessoas.': 'The Civil Police Virtual Police Station accepts missing person reports.',
  'O registro pode começar pela Delegacia Eletrônica da Polícia Civil, no site oficial da PCDF; depois um familiar vai à delegacia para completar.': 'The report can start at the Civil Police Electronic Police Station, on the official PCDF website; then a family member goes to the police station to complete it.',
  'Há Delegacia Virtual, mas a página oficial não diz se ela aceita desaparecimento. Se não aceitar, vá à delegacia.': 'There is a Virtual Police Station, but the official page does not say whether it accepts missing person reports. If it does not, go to a police station.',
  // Compartilhar meu trajeto e Sinal de Alerta
  'Como compartilho meu trajeto com alguém de confiança?': 'How do I share my trip with someone I trust?',
  'No menu, "Trajeto compartilhado" (ou em Chegada segura › Compartilhar com contatos). Primeiro, convide as pessoas em "Contatos e convites": cada uma aceita no app, com a conta dela. Depois, toque em "Compartilhar trajeto", diga de onde sai, para onde vai, em quanto tempo espera chegar e a tolerância, escolha até 5 contatos e confirme que entendeu como funciona. No horário previsto, o app pergunta se você chegou. "Sim, cheguei em segurança" encerra na hora; "Ainda estou em deslocamento" dá mais 15 minutos. Você também pode mudar o destino ou encerrar quando quiser. Para quem não tem conta, marque "Criar também um link de acompanhamento" e mande o link pelo WhatsApp: a pessoa vê seu deslocamento no mapa até você chegar. Você pode desativar o link quando quiser.': 'In the menu, "Shared trip" (or Safe arrival › Share with contacts). First, invite people in "Contacts and invites": each one accepts in the app, with their own account. Then tap "Share trip", say where you are leaving from, where you are going, how long you expect to take and the tolerance, choose up to 5 contacts and confirm you understand how it works. At the expected time, the app asks whether you arrived. "Yes, I arrived safely" ends it right away; "I\'m still on my way" adds 15 minutes. You can also change the destination or end sharing whenever you want. For someone without an account, check "Also create a tracking link" and send the link via WhatsApp: they see your route on the map until you arrive. You can turn the link off whenever you want.',
  'trajeto compartilhar localização tempo real contatos acompanhar caminho casa': 'trip share location real time contacts follow route home',
  'Como acompanho o trajeto de alguém?': 'How do I follow someone\'s trip?',
  'Você só acompanha quem enviou um convite e foi aceito por você, e só os trajetos em que essa pessoa escolheu você. Ninguém começa a acompanhar outra pessoa sozinho. Em "Trajeto compartilhado", veja a última localização com o horário, o destino e a previsão. Se a localização parar de atualizar, pode ser bateria, internet ou o celular desligado: tente falar com a pessoa. Quando ela confirma a chegada ou encerra, a localização some.': 'You only follow people who sent you an invite that you accepted, and only the trips in which that person chose you. Nobody starts following someone else on their own. In "Shared trip", see the last location with its time, the destination and the expected arrival. If the location stops updating, it may be the battery, the internet or a phone that is off: try to reach the person. When they confirm arrival or end sharing, the location disappears.',
  'acompanhar trajeto filho filha amiga convite contato de confiança': 'follow trip son daughter friend invite trusted contact',
  'O que é o Sinal de Alerta?': 'What is the Alert Signal?',
  'Se a pessoa não confirmar a chegada até o fim da tolerância, ou se a localização parar de atualizar, quem acompanha recebe um aviso. Se não conseguir falar com ela, pode acionar o Sinal de Alerta, contando como tentou contato. O alerta vai para a equipe do Encontra-me com a última localização, o horário e o trajeto. Ele não é publicado no app, não diz que a pessoa desapareceu e não chama a polícia: se houver risco, ligue 190. A própria pessoa pode tocar em "Estou bem" para encerrar. Se a família decidir, o cadastro de desaparecimento é feito normalmente e passa pela análise da equipe.': 'If the person does not confirm arrival by the end of the tolerance, or if the location stops updating, the people following get a notice. If they cannot reach the person, they can raise the Alert Signal, saying how they tried to get in touch. The alert goes to the Encontra-me team with the last location, its time and the route. It is not published in the app, does not say the person is missing and does not call the police: if there is danger, call 190. The person can tap "I\'m fine" to close it. If the family decides to, the missing person report is filed as usual and goes through the team\'s review.',
  'sinal de alerta não chegou atraso sem sinal sumiu equipe': 'alert signal did not arrive late no signal gone team',
  'Quem vê minha localização quando compartilho um trajeto?': 'Who sees my location when I share a trip?',
  'Só os contatos que você escolheu para aquele trajeto, enquanto ele está ativo (no máximo 12 horas). Sua localização nunca aparece para o público nem no mapa do app. Com a tela desligada, ela só é enviada se você permitir, e o celular mostra um aviso fixo. As posições são apagadas 24 horas depois do fim; se houver Sinal de Alerta, ficam guardadas por até 90 dias para a análise da equipe. Você pode desfazer um vínculo de confiança a qualquer momento.': 'Only the contacts you chose for that trip, while it is active (12 hours at most). Your location never appears to the public or on the app map. With the screen off, it is only sent if you allow it, and the phone shows a persistent notice. Positions are deleted 24 hours after the end; if there is an Alert Signal, they are kept for up to 90 days for the team\'s review. You can undo a trusted link at any time.',
  'privacidade localização quem vê apagar dados lgpd': 'privacy location who sees delete data lgpd',
  'A pessoa foi cadastrada e o cadastro foi ligado ao Sinal de Alerta do trajeto.': 'The person was registered and the report was linked to the trip Alert Signal.',
  'Dados do trajeto compartilhado': 'Shared trip data',
  'O nome da conta, a data e o último ponto registrado (arredondado) já estão no formulário. Confira e complete tudo. O cadastro passa pela análise da equipe antes de aparecer no app.': 'The account name, the date and the last recorded point (rounded) are already in the form. Check and complete everything. The report goes through the team\'s review before it appears in the app.',
  'Só me lembrar': 'Just remind me',
  'Compartilhar com contatos': 'Share with contacts',
  'Como você quer usar a chegada segura?': 'How do you want to use safe arrival?',
  'Os contatos que você escolher acompanham sua localização até você chegar. Se você não confirmar a chegada a tempo, eles são avisados e podem acionar o Sinal de Alerta. Exige conta, e cada contato aceita um convite antes.': 'The contacts you choose follow your location until you arrive. If you do not confirm arrival in time, they are notified and can raise the Alert Signal. Requires an account, and each contact accepts an invite first.',
  'Compartilhar trajeto': 'Share trip',
  'Meus trajetos e quem compartilha comigo': 'My trips and who shares with me',
  'Compartilhar meu trajeto': 'Share my trip',
  'Contatos que você escolhe acompanham até você chegar. Só com o seu consentimento.': 'Contacts you choose follow you until you arrive. Only with your consent.',
  'Trajetos compartilhados': 'Shared trips',
  '"Você chegou?", atrasos e Sinal de Alerta dos trajetos que você compartilha ou acompanha.': '"Did you arrive?", delays and Alert Signal for trips you share or follow.',
  'O app usa sua localização com ele aberto, para mostrar casos próximos, marcar avistamentos e, quando você pede, mandar sua localização a um contato. Só quando você compartilha um trajeto ela é enviada aos contatos escolhidos, até você encerrar; com a tela desligada, apenas se você permitir.': 'The app uses your location while it is open, to show nearby cases, mark sightings and, when you ask, send your location to a contact. Only when you share a trip is it sent to the contacts you chose, until you end it; with the screen off, only if you allow it.',
  'Sinais de Alerta de trajeto': 'Trip Alert Signals',
  'Um contato de confiança não conseguiu falar com a pessoa depois de um atraso ou da falta de sinal. Atraso não é desaparecimento: confira o histórico antes de decidir. Nada aqui é publicado.': 'A trusted contact could not reach the person after a delay or loss of signal. A delay is not a disappearance: check the history before deciding. Nothing here is published.',
  'Situação dos alertas': 'Alert status',
  'Não foi possível carregar os alertas.': 'Could not load the alerts.',
  'Nenhum alerta encerrado.': 'No closed alerts.',
  'Nenhum alerta aberto.': 'No open alerts.',
  'Alerta nº {id}': 'Alert no. {id}',
  '{name}: de {origin} para {destination}': '{name}: from {origin} to {destination}',
  'Saída {start} · chegada prevista {arrival} · {phase}': 'Left {start} · expected {arrival} · {phase}',
  'Acompanhando: {names}.': 'Following: {names}.',
  'Última localização registrada em {when}.': 'Last location recorded on {when}.',
  'Nenhuma localização registrada.': 'No location recorded.',
  'Acionado por {name} em {when}': 'Raised by {name} on {when}',
  'Ver o cadastro nº {id}': 'See report no. {id}',
  'Em acompanhamento': 'Being followed up',
  'Sem fundamento': 'Unfounded',
  'Marcar como em acompanhamento?': 'Mark as being followed up?',
  'Encerrar: pessoa localizada?': 'Close: person located?',
  'Encerrar como sem fundamento?': 'Close as unfounded?',
  'A pessoa e os contatos veem a decisão no app. A justificativa fica registrada.': 'The person and the contacts see the decision in the app. The justification is recorded.',
  'Abertos': 'Open',
  'Encerrados': 'Closed',
  'Destino': 'Destination',
  'Última localização': 'Last location',
  'Trajeto compartilhado': 'Shared trip',
  'Sinal de Alerta': 'Alert Signal',
  'Este trajeto não está mais disponível para você.': 'This trip is no longer available to you.',
  'Já havia um alerta aberto para este trajeto: sua informação foi acrescentada a ele.': 'There was already an open alert for this trip: your information was added to it.',
  'A equipe do Encontra-me recebeu o alerta com a última localização, o horário e o trajeto. {name} e os outros contatos também são avisados.': 'The Encontra-me team received the alert with the last location, its time and the route. {name} and the other contacts are also notified.',
  'O Encontra-me não chama a polícia sozinho. Se houver risco, ligue 190 agora.': 'Encontra-me does not call the police on its own. If there is danger, call 190 now.',
  'O cadastro de desaparecimento passa pela análise da equipe antes de aparecer no app. Faça só se a família decidir.': 'The missing person report goes through the team\'s review before it appears in the app. Only file it if the family decides to.',
  'Voltar ao trajeto': 'Back to the trip',
  'Acionar o Sinal de Alerta sobre {name}': 'Raise the Alert Signal about {name}',
  'Já existe um alerta aberto: o que você escrever será acrescentado a ele.': 'There is already an open alert: what you write will be added to it.',
  'O alerta vai para a equipe do Encontra-me, com a última localização, o horário e o trajeto. Não é publicado no app, não diz que a pessoa desapareceu e não chama a polícia.': 'The alert goes to the Encontra-me team, with the last location, its time and the route. It is not published in the app, does not say the person is missing and does not call the police.',
  'Tentei falar com a pessoa e não consegui': 'I tried to reach the person and could not',
  'Como e quando você tentou falar com ela?': 'How and when did you try to reach them?',
  'Ex.: liguei 3 vezes às 22h10 e mandei mensagem, sem resposta': 'E.g.: called 3 times at 10:10 pm and sent a message, no answer',
  'Acionar sinal de alerta': 'Raise alert signal',
  'Use o alerta só quando não conseguir falar com a pessoa. Alertas sem fundamento são encerrados pela equipe, e há um limite por dia.': 'Use the alert only when you cannot reach the person. Unfounded alerts are closed by the team, and there is a daily limit.',
  'Contatos e convites': 'Contacts and invites',
  'Convidar alguém de confiança': 'Invite someone you trust',
  'Mande o convite por WhatsApp ou SMS. A pessoa aceita no app, com a conta dela, e passa a poder ser escolhida quando você compartilhar um trajeto. Ela não vê nada até você escolher.': 'Send the invite by WhatsApp or SMS. The person accepts in the app, with their own account, and can then be chosen when you share a trip. They see nothing until you choose them.',
  'Criar e enviar convite': 'Create and send invite',
  'Código do convite: {code}': 'Invite code: {code}',
  'Enviar de novo': 'Send again',
  'Recebeu um código?': 'Got a code?',
  'Código do convite': 'Invite code',
  'Ver convite': 'See invite',
  'Não foi possível carregar seus contatos. Confira sua conexão.': 'Could not load your contacts. Check your connection.',
  'Quem acompanha meus trajetos': 'Who follows my trips',
  'Você escolhe, a cada trajeto, quem vai acompanhar. Desfazer o vínculo tira o acesso na hora.': 'For each trip, you choose who follows. Undoing the link removes access right away.',
  'Ninguém ainda': 'Nobody yet',
  'Desfazer': 'Undo',
  'Quem compartilha comigo': 'Who shares with me',
  'Você só vê um trajeto quando a pessoa escolhe você. Pode desfazer o vínculo quando quiser.': 'You only see a trip when the person chooses you. You can undo the link whenever you want.',
  'Convite': 'Invite',
  'Este convite não está disponível. Ele pode ter vencido (48 horas) ou já ter sido usado. Peça um novo.': 'This invite is not available. It may have expired (48 hours) or already been used. Ask for a new one.',
  'Este convite é seu. Mande o link ou o código para a pessoa que vai acompanhar seus trajetos.': 'This invite is yours. Send the link or the code to the person who will follow your trips.',
  '{name} quer que você acompanhe os trajetos que escolher compartilhar.': '{name} wants you to follow the trips they choose to share.',
  'Vocês já estão conectados. Aceitar de novo não muda nada.': 'You are already connected. Accepting again changes nothing.',
  'Ao aceitar': 'By accepting',
  '• Você só vê a localização quando {name} escolher você para um trajeto, e só até a chegada ou o encerramento.': '• You only see the location when {name} chooses you for a trip, and only until arrival or the end of sharing.',
  '• Você recebe avisos de início, chegada, atraso e falta de sinal desses trajetos.': '• You get notices when these trips start, arrive, run late or lose signal.',
  '• Se não conseguir falar com a pessoa depois de um atraso, você pode acionar o Sinal de Alerta para a equipe do Encontra-me analisar.': '• If you cannot reach the person after a delay, you can raise the Alert Signal for the Encontra-me team to review.',
  '• Você não pode iniciar um acompanhamento, e qualquer um dos dois pode desfazer o vínculo quando quiser.': '• You cannot start following on your own, and either of you can undo the link whenever you want.',
  'Aceitar convite': 'Accept invite',
  'Este trajeto não está disponível para você. Ele pode ter terminado, ou o vínculo de confiança foi desfeito.': 'This trip is not available to you. It may have ended, or the trusted link was undone.',
  'Não foi possível carregar o trajeto. Confira sua conexão.': 'Could not load the trip. Check your connection.',
  'Seu trajeto para {place}': 'Your trip to {place}',
  'Trajeto de {name} para {place}': '{name}\'s trip to {place}',
  'Saída: {place}': 'From: {place}',
  'Sem atualização recente. Pode ser bateria, internet ou o celular desligado: tente falar com {name}.': 'No recent update. It may be the battery, the internet or a phone that is off: try to reach {name}.',
  'Histórico do Sinal de Alerta': 'Alert Signal history',
  'Seus contatos não conseguiram falar com você. Se está tudo bem, avise agora.': 'Your contacts could not reach you. If everything is fine, let them know now.',
  'Estou bem': 'I\'m fine',
  'Sim, cheguei em segurança': 'Yes, I arrived safely',
  'Ainda estou em deslocamento (+15 min)': 'I\'m still on my way (+15 min)',
  'Novo destino': 'New destination',
  'Nova previsão de chegada, a partir de agora': 'New expected arrival, counting from now',
  'Salvar mudança': 'Save change',
  'Mudar destino ou horário': 'Change destination or time',
  'Encerrar compartilhamento': 'End sharing',
  'Este compartilhamento terminou. Seus contatos não veem mais sua localização.': 'This sharing has ended. Your contacts no longer see your location.',
  'Este aparelho não está enviando sua localização para este trajeto.': 'This device is not sending your location for this trip.',
  'Enviar a localização deste aparelho': 'Send this device\'s location',
  'Enviando sua localização, inclusive com a tela desligada (aviso fixo na barra do celular).': 'Sending your location, even with the screen off (persistent notice in the phone bar).',
  'Enviando sua localização só com o app aberto. Com a tela desligada, seus contatos podem ver "sem atualização recente".': 'Sending your location only while the app is open. With the screen off, your contacts may see "no recent update".',
  'Enviar também com a tela desligada': 'Also send with the screen off',
  'Sem permissão de localização: seus contatos só veem o horário previsto e os avisos.': 'No location permission: your contacts only see the expected time and the notices.',
  'Permitir localização': 'Allow location',
  'Abrir a última localização no mapa': 'Open the last location on the map',
  'A equipe do Encontra-me está com o alerta. Se você conseguir falar com {name}, ou se a pessoa for localizada, avise aqui.': 'The Encontra-me team has the alert. If you manage to reach {name}, or if the person is located, let us know here.',
  'A pessoa foi localizada': 'The person was located',
  'Cadastro de desaparecimento nº {id} ligado a este alerta.': 'Missing person report no. {id} linked to this alert.',
  'Se for preciso, faça o cadastro de desaparecimento. Ele passa pela análise da equipe antes de aparecer no app.': 'If needed, file the missing person report. It goes through the team\'s review before it appears in the app.',
  'Tente falar com {name} primeiro. Se não conseguir, acione o Sinal de Alerta: a equipe do Encontra-me recebe a última localização e o horário para analisar.': 'Try to reach {name} first. If you cannot, raise the Alert Signal: the Encontra-me team receives the last location and its time to review.',
  'O Sinal de Alerta fica disponível se passar do horário com a tolerância sem confirmação, ou se a localização parar de atualizar.': 'The Alert Signal becomes available if the time plus tolerance passes without confirmation, or if the location stops updating.',
  'Você escolhe quem acompanha, por quanto tempo, e pode encerrar quando quiser. Ninguém começa a acompanhar você sozinho, e sua localização nunca aparece para o público.': 'You choose who follows and for how long, and you can end it whenever you want. Nobody starts following you on their own, and your location never appears to the public.',
  'Não foi possível carregar os trajetos. Confira sua conexão.': 'Could not load the trips. Check your connection.',
  'Meus trajetos ativos': 'My active trips',
  'Abrir meu trajeto para {place}': 'Open my trip to {place}',
  'Para {place}': 'To {place}',
  'Chegada prevista às {clock} · {count} acompanhando': 'Expected at {clock} · {count} following',
  'Este aparelho envia sua localização, inclusive com a tela desligada.': 'This device sends your location, even with the screen off.',
  'Este aparelho envia sua localização com o app aberto.': 'This device sends your location while the app is open.',
  'Este aparelho não está enviando sua localização. Abra o trajeto para resolver.': 'This device is not sending your location. Open the trip to fix it.',
  'Nenhum trajeto sendo compartilhado agora.': 'No trip being shared right now.',
  'Alertas de não chegada': 'Non-arrival alerts',
  'Pessoas compartilhando comigo': 'People sharing with me',
  'Quando alguém que confia em você compartilhar um trajeto, ele aparece aqui. Você só acompanha quem enviou um convite e foi aceito por você.': 'When someone who trusts you shares a trip, it shows up here. You only follow people who sent an invite that you accepted.',
  'Chegada segura (só lembrete)': 'Safe arrival (reminder only)',
  'O app só pergunta se você chegou, sem enviar sua localização a ninguém.': 'The app only asks whether you arrived, without sending your location to anyone.',
  'Trajetos recentes': 'Recent trips',
  'Abrir o trajeto de {name}': 'Open {name}\'s trip',
  'Última localização {ago}': 'Last location {ago}',
  'Sem localização recebida': 'No location received',
  'sem atualização recente': 'no recent update',
  'De onde você sai?': 'Where are you leaving from?',
  'Ex.: trabalho, faculdade, casa de uma amiga': 'E.g.: work, college, a friend\'s house',
  'Localização atual marcada como partida': 'Current location set as starting point',
  'Usar minha localização atual': 'Use my current location',
  'Para onde você vai?': 'Where are you going?',
  'Ex.: casa, ou um ponto de referência': 'E.g.: home, or a landmark',
  'Não precisa do endereço completo. Um ponto de referência já ajuda seus contatos.': 'No need for the full address. A landmark already helps your contacts.',
  'Tirar o destino do mapa': 'Remove the destination from the map',
  'Mostrar o destino no mapa (opcional)': 'Show the destination on the map (optional)',
  'Tolerância antes de avisar seus contatos': 'Tolerance before notifying your contacts',
  'No horário previsto, o app pergunta se você chegou. Se você não confirmar até o fim da tolerância, seus contatos recebem um aviso de atraso com sua última localização.': 'At the expected time, the app asks whether you arrived. If you do not confirm by the end of the tolerance, your contacts get a delay notice with your last location.',
  'Quem vai acompanhar (até 5)': 'Who will follow (up to 5)',
  'Você ainda não tem contatos para acompanhar seus trajetos. Mande um convite: a pessoa aceita no app, com a conta dela.': 'You do not have contacts to follow your trips yet. Send an invite: the person accepts in the app, with their own account.',
  'Convidar contatos': 'Invite contacts',
  'Compartilhar com {name}': 'Share with {name}',
  'Convidar mais pessoas': 'Invite more people',
  'Não foi possível carregar seus contatos.': 'Could not load your contacts.',
  'Antes de começar': 'Before you start',
  '• Só as pessoas marcadas acima veem sua localização, até você chegar, encerrar ou passar 12 horas.': '• Only the people checked above see your location, until you arrive, end sharing or 12 hours pass.',
  '• Sua localização nunca aparece para o público nem no mapa do Encontra-me.': '• Your location never appears to the public or on the Encontra-me map.',
  '• Se você não confirmar a chegada, elas recebem um aviso de atraso e podem acionar o Sinal de Alerta, que vai para a equipe do Encontra-me analisar. O app não chama a polícia sozinho.': '• If you do not confirm arrival, they get a delay notice and can raise the Alert Signal, which goes to the Encontra-me team for review. The app does not call the police on its own.',
  '• As posições são apagadas 24 horas depois do fim do trajeto. Se houver Sinal de Alerta, ficam guardadas por até 90 dias para a análise.': '• Positions are deleted 24 hours after the trip ends. If there is an Alert Signal, they are kept for up to 90 days for the review.',
  '• Você pode encerrar a qualquer momento, e a localização para na hora.': '• You can end it at any time, and the location stops right away.',
  'Entendi e quero compartilhar este trajeto': 'I understand and want to share this trip',
  'Começar a compartilhar': 'Start sharing',
  'Confirme que tentou falar com a pessoa antes de acionar.': 'Confirm that you tried to reach the person before raising it.',
  'Conte como e quando você tentou falar com a pessoa.': 'Say how and when you tried to reach the person.',
  'Não foi possível confirmar o envio. Tente de novo; se houver risco, ligue 190.': 'Could not confirm it was sent. Try again; if there is danger, call 190.',
  'Ainda não há motivo para o alerta: o trajeto está dentro do horário e com localização recente. Tente falar com a pessoa.': 'There is no reason for the alert yet: the trip is on time and the location is recent. Try to reach the person.',
  'Você já acionou o limite de alertas das últimas 24 horas. Se houver risco, ligue 190.': 'You have reached the alert limit for the last 24 hours. If there is danger, call 190.',
  'O alerta não foi confirmado. Confira sua conexão e tente de novo; se houver risco, ligue 190.': 'The alert was not confirmed. Check your connection and try again; if there is danger, call 190.',
  'Sinal de Alerta nº {id} recebido às {clock}.': 'Alert Signal no. {id} received at {clock}.',
  'Última localização registrada às {clock}.': 'Last location recorded at {clock}.',
  'Nenhuma localização foi registrada neste trajeto.': 'No location was recorded on this trip.',
  'Quero que você acompanhe meus trajetos pelo Encontra-me, quando eu escolher compartilhar.': 'I want you to follow my trips on Encontra-me, when I choose to share them.',
  'Abra este link no app, com a sua conta: {link}': 'Open this link in the app, with your account: {link}',
  'No app Encontra-me, abra Trajeto compartilhado › Contatos e convites e digite o código: {code}': 'In the Encontra-me app, open Shared trip › Contacts and invites and type the code: {code}',
  'O convite vale por 48 horas e só pode ser usado uma vez.': 'The invite is valid for 48 hours and can only be used once.',
  'Convite do Encontra-me': 'Encontra-me invite',
  'Muitos convites em aberto': 'Too many open invites',
  'Espere alguém aceitar ou os convites vencerem (48 horas) para criar outro.': 'Wait for someone to accept or for the invites to expire (48 hours) to create another.',
  'Não foi possível criar o convite': 'Could not create the invite',
  'Desfazer o vínculo com {name}?': 'Undo the link with {name}?',
  '{name} deixa de acompanhar seus trajetos, inclusive o que estiver em andamento.': '{name} stops following your trips, including the one in progress.',
  'Você deixa de ver os trajetos de {name}, inclusive o que estiver em andamento.': 'You stop seeing {name}\'s trips, including the one in progress.',
  'Desde {date}': 'Since {date}',
  'Vale até {date}, uma vez só.': 'Valid until {date}, once only.',
  'Confira o código: são 12 letras e números.': 'Check the code: it has 12 letters and numbers.',
  'Convite aceito': 'Invite accepted',
  '{name} pode escolher você para acompanhar os próximos trajetos. Você recebe um aviso quando isso acontecer.': '{name} can choose you to follow their next trips. You get a notice when that happens.',
  'Não foi possível aceitar': 'Could not accept',
  'O convite pode ter vencido ou já ter sido usado. Peça um novo.': 'The invite may have expired or already been used. Ask for a new one.',
  'Convite válido até {date}.': 'Invite valid until {date}.',
  'Sem conexão': 'No connection',
  'Nada foi alterado. Confira sua internet e tente de novo.': 'Nothing was changed. Check your internet and try again.',
  'Este trajeto já foi encerrado': 'This trip has already ended',
  'Enviar também com a tela desligada?': 'Also send with the screen off?',
  'Para seus contatos verem onde você está com o celular no bolso, permita a localização "o tempo todo" para o Encontra-me. Ela só é usada enquanto este compartilhamento estiver ativo, com um aviso fixo na tela, e para assim que você encerrar ou chegar.': 'For your contacts to see where you are with the phone in your pocket, allow location "all the time" for Encontra-me. It is only used while this sharing is active, with a persistent notice on screen, and stops as soon as you end it or arrive.',
  'Permitir': 'Allow',
  'Chegada prevista às {clock} (faltam {time})': 'Expected at {clock} ({time} left)',
  'Chegada prevista às {clock}, sem confirmação há {time}': 'Expected at {clock}, no confirmation for {time}',
  'O compartilhamento acabou às {clock} sem confirmação de chegada.': 'Sharing ended at {clock} without arrival confirmation.',
  'Chegada confirmada às {clock}.': 'Arrival confirmed at {clock}.',
  'Encerrado às {clock}.': 'Ended at {clock}.',
  'Última localização {ago} (às {clock})': 'Last location {ago} (at {clock})',
  'Nenhuma localização recebida ainda.': 'No location received yet.',
  'A localização não está mais disponível para você: o compartilhamento terminou.': 'The location is no longer available to you: sharing has ended.',
  'Localização não permitida': 'Location not allowed',
  'Permita a localização do Encontra-me nos ajustes do celular para seus contatos verem onde você está.': 'Allow location for Encontra-me in the phone settings so your contacts can see where you are.',
  'O compartilhamento foi encerrado e seus contatos veem no app que você chegou.': 'Sharing has ended and your contacts see in the app that you arrived.',
  'Limite de 12 horas': '12-hour limit',
  'Este compartilhamento não pode passar de 12 horas. Encerre e comece outro, se precisar.': 'This sharing cannot go beyond 12 hours. End it and start another one if you need to.',
  'Previsão atualizada': 'Expected time updated',
  'Nova chegada prevista às {clock}.': 'New expected arrival at {clock}.',
  'Escreva o novo destino.': 'Write the new destination.',
  'Trajeto atualizado': 'Trip updated',
  'Seus contatos veem o novo destino e o novo horário.': 'Your contacts see the new destination and the new time.',
  'Encerrar o compartilhamento?': 'End sharing?',
  'Seus contatos deixam de ver sua localização na hora e são avisados de que você encerrou.': 'Your contacts stop seeing your location right away and are told that you ended it.',
  'Avisamos que você está bem': 'We let them know you are fine',
  'O Sinal de Alerta foi encerrado. Seus contatos e a equipe veem isso no app.': 'The Alert Signal was closed. Your contacts and the team see this in the app.',
  'Outras {count} pessoas também acompanham.': '{count} other people are also following.',
  'A pessoa foi localizada?': 'Was the person located?',
  'O Sinal de Alerta é encerrado e a equipe e os outros contatos veem isso no app.': 'The Alert Signal is closed and the team and the other contacts see this in the app.',
  'Sim, foi localizada': 'Yes, the person was located',
  'Não foi possível abrir o mapa': 'Could not open the map',
  'Preencha este campo.': 'Fill in this field.',
  'Escreva pelo menos 2 letras.': 'Write at least 2 letters.',
  'Escreva o ponto de partida. Você pode permitir a localização depois, nos ajustes do celular.': 'Write the starting point. You can allow location later, in the phone settings.',
  'Minha localização atual': 'My current location',
  'Não foi possível obter sua localização': 'Could not get your location',
  'Escreva o ponto de partida.': 'Write the starting point.',
  'Endereço não encontrado no mapa': 'Address not found on the map',
  'Tudo bem: o trajeto funciona só com o nome do destino.': 'That is fine: the trip works with just the destination name.',
  'Até 5 contatos': 'Up to 5 contacts',
  'Escolha no máximo 5 pessoas para acompanhar este trajeto.': 'Choose at most 5 people to follow this trip.',
  'Sua localização não está sendo enviada': 'Your location is not being sent',
  'Sem a permissão de localização, seus contatos só veem o horário previsto e o aviso de atraso. Você pode permitir nos ajustes do celular e voltar ao trajeto.': 'Without location permission, your contacts only see the expected time and the delay notice. You can allow it in the phone settings and come back to the trip.',
  'Para começar, confirme que entendeu como o compartilhamento funciona.': 'To start, confirm that you understand how sharing works.',
  'Você já está compartilhando um trajeto': 'You are already sharing a trip',
  'Encerre o trajeto atual antes de começar outro.': 'End the current trip before starting another one.',
  'O trajeto não foi iniciado. Confira sua internet e tente de novo.': 'The trip was not started. Check your internet and try again.',
  'Não foi possível começar': 'Could not start',
  'O trajeto não foi iniciado. Confira os dados e tente de novo.': 'The trip was not started. Check the details and try again.',
  'agora há pouco': 'just now',
  'há {n} min': '{n} min ago',
  'há {h} h {m} min': '{h} h {m} min ago',
  '{n} min': '{n} min',
  '{h} h {m} min': '{h} h {m} min',
  'A caminho': 'On the way',
  'Ainda não confirmou a chegada': 'Has not confirmed arrival yet',
  'Chegou em segurança': 'Arrived safely',
  'Compartilhamento encerrado': 'Sharing ended',
  'Prazo encerrado sem confirmação de chegada': 'Time limit ended without arrival confirmation',
  'Passou do horário previsto, com a tolerância, sem confirmar a chegada.': 'The expected time, plus tolerance, has passed without arrival confirmation.',
  'Sem atualização de localização há mais de 10 minutos.': 'No location update for more than 10 minutes.',
  'O compartilhamento acabou sem confirmação de chegada.': 'Sharing ended without arrival confirmation.',
  'Sinal de Alerta aberto: com a equipe do Encontra-me': 'Alert Signal open: with the Encontra-me team',
  'Em acompanhamento pela equipe': 'Being followed up by the team',
  'A pessoa avisou que está bem': 'The person said they are fine',
  'Encerrado pela equipe': 'Closed by the team',
  'Sinal de Alerta acionado': 'Alert Signal raised',
  'Outro contato acrescentou informação': 'Another contact added information',
  'A pessoa confirmou a chegada': 'The person confirmed arrival',
  'A pessoa encerrou o compartilhamento': 'The person ended sharing',
  'Cadastro de desaparecimento ligado ao alerta': 'Missing person report linked to the alert',
  'Equipe: em acompanhamento': 'Team: being followed up',
  'Equipe: pessoa localizada': 'Team: person located',
  'Equipe: alerta encerrado': 'Team: alert closed',
  'Atualização': 'Update',
  'Compartilhando seu trajeto': 'Sharing your trip',
  'Os contatos que você escolheu veem sua localização até você encerrar.': 'The contacts you chose see your location until you end sharing.',
  'Contatos que não conseguiram falar com quem compartilhava um trajeto.': 'Contacts who could not reach someone sharing a trip.',
  'Abre o site oficial da Nexora Prism.': 'Opens the official Nexora Prism website.',
  // evolução comercial e link de acompanhamento (12/2026)
  '{name} está a caminho de {destination}':
    '{name} is on the way to {destination}',
  '{name} chegou ao destino':
    '{name} has arrived',
  'Ainda não chegou nenhuma posição. Ela aparece aqui assim que o celular enviar.':
    'No location has arrived yet. It shows up here as soon as the phone sends it.',
  'Sem atualização recente: a última posição é de {ago} ({clock}). Pode ser falta de sinal ou o celular sem bateria.':
    'No recent update: the last location is from {ago} ({clock}). It may be poor signal or a dead battery.',
  'Posição atualizada {ago} ({clock}).':
    'Location updated {ago} ({clock}).',
  'Este recurso ainda não está disponível.':
    'This feature is not available yet.',
  'Carregando o acompanhamento…':
    'Loading the tracking…',
  'Este acompanhamento terminou':
    'This tracking has ended',
  'O link não mostra mais a localização: a pessoa chegou, encerrou o compartilhamento ou o prazo acabou.':
    'The link no longer shows the location: the person arrived, stopped sharing or the time limit ended.',
  'Não foi possível carregar agora':
    'Could not load right now',
  'Confira sua internet e tente de novo.':
    'Check your internet connection and try again.',
  'Acompanhamento em tempo real':
    'Real-time tracking',
  'Chegada confirmada':
    'Arrival confirmed',
  'A página se atualiza sozinha a cada 30 segundos.':
    'The page updates itself every 30 seconds.',
  'Se algo parecer errado, tente falar com {name}. Em perigo, ligue 190.':
    'If something seems wrong, try to reach {name}. In danger, call 190.',
  'Este link para de mostrar a localização quando a pessoa chega, encerra o compartilhamento ou o prazo acaba. O Encontra-me não avisa a polícia sozinho.':
    'This link stops showing the location when the person arrives, stops sharing or the time limit ends. Encontra-me does not alert the police on its own.',
  'Mandar também o link para acompanharem até eu chegar':
    'Also send the link so they can follow me until I arrive',
  'Quem receber toca no link e vê seu deslocamento no mapa, em tempo real, sem precisar de conta. Para quando você chega, encerra ou depois de 12 horas.':
    'Whoever receives it taps the link and sees your route on the map in real time, without an account. It stops when you arrive, stop sharing or after 12 hours.',
  'Você já está compartilhando o trajeto para {place}. A mensagem vai com o link desse trajeto.':
    'You are already sharing your trip to {place}. The message goes with that trip\'s link.',
  'Para onde você está indo?':
    'Where are you going?',
  'Ao enviar, o trajeto começa e sua localização vai sendo atualizada enquanto o app estiver aberto. Quando chegar, abra "Ver meu trajeto" e toque em "Sim, cheguei em segurança".':
    'When you send it, the trip starts and your location keeps updating while the app is open. When you arrive, open "See my trip" and tap "Yes, I arrived safely".',
  'Para mandar o link em tempo real, entre na sua conta. Sem conta, a mensagem vai só com a localização de agora.':
    'To send the real-time link, sign in. Without an account, the message goes only with your current location.',
  'Preparando o link…':
    'Preparing the link…',
  'Ver meu trajeto':
    'See my trip',
  'Entre para mandar o link em tempo real':
    'Sign in to send the real-time link',
  'O link de acompanhamento precisa da sua conta. Se preferir, desligue a opção e mande só a localização de agora.':
    'The tracking link needs your account. If you prefer, turn the option off and send only your current location.',
  'Diga para onde você está indo (pelo menos 2 letras).':
    'Say where you are going (at least 2 letters).',
  'Onde eu estava ao enviar':
    'Where I was when sending',
  'Não foi possível criar o link':
    'Could not create the link',
  'Sem conexão. Desligue a opção para mandar só a localização de agora, ou tente de novo.':
    'No connection. Turn the option off to send only your current location, or try again.',
  'Tente de novo. Se preferir, desligue a opção e mande só a localização de agora.':
    'Try again. If you prefer, turn the option off and send only your current location.',
  'Link de acompanhamento':
    'Tracking link',
  'Quem recebe o link vê seu deslocamento no mapa até você chegar, sem precisar de conta. Mande só para quem você confia: quem tiver o link pode repassá-lo.':
    'Whoever gets the link sees your route on the map until you arrive, without an account. Send it only to people you trust: anyone with the link can pass it on.',
  'O endereço do app web não está configurado neste build, então não há link para mandar.':
    'The web app address is not configured in this build, so there is no link to send.',
  'Enviar pelo WhatsApp':
    'Send via WhatsApp',
  'O app abre o WhatsApp com a mensagem pronta. Ela só chega quando você tocar em enviar.':
    'The app opens WhatsApp with the message ready. It only arrives when you tap send.',
  'Este link foi criado em outro aparelho. Para enviar daqui, gere um link novo.':
    'This link was created on another device. To send it from here, generate a new link.',
  'Gerar link novo':
    'Generate a new link',
  'Gerar link de acompanhamento':
    'Generate tracking link',
  'Desativar link':
    'Turn off link',
  'Criar também um link de acompanhamento':
    'Also create a tracking link',
  'Para mandar pelo WhatsApp a quem não tem conta: a pessoa toca no link e vê seu deslocamento até você chegar.':
    'To send via WhatsApp to someone without an account: they tap the link and see your route until you arrive.',
  '• Quem tiver o link também vê, sem conta, até você chegar ou encerrar. O link pode ser repassado, e você pode desativá-lo a qualquer momento.':
    '• Anyone with the link also sees it, without an account, until you arrive or stop. The link can be passed on, and you can turn it off at any time.',
  'Escolha pelo menos uma pessoa ou crie o link de acompanhamento.':
    'Choose at least one person or create the tracking link.',
  'Estou indo para {destination}. Acompanhe meu trajeto em tempo real até eu chegar: {link}':
    'I\'m heading to {destination}. Follow my trip in real time until I arrive: {link}',
  'Nenhum link ativo. Gere um para mandar a quem não tem conta no Encontra-me.':
    'No active link. Generate one to send to people without an Encontra-me account.',
  'Link ativo. Aberto pela última vez {ago} (às {clock}).':
    'Active link. Last opened {ago} (at {clock}).',
  'Link ativo. Ainda não foi aberto.':
    'Active link. Not opened yet.',
  'Gerar um link novo?':
    'Generate a new link?',
  'Quem tem o link anterior deixa de ver seu trajeto na hora.':
    'Anyone with the previous link stops seeing your trip right away.',
  'Não foi possível gerar o link':
    'Could not generate the link',
  'Este trajeto já terminou.':
    'This trip has already ended.',
  'Desativar o link?':
    'Turn off the link?',
  'Quem tem o link deixa de ver seu trajeto na hora. Seus contatos de confiança continuam acompanhando.':
    'Anyone with the link stops seeing your trip right away. Your trusted contacts keep following.',
  'Não foi possível desativar o link':
    'Could not turn off the link',
  'Acompanhe meu trajeto':
    'Follow my trip',
  'Acompanhar trajeto':
    'Follow trip',
  'Desligar a área comercial para todos?':
    'Turn off the business area for everyone?',
  'Ligar a área comercial para todos?':
    'Turn on the business area for everyone?',
  'Confirmar a decisão sobre {name}?':
    'Confirm the decision about {name}?',
  'Confirmar a decisão sobre "{title}"?':
    'Confirm the decision about "{title}"?',
  'Confira os valores do plano.':
    'Check the plan values.',
  'Limite de imagens':
    'Image limit',
  'Este formato aceita até {count} imagens.':
    'This format accepts up to {count} images.',
  'Sem a localização, informe a cidade ou a região.':
    'Without your location, enter the city or region.',
  'Informe a cidade ou a região.':
    'Enter the city or region.',
  'Demonstração':
    'Demo',
  'Numa empresa real, isto abriria {what}. Esta empresa é fictícia.':
    'For a real business, this would open {what}. This business is fictional.',
  'o site da empresa':
    'the business website',
  'O link abre fora do Encontra-me.':
    'The link opens outside Encontra-me.',
  'o WhatsApp da empresa':
    'the business WhatsApp',
  'Olá! Encontrei vocês no Encontra-me.':
    'Hi! I found you on Encontra-me.',
  'Não foi possível abrir o WhatsApp':
    'Could not open WhatsApp',
  'o endereço no app de mapas':
    'the address in the maps app',
  'Olá! Quero participar ou apoiar a campanha "{title}".':
    'Hi! I want to take part in or support the campaign "{title}".',
  'Escolha o tipo de proposta, o tipo de organização e informe o nome da organização.':
    'Choose the proposal type and organization type, and enter the organization name.',
  'Proposta de parceria — Encontra-me Parceiros':
    'Partnership proposal — Encontra-me Partners',
  'Organização':
    'Organization',
  'Tipo de organização':
    'Organization type',
  'Tipo de proposta':
    'Proposal type',
  'Num local real, isto abriria o endereço no app de mapas. Este local é fictício.':
    'For a real place, this would open the address in the maps app. This place is fictional.',
  'Cadastro salvo':
    'Registration saved',
  'As mudanças foram salvas.':
    'Your changes were saved.',
  'Complete os dados e envie para verificação.':
    'Complete the details and send them for verification.',
  'Salve antes de enviar':
    'Save before sending',
  'Há mudanças que ainda não foram salvas.':
    'There are changes that have not been saved yet.',
  'Cadastro incompleto':
    'Incomplete registration',
  'Complete os campos obrigatórios e envie o logotipo.':
    'Fill in the required fields and upload the logo.',
  'Enviar para verificação?':
    'Send for verification?',
  'A equipe confere CNPJ, responsável e dados de contato. Enquanto isso, o cadastro não pode ser editado.':
    'The team checks the CNPJ, the person in charge and the contact details. Meanwhile, the registration cannot be edited.',
  'Encerrar a campanha?':
    'End the campaign?',
  'Ela sai do ar e não pode ser retomada.':
    'It goes offline and cannot be resumed.',
  'Olá! Preciso de ajuda com o portal da empresa no Encontra-me.':
    'Hi! I need help with the business portal on Encontra-me.',
  'Abrir a página de {name}':
    'Open {name}\'s page',
  'Empresa verificada':
    'Verified business',
  'Mais opções do anúncio':
    'More ad options',
  'Carrossel com {count} imagens':
    'Carousel with {count} images',
  'Descurtir':
    'Unlike',
  'Curtir':
    'Like',
  'Compartilhar':
    'Share',
  'Remover dos salvos':
    'Remove from saved',
  'Salvar':
    'Save',
  'Enquete: {question}':
    'Poll: {question}',
  '{count} respostas · a empresa vê só o total, nunca quem respondeu':
    '{count} answers · the business only sees the total, never who answered',
  'Empresas':
    'Businesses',
  'Campanhas':
    'Campaigns',
  'Denúncias':
    'Reports',
  'Planos':
    'Plans',
  'Financeiro':
    'Finance',
  'Aprovar':
    'Approve',
  'Pedir correção':
    'Request correction',
  'Pedir alterações':
    'Request changes',
  'Reprovar':
    'Reject',
  'Suspender':
    'Suspend',
  'Reativar':
    'Reactivate',
  'Anúncio':
    'Ad',
  'Benefício':
    'Benefit',
  'Ativação comercial':
    'Business area activation',
  'Ligada':
    'On',
  'Desligada':
    'Off',
  'Desligada, nada comercial aparece para as pessoas, mesmo aprovado. Seu papel: {role}.':
    'While off, nothing commercial is shown to people, even if approved. Your role: {role}.',
  'Desligar área comercial':
    'Turn off business area',
  'Ligar área comercial':
    'Turn on business area',
  'Seções do painel':
    'Panel sections',
  'Não foi possível carregar.':
    'Could not load.',
  'Nenhuma empresa para analisar.':
    'No businesses to review.',
  'CNPJ: {cnpj}':
    'CNPJ: {cnpj}',
  'Enviado em {date}':
    'Sent on {date}',
  'E-mail gratuito: confira com mais cuidado.':
    'Free email provider: check more carefully.',
  'Nenhuma campanha enviada.':
    'No campaigns submitted.',
  'Nenhuma denúncia.':
    'No reports.',
  'Retirar do ar':
    'Take down',
  'Retirado':
    'Taken down',
  'Mantido':
    'Kept',
  'Preço a definir.':
    'Price to be defined.',
  '{value} por mês':
    '{value} per month',
  '{count} campanhas ativas':
    '{count} active campaigns',
  'Preço mensal (R$)':
    'Monthly price (R$)',
  'Campanhas ativas':
    'Active campaigns',
  'Salvar plano':
    'Save plan',
  'Nenhum preço é fixado no código. Recursos de segurança nunca entram em plano pago.':
    'No price is fixed in the code. Safety features are never part of a paid plan.',
  'Nenhuma parceria registrada.':
    'No partnerships recorded.',
  'Contrato assinado':
    'Contract signed',
  'Sem contrato':
    'No contract',
  'Marca autorizada':
    'Brand authorized',
  'Marca não autorizada':
    'Brand not authorized',
  'Aparece na página pública':
    'Shown on the public page',
  'Não aparece em público':
    'Not shown publicly',
  'Só aparece em público quem tem contrato assinado, marca autorizada e parceria ativa no período.':
    'Only partners with a signed contract, an authorized brand and an active partnership in the period are shown publicly.',
  'Nenhum meio de pagamento está ligado. Não há receita, cobrança nem repasse para mostrar.':
    'No payment method is connected. There is no revenue, billing or payout to show.',
  'Receitas e cobranças':
    'Revenue and billing',
  'Conciliação de pagamentos':
    'Payment reconciliation',
  'Nenhuma decisão registrada ainda.':
    'No decisions recorded yet.',
  'Anúncios ficam só em Empresas, Benefícios e Empresas perto de você. Nunca em alertas, casos, no mapa, nas notificações ou no "Pedir ajuda".':
    'Ads only appear in Businesses, Benefits and Businesses near you. Never in alerts, cases, the map, notifications or "Get help".',
  'Todo anúncio é identificado como "Patrocinado" e passa pela análise da equipe antes de aparecer.':
    'Every ad is labeled "Sponsored" and is reviewed by the team before it appears.',
  'Nada de vídeo obrigatório, som automático ou janela que interrompe.':
    'No forced videos, autoplay sound or interrupting pop-ups.',
  'Desaparecimentos, alertas e avistamentos nunca viram propaganda.':
    'Disappearances, alerts and sightings are never used for advertising.',
  'Anúncios não podem imitar avisos de segurança nem usar o vermelho do "Pedir ajuda".':
    'Ads cannot imitate safety notices or use the red of "Get help".',
  'Empresas veem só números somados. Nunca nomes, contatos, localização exata ou quem viu.':
    'Businesses only see totals. Never names, contacts, exact location or who viewed.',
  'Não há segmentação por casos, família, idade, saúde, crianças ou localização em segundo plano.':
    'There is no targeting by cases, family, age, health, children or background location.',
  'Dados pessoais nunca são vendidos.':
    'Personal data is never sold.',
  'Não foi possível carregar sua atividade.':
    'Could not load your activity.',
  'Você ainda não salvou anúncios.':
    'You haven\'t saved any ads yet.',
  'Você ainda não curtiu anúncios.':
    'You haven\'t liked any ads yet.',
  'Você ainda não segue empresas.':
    'You don\'t follow any businesses yet.',
  'Você ainda não salvou benefícios.':
    'You haven\'t saved any benefits yet.',
  'Sua atividade':
    'Your activity',
  'Salvos':
    'Saved',
  'Curtidas':
    'Likes',
  'Empresas que você segue':
    'Businesses you follow',
  'Benefícios salvos':
    'Saved benefits',
  'Anúncios':
    'Ads',
  'Desligado, você vê anúncios só pela região. Ligado, os interesses que você marcar também contam. Nada mais sobre você é usado.':
    'Off: you see ads based only on region. On: the interests you select also count. Nothing else about you is used.',
  'Anúncios por interesses':
    'Interest-based ads',
  'Regras de publicidade':
    'Advertising rules',
  'Seus interesses':
    'Your interests',
  'Não foi possível carregar suas preferências.':
    'Could not load your preferences.',
  'Encontra-me':
    'Encontra-me',
  'Benefícios':
    'Benefits',
  'Empresas perto de você':
    'Businesses near you',
  'Impacto social':
    'Social impact',
  'Encontra-me Parceiros':
    'Encontra-me Partners',
  'Para empresas':
    'For businesses',
  'Portal da empresa':
    'Business portal',
  'Cadastro, campanhas e resultados.':
    'Registration, campaigns and results.',
  'Privacidade':
    'Privacy',
  'Seus dados nunca são vendidos':
    'Your data is never sold',
  'Empresas recebem só números somados.':
    'Businesses only receive totals.',
  'Segurança é sempre gratuita':
    'Safety is always free',
  'Alertas, "Pedir ajuda", avistamentos e cadastro de desaparecimento nunca são pagos. Não há assinatura para pessoas.':
    'Alerts, "Get help", sightings and reporting a disappearance are never paid. There is no subscription for people.',
  'Válido de {start} até {end}':
    'Valid from {start} to {end}',
  '{count} restantes':
    '{count} left',
  'Ver regras':
    'See rules',
  'Salvar benefício':
    'Save benefit',
  '{percent}% de desconto':
    '{percent}% off',
  'Quem oferece e cumpre o benefício é a empresa. O Encontra-me confere o cadastro da empresa, mas não vende nada.':
    'The business offers and honors the benefit. Encontra-me checks the business registration but does not sell anything.',
  'Denunciar este benefício':
    'Report this benefit',
  'Cupons e vantagens de empresas verificadas. É opcional: nenhum recurso de segurança do app depende disto.':
    'Coupons and perks from verified businesses. It\'s optional: no safety feature of the app depends on this.',
  'Benefícios fictícios: não valem em nenhuma loja real.':
    'Fictional benefits: not valid at any real store.',
  'Filtrar por tipo':
    'Filter by type',
  'Não foi possível carregar os benefícios.':
    'Could not load the benefits.',
  'Nenhum benefício disponível agora.':
    'No benefits available right now.',
  'Benefícios vencidos, esgotados ou denunciados como golpe saem da lista automaticamente.':
    'Expired, sold-out or scam-reported benefits leave the list automatically.',
  'A enquete precisa de uma pergunta e de 2 a 4 opções.':
    'The poll needs a question and 2 to 4 options.',
  'Escolha o objetivo da campanha.':
    'Choose the campaign goal.',
  'Não foi possível carregar o portal.':
    'Could not load the portal.',
  'Campanhas ficam disponíveis depois que a empresa é verificada.':
    'Campaigns become available after the business is verified.',
  'O plano da empresa não inclui campanhas.':
    'The business plan does not include campaigns.',
  'Etapa {n} de {total}':
    'Step {n} of {total}',
  'Imagem opcional na campanha interativa.':
    'Image is optional in an interactive campaign.',
  'Use imagens verticais (em pé).':
    'Use vertical (portrait) images.',
  'Use imagens da sua própria empresa. Até 1,5 MB cada.':
    'Use images from your own business. Up to 1.5 MB each.',
  'Remover imagem':
    'Remove image',
  'Adicionar imagens':
    'Add images',
  'Vídeos ficam para quando a API puder guardar vídeos. Nenhum vídeo toca com som sozinho.':
    'Videos will come when the API can store them. No video plays sound on its own.',
  'Título':
    'Title',
  'Texto':
    'Text',
  'Descrição (opcional)':
    'Description (optional)',
  'Enquete':
    'Poll',
  'Pergunta':
    'Question',
  'Opção {n}':
    'Option {n}',
  'Não pergunte dados pessoais, saúde, família ou localização.':
    'Don\'t ask for personal data, health, family or location.',
  'Botão de ação':
    'Action button',
  'Endereço (https://)':
    'Address (https://)',
  'WhatsApp da empresa com DDD':
    'Business WhatsApp with area code',
  'Objetivo':
    'Goal',
  'UF':
    'State',
  'Bairro ou região (opcional)':
    'Neighborhood or region (optional)',
  'Raio (opcional)':
    'Radius (optional)',
  'Raio em km (1 a {max})':
    'Radius in km (1 to {max})',
  'Centro definido (aproximado, cerca de 100 m).':
    'Center set (approximate, about 100 m).',
  'Usar minha localização como centro':
    'Use my location as the center',
  'Interesses (opcional)':
    'Interests (optional)',
  'Interesses':
    'Interests',
  'Interesses só valem para quem ligou anúncios por interesses. Não existe segmentação por casos, família, idade, saúde ou crianças.':
    'Interests only apply to people who turned on interest-based ads. There is no targeting by cases, family, age, health or children.',
  'Início (DD/MM/AAAA)':
    'Start (DD/MM/YYYY)',
  'Fim (DD/MM/AAAA)':
    'End (DD/MM/YYYY)',
  'Orçamento total (R$)':
    'Total budget (R$)',
  'O valor real depende da tabela de preços que a Nexora Prism ainda vai definir. Nada é cobrado nesta versão.':
    'The actual amount depends on the price table Nexora Prism will still define. Nothing is charged in this version.',
  'Assim o anúncio aparece em Empresas.':
    'This is how the ad appears in Businesses.',
  'Pronto para enviar':
    'Ready to send',
  'A equipe confere o conteúdo, as imagens, o link e a região. Você recebe a resposta no portal. Nada aparece antes da aprovação.':
    'The team checks the content, images, link and region. You get the answer in the portal. Nothing appears before approval.',
  'Enviado para análise':
    'Sent for review',
  'A equipe pode aprovar, pedir alterações ou reprovar, sempre com o motivo.':
    'The team may approve, request changes or reject, always with a reason.',
  'Depois da aprovação':
    'After approval',
  'A campanha entra no ar na data de início e sai sozinha no fim. Você pode pausar ou encerrar no portal.':
    'The campaign goes live on the start date and ends on its own. You can pause or end it in the portal.',
  'Enquanto a Nexora Prism não ativar a área comercial, nenhum anúncio aparece para as pessoas, mesmo aprovado.':
    'Until Nexora Prism turns on the business area, no ad is shown to people, even if approved.',
  'Enviar para análise':
    'Send for review',
  'Voltar ao portal':
    'Back to the portal',
  'Dado de demonstração, fictício':
    'Fictional demo data',
  'Espaço reservado para imagem: {caption}':
    'Image placeholder: {caption}',
  'Vídeo de demonstração · {seconds} s · começa sem som':
    'Demo video · {seconds} s · starts muted',
  'Imagem de demonstração':
    'Demo image',
  'Não foi possível carregar esta empresa.':
    'Could not load this business.',
  'Empresa não encontrada.':
    'Business not found.',
  'Seguindo':
    'Following',
  'Seguir':
    'Follow',
  'Como chegar':
    'Directions',
  'Site':
    'Website',
  'Publicações':
    'Posts',
  'Nenhuma publicação no ar agora.':
    'No posts live right now.',
  'Denunciar esta empresa':
    'Report this business',
  'Perto de você':
    'Near you',
  'Configurações e atividades':
    'Settings and activity',
  'Publicidade de empresas verificadas, separada do resto do app. Alertas, casos e o "Pedir ajuda" nunca têm anúncios.':
    'Advertising from verified businesses, kept separate from the rest of the app. Alerts, cases and "Get help" never have ads.',
  'Empresas, anúncios e números desta área são fictícios, só para demonstrar como vai funcionar.':
    'Businesses, ads and numbers in this area are fictional, just to show how it will work.',
  'Stories patrocinados':
    'Sponsored stories',
  'Abrir story de {name}':
    'Open {name}\'s story',
  'Não foi possível carregar as empresas.':
    'Could not load the businesses.',
  'Ainda não há anúncios na sua região.':
    'There are no ads in your region yet.',
  'Campanhas de conscientização, prevenção e mobilização comunitária feitas com organizações e empresas apoiadoras.':
    'Awareness, prevention and community mobilization campaigns run with supporting organizations and businesses.',
  'Campanhas e números desta tela são fictícios.':
    'Campaigns and numbers on this screen are fictional.',
  'Não foi possível carregar as campanhas.':
    'Could not load the campaigns.',
  'Nenhuma campanha de impacto no momento.':
    'No impact campaigns at the moment.',
  'Organização: {name}':
    'Organizer: {name}',
  'Apoio: {names}':
    'Support: {names}',
  'Quero participar':
    'I want to take part',
  'Resultados só aparecem com a fonte informada. Estimativas são identificadas como estimativas.':
    'Results only appear with their source. Estimates are labeled as estimates.',
  'Organizações que apoiam o Encontra-me com contrato e autorização de uso da marca. Apoiar não dá acesso a dados de casos nem de quem usa o app.':
    'Organizations that support Encontra-me with a contract and brand-use authorization. Supporting does not give access to case data or to data about people who use the app.',
  'Não foi possível carregar os parceiros.':
    'Could not load the partners.',
  'Ainda não há parceiros publicados.':
    'No partners published yet.',
  'Organizações fictícias, só para demonstrar a página.':
    'Fictional organizations, just to demonstrate the page.',
  'Formas de apoiar':
    'Ways to support',
  'Enviar proposta':
    'Send a proposal',
  'Nome da organização':
    'Organization name',
  'Mensagem (opcional)':
    'Message (optional)',
  'Preparar e-mail da proposta':
    'Prepare the proposal email',
  'Abre o seu app de e-mail com a proposta pronta. Ela só chega à equipe quando você enviar.':
    'Opens your email app with the proposal ready. It only reaches the team when you send it.',
  'Empresas verificadas e serviços úteis da região. Esta lista é separada do mapa de alertas.':
    'Verified businesses and useful services in the region. This list is separate from the alerts map.',
  'Locais e endereços fictícios.':
    'Fictional places and addresses.',
  'Não foi possível carregar os locais.':
    'Could not load the places.',
  'Nenhuma empresa cadastrada na região.':
    'No businesses registered in the region.',
  'Serviço útil (nunca é patrocinado)':
    'Useful service (never sponsored)',
  'Serviços':
    'Services',
  'Ver empresa':
    'View business',
  'Complete o cadastro e envie para verificação.':
    'Complete the registration and send it for verification.',
  'A equipe está conferindo o cadastro. Você recebe a resposta aqui.':
    'The team is checking the registration. You\'ll get the answer here.',
  'Empresa verificada. Você já pode criar campanhas.':
    'Business verified. You can now create campaigns.',
  'A equipe pediu correções. Ajuste e envie de novo.':
    'The team asked for corrections. Adjust and send again.',
  'O cadastro foi reprovado. Veja o motivo e fale com o suporte se precisar.':
    'The registration was rejected. See the reason and contact support if needed.',
  'A empresa está suspensa e nada dela aparece no app. Fale com o suporte.':
    'The business is suspended and nothing from it appears in the app. Contact support.',
  'Plano':
    'Plan',
  'Portal de demonstração: nada é enviado, cobrado ou publicado de verdade.':
    'Demo portal: nothing is actually sent, charged or published.',
  'Seções do portal':
    'Portal sections',
  'Cadastre sua empresa para anunciar no Encontra-me. A equipe confere cada cadastro antes de qualquer publicação.':
    'Register your business to advertise on Encontra-me. The team checks each registration before anything is published.',
  'Motivo: {reason}':
    'Reason: {reason}',
  'Ajuda':
    'Help',
  'Abre o seu app de e-mail com a mensagem pronta.':
    'Opens your email app with the message ready.',
  'O cadastro está em análise ou suspenso e não pode ser editado agora.':
    'The registration is under review or suspended and cannot be edited now.',
  'Dados da empresa':
    'Business details',
  'Nome fantasia':
    'Trade name',
  'Razão social':
    'Legal name',
  'CNPJ':
    'CNPJ',
  'Endereço':
    'Address',
  'Site (opcional, https://)':
    'Website (optional, https://)',
  'Descrição':
    'Description',
  'Responsável e contato':
    'Person in charge and contact',
  'Nome do responsável':
    'Name of the person in charge',
  'E-mail da empresa':
    'Business email',
  'Telefone com DDD':
    'Phone with area code',
  'Enviar logotipo':
    'Upload logo',
  'PNG, JPG ou WebP, até 300 KB. Use só a marca da sua própria empresa.':
    'PNG, JPG or WebP, up to 300 KB. Use only your own business\'s brand.',
  'Documentos de verificação':
    'Verification documents',
  'Salvar cadastro':
    'Save registration',
  'Enviar para verificação':
    'Send for verification',
  'O CNPJ é conferido pela equipe. Nada aparece para as pessoas antes da verificação.':
    'The team checks the CNPJ. Nothing is shown to people before verification.',
  'Nova campanha':
    'New campaign',
  'Nenhuma campanha ainda.':
    'No campaigns yet.',
  'De {start} até {end}':
    'From {start} to {end}',
  'Orçamento {value}':
    'Budget {value}',
  'Ocultar resultados':
    'Hide results',
  'Ver resultados':
    'See results',
  'Não foi possível carregar os resultados.':
    'Could not load the results.',
  'Impressões':
    'Impressions',
  'Alcance':
    'Reach',
  'Cliques':
    'Clicks',
  'Interações':
    'Interactions',
  'Salvamentos':
    'Saves',
  'Compartilhamentos':
    'Shares',
  'Visitas ao perfil':
    'Profile visits',
  'Acessos ao site':
    'Website visits',
  'Conversas':
    'Conversations',
  'Demonstração: números calculados só com as interações feitas neste aparelho.':
    'Demo: numbers calculated only from interactions on this device.',
  '{count} eventos descartados (repetidos, rápidos demais ou automáticos).':
    '{count} events discarded (repeated, too fast or automated).',
  'menos de 10 pessoas':
    'fewer than 10 people',
  'Você vê só números somados. Nunca nomes, contatos ou localização de quem viu.':
    'You only see totals. Never names, contacts or location of who viewed.',
  'Plano {name}':
    '{name} plan',
  'Preço a definir pela Nexora Prism.':
    'Price to be defined by Nexora Prism.',
  'Até {campaigns} campanhas ativas, {units} unidades e {team} pessoas na equipe.':
    'Up to {campaigns} active campaigns, {units} locations and {team} team members.',
  'Pagamentos':
    'Payments',
  'Nenhum meio de pagamento está ligado. Nada é cobrado nesta versão.':
    'No payment method is connected. Nothing is charged in this version.',
  'Assinatura do plano':
    'Plan subscription',
  'Faturas':
    'Invoices',
  'Pix, cartão e boleto':
    'Pix, card and boleto',
  'Equipe da empresa':
    'Business team',
  'Opções do anúncio':
    'Ad options',
  'Por que estou vendo este anúncio?':
    'Why am I seeing this ad?',
  'Denunciar anúncio':
    'Report ad',
  '{name} escolheu mostrar este anúncio para a região onde você está ou que você escolheu.':
    '{name} chose to show this ad in the region where you are or that you selected.',
  'Se você ligou "anúncios por interesses" em Configurações e atividades, os interesses que você marcou também contam. Fora isso, nada sobre você é usado.':
    'If you turned on "interest-based ads" in Settings and activity, the interests you selected also count. Apart from that, nothing about you is used.',
  'Nunca usamos casos, alertas, avistamentos, pessoas que você procura, sua família, sua saúde ou sua localização em segundo plano para escolher anúncios. As empresas veem só números somados, nunca quem viu.':
    'We never use cases, alerts, sightings, people you are looking for, your family, your health or your background location to choose ads. Businesses only see totals, never who viewed.',
  'Motivo da denúncia':
    'Reason for the report',
  'Detalhes (opcional)':
    'Details (optional)',
  'Conte o que aconteceu, sem dados pessoais de ninguém.':
    'Tell us what happened, without anyone\'s personal data.',
  'A empresa não fica sabendo quem denunciou.':
    'The business does not learn who reported it.',
  'Enviar denúncia':
    'Send report',
  'Avançar':
    'Next',
  'Num anúncio real, este botão abriria {what}. Esta empresa é fictícia.':
    'In a real ad, this button would open {what}. This business is fictional.',
  'O link abre fora do Encontra-me. É publicidade da empresa.':
    'The link opens outside Encontra-me. It is the business\'s advertising.',
  'Olá! Vi o anúncio de vocês no Encontra-me.':
    'Hi! I saw your ad on Encontra-me.',
  'Escolha o motivo.':
    'Choose the reason.',
  'Denúncia registrada só na demonstração':
    'Report recorded only in the demo',
  'Nada foi enviado à equipe: os dados desta área são fictícios.':
    'Nothing was sent to the team: the data in this area is fictional.',
  'Recebemos sua denúncia':
    'We received your report',
  'A equipe vai analisar. Suspeita de golpe tira o conteúdo do ar até a análise. Quem denunciou não é mostrado à empresa.':
    'The team will review it. Suspected scams are taken down until reviewed. The business is not shown who reported it.',
  'Denúncia não confirmada':
    'Report not confirmed',
  'Não recebemos a confirmação. Tente de novo em alguns instantes.':
    'We did not receive confirmation. Try again in a moment.',
  'Empresas e benefícios':
    'Businesses and benefits',
  'DEMONSTRAÇÃO':
    'DEMO',
  'Patrocinado':
    'Sponsored',
  'Verificado':
    'Verified',
  'Pendente de correção':
    'Correction pending',
  'Reprovado':
    'Rejected',
  'Suspenso':
    'Suspended',
  'Alimentação':
    'Food',
  'Saúde e bem-estar':
    'Health and wellness',
  'Educação':
    'Education',
  'Comércio':
    'Retail',
  'Transporte':
    'Transportation',
  'Tecnologia':
    'Technology',
  'Organização social':
    'Social organization',
  'Cartão CNPJ':
    'CNPJ card',
  'Contrato social ou requerimento de empresário':
    'Articles of incorporation or sole-proprietor registration',
  'Documento do responsável':
    'ID of the person in charge',
  'Comprovante de endereço da empresa':
    'Proof of business address',
  'E-mail gratuito: a equipe confere com mais cuidado.':
    'Free email provider: the team checks more carefully.',
  'Responsável pela empresa':
    'Business owner',
  'Editor de anúncios':
    'Ad editor',
  'Somente leitura':
    'Read only',
  'Equipe comercial':
    'Business team',
  'Equipe de moderação':
    'Moderation team',
  'Equipe financeira':
    'Finance team',
  'Administração Nexora Prism':
    'Nexora Prism administration',
  'Publicação':
    'Post',
  'Story':
    'Story',
  'Carrossel':
    'Carousel',
  'Campanha interativa':
    'Interactive campaign',
  'Destaque em "Perto de você"':
    'Highlight in "Near you"',
  'Uma imagem com texto, no feed de Empresas.':
    'One image with text, in the Businesses feed.',
  'Até 5 imagens verticais em tela cheia, por 24 horas.':
    'Up to 5 full-screen vertical images, for 24 hours.',
  'De 2 a 10 imagens que a pessoa passa para o lado.':
    '2 to 10 images that people swipe through.',
  'Publicação com uma enquete simples (sem dados pessoais).':
    'Post with a simple poll (no personal data).',
  'O endereço aparece em destaque na lista de empresas perto (nunca no mapa de alertas).':
    'The address is highlighted in the nearby businesses list (never on the alerts map).',
  'Conhecer a empresa':
    'Learn about the business',
  'Acessar promoção':
    'Open promotion',
  'Visitar o site':
    'Visit the website',
  'Conversar no WhatsApp':
    'Chat on WhatsApp',
  'Ver benefício':
    'See benefit',
  'Participar':
    'Take part',
  'Escreva o título.':
    'Write the title.',
  'Título com até 60 letras.':
    'Title up to 60 characters.',
  'Escreva o texto do anúncio.':
    'Write the ad text.',
  'Texto com até 280 letras.':
    'Text up to 280 characters.',
  'Descrição com até 600 letras.':
    'Description up to 600 characters.',
  'Adicione pelo menos uma imagem.':
    'Add at least one image.',
  'O carrossel precisa de 2 a 10 imagens.':
    'The carousel needs 2 to 10 images.',
  'O story aceita até 5 imagens.':
    'A story accepts up to 5 images.',
  'Imagens do story precisam ser verticais.':
    'Story images must be vertical.',
  'Vídeo com até 30 segundos.':
    'Video up to 30 seconds.',
  'Escolha o botão de ação.':
    'Choose the action button.',
  'Use um endereço que comece com https://.':
    'Use an address that starts with https://.',
  'Informe o WhatsApp com DDD.':
    'Enter the WhatsApp number with area code.',
  'Anúncios não podem usar desaparecimentos, alertas ou casos.':
    'Ads cannot use disappearances, alerts or cases.',
  'Anúncios não podem imitar avisos de segurança do app.':
    'Ads cannot imitate the app\'s safety notices.',
  'Promessas como "grátis", "garantido" ou "100%" serão conferidas pela equipe.':
    'Claims like "free", "guaranteed" or "100%" will be checked by the team.',
  'Rascunho':
    'Draft',
  'Alterações solicitadas':
    'Changes requested',
  'Aprovada':
    'Approved',
  'Reprovada':
    'Rejected',
  'Agendada':
    'Scheduled',
  'Suspensa':
    'Suspended',
  'Tornar a marca conhecida':
    'Brand awareness',
  'Visitas ao estabelecimento':
    'Store visits',
  'Conversas no WhatsApp':
    'WhatsApp conversations',
  'Divulgar serviços':
    'Promote services',
  'Divulgar promoções':
    'Promote offers',
  'Campanha social':
    'Social campaign',
  'Divulgar eventos':
    'Promote events',
  'Formato':
    'Format',
  'Imagens':
    'Images',
  'Conteúdo':
    'Content',
  'Região':
    'Region',
  'Período e orçamento':
    'Period and budget',
  'Prévia':
    'Preview',
  'Envio':
    'Submission',
  'Análise':
    'Review',
  'O início não pode ser no passado.':
    'The start cannot be in the past.',
  'O fim precisa ser depois do início.':
    'The end must be after the start.',
  'A campanha precisa de pelo menos 1 dia.':
    'The campaign needs at least 1 day.',
  'A campanha pode durar até 90 dias.':
    'The campaign can last up to 90 days.',
  'Orçamento mínimo de R$ 10,00.':
    'Minimum budget of R$ 10.00.',
  'Orçamento acima do limite.':
    'Budget above the limit.',
  'Use datas no formato DD/MM/AAAA.':
    'Use dates in the DD/MM/YYYY format.',
  'Esta segmentação não é permitida.':
    'This targeting is not allowed.',
  'Informe o estado, a cidade, a região ou um raio.':
    'Enter the state, city, region or a radius.',
  'O raio vai de 1 a 50 km.':
    'The radius goes from 1 to 50 km.',
  'Para usar raio, escolha o ponto central.':
    'To use a radius, choose the center point.',
  'Interesse inválido.':
    'Invalid interest.',
  'Esporte':
    'Sports',
  'Cultura':
    'Culture',
  'Compras':
    'Shopping',
  'Voluntariado':
    'Volunteering',
  'Cupom':
    'Coupon',
  'Desconto':
    'Discount',
  'Oferta':
    'Offer',
  'Serviço gratuito':
    'Free service',
  'Condição especial':
    'Special terms',
  'Promoção por tempo limitado':
    'Limited-time promotion',
  'Ainda não começou':
    'Not started yet',
  'Disponível':
    'Available',
  'Esgotado':
    'Sold out',
  'Expirado':
    'Expired',
  'Oferta vencida ou indisponível':
    'Expired or unavailable offer',
  'Propaganda enganosa':
    'Misleading advertising',
  'Conteúdo inadequado':
    'Inappropriate content',
  'Suspeita de golpe':
    'Suspected scam',
  'Patrocinador institucional':
    'Institutional sponsor',
  'Parceiro estratégico':
    'Strategic partner',
  'Apoiador social':
    'Social supporter',
  'Parceiro tecnológico':
    'Technology partner',
  'Parceiro de divulgação':
    'Outreach partner',
  'Apoiador de campanhas':
    'Campaign supporter',
  'Parceiro regional':
    'Regional partner',
  'Apoia a manutenção do Encontra-me como um todo.':
    'Supports keeping Encontra-me running as a whole.',
  'Constrói junto ações de longo prazo.':
    'Builds long-term actions together.',
  'Apoia a causa com recursos ou voluntariado.':
    'Supports the cause with resources or volunteering.',
  'Cede tecnologia, infraestrutura ou conhecimento técnico.':
    'Provides technology, infrastructure or technical expertise.',
  'Ajuda a levar o app e as campanhas a mais pessoas.':
    'Helps bring the app and campaigns to more people.',
  'Apoia campanhas específicas de prevenção e conscientização.':
    'Supports specific prevention and awareness campaigns.',
  'Apoia a presença do Encontra-me numa cidade ou região.':
    'Supports Encontra-me\'s presence in a city or region.',
  'Prospecção':
    'Prospecting',
  'Em negociação':
    'In negotiation',
  'Patrocínio anual':
    'Annual sponsorship',
  'Patrocínio de campanhas':
    'Campaign sponsorship',
  'Apoio tecnológico':
    'Technology support',
  'Financiamento de infraestrutura':
    'Infrastructure funding',
  'Expansão regional':
    'Regional expansion',
  'Programas de impacto social':
    'Social impact programs',
  'Empresa privada':
    'Private company',
  'Instituição financeira':
    'Financial institution',
  'Fundação':
    'Foundation',
  'Instituição pública':
    'Public institution',
  'Organização de proteção':
    'Protection organization',
  'Empresa de tecnologia':
    'Technology company',
  'Operadora de telecomunicações':
    'Telecom operator',
  'Instituição de pesquisa':
    'Research institution',
  'Organização de responsabilidade social':
    'Social responsibility organization',
  'Logotipo na página de parceiros':
    'Logo on the partners page',
  'Relatório de impacto':
    'Impact report',
  'Menção em campanha':
    'Mention in a campaign',
  'Participação em evento':
    'Participation in an event',
  'Selo de apoiador':
    'Supporter badge',
  'Básico':
    'Basic',
  'Pro':
    'Pro',
  'Premium':
    'Premium',
  'Perfil da empresa':
    'Business profile',
  'Fotos':
    'Photos',
  'Presença em "Perto de você"':
    'Presence in "Near you"',
  'Promoções e benefícios':
    'Offers and benefits',
  'Estatísticas':
    'Statistics',
  'Campanhas avançadas':
    'Advanced campaigns',
  'Várias unidades':
    'Multiple locations',
  'Relatórios completos':
    'Full reports',
  'Gestão da equipe':
    'Team management',
  'O preço não pode ser negativo.':
    'The price cannot be negative.',
  'Os limites precisam ser números inteiros (unidades e equipe a partir de 1).':
    'Limits must be whole numbers (locations and team from 1).',
  'Todo plano inclui o perfil da empresa.':
    'Every plan includes the business profile.',
  'Comercial':
    'Business',
  'Empresas, campanhas, denúncias, planos, parceiros e histórico.':
    'Businesses, campaigns, reports, plans, partners and history.',
  'Anúncio não encontrado.':
    'Ad not found.',
  'Período da campanha terminou.':
    'The campaign period has ended.',
  'Seu papel na equipe não permite esta ação.':
    'Your team role does not allow this action.',
  'Escreva a justificativa (pelo menos 10 letras).':
    'Write the justification (at least 10 characters).',
  'Cadastre a empresa primeiro.':
    'Register the business first.',
  'Seu papel na empresa não permite esta ação.':
    'Your role in the business does not allow this action.',
  'Campanha não encontrada.':
    'Campaign not found.',
  'Opção inválida.':
    'Invalid option.',
  'Benefício não encontrado.':
    'Benefit not found.',
  'Dados alterados: envie de novo para verificação.':
    'Details changed: send for verification again.',
  'Complete o cadastro (todos os campos obrigatórios e o logotipo) antes de enviar.':
    'Complete the registration (all required fields and the logo) before sending.',
  'Este cadastro não pode ser enviado agora.':
    'This registration cannot be sent now.',
  'Confira a região da campanha.':
    'Check the campaign region.',
  'Esta ação é da equipe.':
    'This action belongs to the team.',
  'A empresa precisa estar verificada para enviar campanhas.':
    'The business must be verified to submit campaigns.',
  'Confira o conteúdo do anúncio.':
    'Check the ad content.',
  'Confira o período e o orçamento.':
    'Check the period and budget.',
  'O plano da empresa chegou ao limite de campanhas ativas.':
    'The business plan has reached its active campaign limit.',
  'Esta ação não vale para o estado atual da campanha.':
    'This action does not apply to the campaign\'s current status.',
  'Esta ação não vale para o estado atual da empresa.':
    'This action does not apply to the business\'s current status.',
  'Empresa suspensa pela equipe.':
    'Business suspended by the team.',
  'Denúncia não encontrada.':
    'Report not found.',
  'Faltam documentos':
    'Documents missing',
  'Envie o cartão CNPJ e o documento do responsável antes de enviar.':
    'Upload the CNPJ card and the ID of the person in charge before submitting.',
  'Nenhum benefício enviado pelas empresas.':
    'No benefits submitted by companies.',
  'Aprovado':
    'Approved',
  'Ver como':
    'View as',
  'Lista':
    'List',
  'Mapa':
    'Map',
  'Toque num marcador para ver o local.':
    'Tap a marker to see the place.',
  'Escreva o título do benefício.':
    'Write the benefit title.',
  'Escreva as regras (pelo menos 20 letras).':
    'Write the rules (at least 20 characters).',
  'Use datas válidas: o fim precisa ser depois do início.':
    'Use valid dates: the end must be after the start.',
  'O benefício pode durar até 180 dias.':
    'A benefit can last up to 180 days.',
  'Desconto entre 1% e 100%.':
    'Discount between 1% and 100%.',
  'A quantidade precisa ser um número inteiro.':
    'The quantity must be a whole number.',
  'Confira o e-mail.':
    'Check the email.',
  'Escolha o papel.':
    'Choose the role.',
  'Esta pessoa já está na equipe.':
    'This person is already on the team.',
  'O plano da empresa chegou ao limite de pessoas na equipe.':
    'The company plan has reached its team size limit.',
  'Obrigatório':
    'Required',
  'Opcional':
    'Optional',
  'Enviado':
    'Sent',
  'Foto ou imagem do documento, até 2 MB. Só a equipe da Nexora Prism vê.':
    'Photo or image of the document, up to 2 MB. Only the Nexora Prism team sees it.',
  'Salve o cadastro para enviar os documentos.':
    'Save the registration to upload the documents.',
  'Novo benefício':
    'New benefit',
  'Tipo de benefício':
    'Benefit type',
  'Regras e como usar':
    'Rules and how to use it',
  'Desconto (%)':
    'Discount (%)',
  'Quantidade (opcional)':
    'Quantity (optional)',
  'Nada aparece para as pessoas antes da aprovação da equipe.':
    'Nothing is shown to people before the team approves it.',
  'Benefícios ficam disponíveis depois que a empresa é verificada.':
    'Benefits become available after the company is verified.',
  'O plano da empresa não inclui promoções e benefícios.':
    'The company plan does not include promotions and benefits.',
  'Nenhum benefício criado ainda.':
    'No benefits created yet.',
  'Retirar':
    'Remove',
  '{count} de {limit} pessoas no plano.':
    '{count} of {limit} people on the plan.',
  'Não foi possível carregar a equipe.':
    'Couldn\'t load the team.',
  'Você':
    'You',
  'Convite pendente':
    'Invite pending',
  'Tirar da equipe':
    'Remove from team',
  'E-mail da pessoa':
    'Person\'s email',
  'Papel':
    'Role',
  'Convidar':
    'Invite',
  'Editor cria e envia campanhas e benefícios. Somente leitura vê resultados. Só o responsável mexe no cadastro e na equipe.':
    'Editors create and submit campaigns and benefits. Read-only members see results. Only the person in charge changes the registration and the team.',
  'Benefício enviado':
    'Benefit submitted',
  'A equipe confere antes de aparecer para as pessoas.':
    'The team reviews it before it is shown to people.',
  'Retirar este benefício?':
    'Remove this benefit?',
  'Ele sai da lista de benefícios e não volta.':
    'It leaves the benefits list and does not come back.',
  'Convite registrado só na demonstração':
    'Invite recorded in the demo only',
  'Nenhum e-mail foi enviado.':
    'No email was sent.',
  'Convite enviado':
    'Invite sent',
  'A pessoa recebe o convite por e-mail e entra na equipe ao aceitar.':
    'The person gets the invite by email and joins the team after accepting.',
  'Tirar {email} da equipe?':
    'Remove {email} from the team?',
  'Novidades em teste':
    'New features in testing',
  'Instagram da Nexora Prism':
    'Nexora Prism on Instagram',
  'Oi! Explico como usar o Encontra-me e abro a tela certa para você. Em perigo agora, ligue 190.':
    'Hi! I explain how to use Encontra-me and open the right screen for you. In danger right now? Call 190.',
  'Preferências salvas':
    'Preferences saved',
  'Nesta demonstração, elas ficam só nesta tela e não mudam as notificações do aparelho.':
    'In this demo they stay on this screen only and do not change the device notifications.',
  'Pedido registrado na demonstração':
    'Request recorded in the demo',
  'Protocolo fictício {protocol}. Nada foi enviado à equipe; na versão real, a equipe responde por aqui.':
    'Fictitious reference {protocol}. Nothing was sent to the team; in the real version, the team replies here.',
  'Demonstração de uma atualização futura. Os dados são fictícios e nada é enviado a ninguém.':
    'Demo of a future update. The data is fictitious and nothing is sent to anyone.',
  'Desaparecimentos perto de você':
    'Disappearances near you',
  'Casos que você acompanha':
    'Cases you follow',
  'Resumo do dia':
    'Daily summary',
  'Na hora':
    'Right away',
  'Resumo diário':
    'Daily summary',
  'Som':
    'Sound',
  'Vibrar':
    'Vibrate',
  'Silencioso':
    'Silent',
  'Divulgação pausada':
    'Sharing paused',
  'Confirmado pela equipe':
    'Confirmed by the team',
  'Descartado':
    'Dismissed',
  'Corrigir uma informação':
    'Correct some information',
  'A pessoa foi encontrada':
    'The person was found',
  'Pausar a divulgação':
    'Pause sharing',
  'Atendido':
    'Done',
  'Recusado':
    'Declined',
  'Alertas':
    'Alerts',
  'Divulgação':
    'Sharing',
  'Campanhas sociais':
    'Social campaigns',
  'Padrão':
    'Default',
  'Satélite':
    'Satellite',
  'Relevo':
    'Terrain',
  'Encontrados':
    'Found',
  'Como comunicar um desaparecimento?':
    'How do I report a disappearance?',
  'Vi alguém parecido com um caso':
    'I saw someone who looks like a case',
  'Como divulgar um caso?':
    'How do I share a case?',
  'Revisar a descrição':
    'Review the description',
  'Como receber avisos perto de mim?':
    'How do I get notices near me?',
  'Meus dados ficam seguros?':
    'Is my data safe?',
  'Central de alertas':
    'Alert center',
  'Histórico dos avisos e o que, onde e como você quer receber.':
    'History of notices and what, where and how you want to receive them.',
  'Painel da família':
    'Family dashboard',
  'Para quem cadastrou um caso: avistamentos, atualizações e pedidos à equipe.':
    'For whoever registered a case: sightings, updates and requests to the team.',
  'Mapa inteligente':
    'Smart map',
  'Relevo, filtro por situação e agrupamento dos pins próximos.':
    'Terrain, status filter and grouping of nearby pins.',
  'Assistente de orientação':
    'Guidance assistant',
  'Respostas prontas que levam à tela certa. Não é IA.':
    'Ready-made answers that take you to the right screen. Not AI.',
  'Transparência':
    'Transparency',
  'Números do app, sempre dizendo se são medidos ou estimados.':
    'App numbers, always saying whether they are measured or estimated.',
  'agora':
    'now',
  'há {count} min':
    '{count} min ago',
  'há {count} h':
    '{count} h ago',
  'ontem':
    'yesterday',
  'há {count} dias':
    '{count} days ago',
  'Demonstração: respostas prontas, sem inteligência artificial. Entende perguntas em português e nada da conversa é guardado.':
    'Demo: ready-made answers, no artificial intelligence. It understands questions in Portuguese and nothing from the chat is stored.',
  'Isso eu não faço':
    'I don\'t do that',
  'Escreva sua pergunta':
    'Write your question',
  'Sua pergunta':
    'Your question',
  'Seções da central':
    'Center sections',
  'Avisos ({count})':
    'Notices ({count})',
  'Preferências':
    'Preferences',
  'Não foi possível carregar os avisos.':
    'Couldn\'t load the notices.',
  'Nenhum aviso por enquanto.':
    'No notices yet.',
  'Desaparecimentos aparecem primeiro.':
    'Disappearances come first.',
  'Marcar todos como lidos':
    'Mark all as read',
  'Abre o caso':
    'Opens the case',
  '+{count} igual':
    '+{count} similar',
  'Não lido':
    'Unread',
  'Não foi possível carregar as preferências.':
    'Couldn\'t load the preferences.',
  'Onde':
    'Where',
  'Região dos avisos':
    'Notice area',
  'Onde eu estiver':
    'Wherever I am',
  'Cidade e bairro':
    'City and neighborhood',
  'Bairro (opcional)':
    'Neighborhood (optional)',
  'Distância':
    'Distance',
  'O quê':
    'What',
  'Escolha pelo menos um tipo de aviso.':
    'Choose at least one type of notice.',
  'Nunca há publicidade entre os avisos.':
    'There is never advertising among the notices.',
  'Quando e como':
    'When and how',
  'Desaparecimentos chegam sempre na hora e, no silencioso, ainda vibram.':
    'Disappearances always arrive right away and, on silent, still vibrate.',
  'Frequência':
    'Frequency',
  'Salvar preferências':
    'Save preferences',
  'Demonstração de uma atualização futura, numa área fixa de exemplo. O mapa do Início continua igual.':
    'Demo of a future update, in a fixed sample area. The Home map stays the same.',
  'Situação':
    'Status',
  'Não foi possível carregar o mapa.':
    'Couldn\'t load the map.',
  'Nenhum caso com essa situação nesta área.':
    'No cases with this status in this area.',
  '{count} casos no mapa · {groups} grupos (toque num grupo para separar)':
    '{count} cases on the map · {groups} groups (tap a group to split it)',
  '{count} casos no mapa':
    '{count} cases on the map',
  'Camadas':
    'Layers',
  'Tipo de mapa':
    'Map type',
  'Agrupar pins próximos':
    'Group nearby pins',
  'Junta casos muito perto um do outro num círculo com o número.':
    'Joins cases very close to each other in a circle with the number.',
  'Regiões com mais casos':
    'Areas with the most cases',
  'Só a contagem por bairro; nenhum endereço.':
    'Only the count per neighborhood; no addresses.',
  'Casos que você cadastrou ou pelos quais é responsável.':
    'Cases you registered or are responsible for.',
  'Não foi possível carregar seus casos.':
    'Couldn\'t load your cases.',
  'Você ainda não cadastrou nenhum caso.':
    'You haven\'t registered any cases yet.',
  'desde {date}':
    'since {date}',
  'Não foi possível abrir o caso.':
    'Couldn\'t open the case.',
  'Caso não encontrado.':
    'Case not found.',
  'Cartaz':
    'Poster',
  'Relatos':
    'Reports',
  'Confirmados':
    'Confirmed',
  'Avistamentos':
    'Sightings',
  'Quem relatou e o local exato não aparecem aqui. A descrição aparece depois que a equipe confirma.':
    'Who reported and the exact place do not appear here. The description appears after the team confirms it.',
  'Pedidos à equipe':
    'Requests to the team',
  'O que você precisa?':
    'What do you need?',
  'Pedido em análise':
    'Request under review',
  'Indisponível':
    'Unavailable',
  'Conte para a equipe':
    'Tell the team',
  'Conte em pelo menos 10 caracteres.':
    'Write at least 10 characters.',
  'O caso só é encerrado depois que a equipe confirma com você.':
    'The case is only closed after the team confirms it with you.',
  'Enviar pedido':
    'Send request',
  'O que está sendo preparado para as próximas versões. Toque para experimentar.':
    'What is being prepared for the next versions. Tap to try it.',
  'Pede login':
    'Requires sign-in',
  'Buscar pessoas desaparecidas, receber alertas e pedir ajuda continuam gratuitos.':
    'Searching for missing people, getting alerts and asking for help remain free.',
  'menos de {count}':
    'fewer than {count}',
  'Não foi possível carregar os números.':
    'Couldn\'t load the numbers.',
  'Ainda não há números publicados.':
    'No numbers published yet.',
  'atualizado em {date}':
    'updated on {date}',
  'Medido':
    'Measured',
  'Estimado':
    'Estimated',
  'Fonte: {source}':
    'Source: {source}',
  'Como estimamos: {method}':
    'How we estimate: {method}',
  'Como os números são publicados':
    'How the numbers are published',
  '• Todo número diz se foi medido ou estimado, e de onde vem.':
    '• Every number says whether it was measured or estimated, and where it comes from.',
  '• Estimativa sem método explicado não é publicada.':
    '• An estimate without an explained method is not published.',
  '• Abaixo de 10, aparece "menos de 10", para ninguém ser identificado.':
    '• Below 10, it shows "fewer than 10", so no one can be identified.',
  '• Nenhum número traz nome, foto ou local de uma pessoa.':
    '• No number carries a person\'s name, photo or location.',
  'Procure {handle} no Instagram.':
    'Look for {handle} on Instagram.',
  'Painel do caso':
    'Case dashboard',
  'Meus casos':
    'My cases',
  'Encontra-me NEXT':
    'Encontra-me NEXT',
  'Documento inválido.':
    'Invalid document.',
  'Envie uma imagem do documento.':
    'Upload an image of the document.',
  'O documento deve ter no máximo 2 MB.':
    'The document must be 2 MB at most.',
  'A empresa precisa estar verificada para criar benefícios.':
    'The company must be verified to create benefits.',
  'Confira os dados do benefício.':
    'Check the benefit details.',
  'Confira o e-mail e o papel.':
    'Check the email and the role.',
  'Pessoa não encontrada.':
    'Person not found.',
  'O responsável não pode sair da própria equipe.':
    'The person in charge cannot leave their own team.',
  'Este benefício já foi analisado.':
    'This benefit has already been reviewed.',
  'Novo caso perto de você':
    'New case near you',
  'Novo caso na sua região':
    'New case in your area',
  'Atualização num caso que você acompanha':
    'Update on a case you follow',
  'Novo avistamento num caso que você acompanha':
    'New sighting on a case you follow',
  'Novo aviso de segurança perto de você':
    'New safety notice near you',
  'Toque para ver o caso e ajudar a divulgar.':
    'Tap to see the case and help share it.',
  'Um caso novo foi aprovado pela equipe na sua região.':
    'A new case was approved by the team in your area.',
  'A situação do caso mudou. Toque para ver.':
    'The case status changed. Tap to see.',
  'A equipe confirmou um novo avistamento.':
    'The team confirmed a new sighting.',
  'Um aviso sobre o lugar foi confirmado por moradores.':
    'A notice about the place was confirmed by residents.',
  'Casos novos e atualizações da sua região nas últimas 24 horas.':
    'New cases and updates in your area in the last 24 hours.',
  'Caso cadastrado e enviado para a equipe.':
    'Case registered and sent to the team.',
  'Caso aprovado e publicado.':
    'Case approved and published.',
  'Avistamento confirmado pela equipe.':
    'Sighting confirmed by the team.',
  'Novo relato recebido, em análise.':
    'New report received, under review.',
  'Alertas publicados':
    'Alerts published',
  'Cadastros aprovados pela equipe':
    'Registrations approved by the team',
  'Casos encerrados como "Encontrado"':
    'Cases closed as "Found"',
  'Avistamentos recebidos':
    'Sightings received',
  'Relatos enviados pelo app':
    'Reports sent through the app',
  'Avistamentos em análise agora':
    'Sightings under review now',
  'Alcance das divulgações':
    'Reach of shares',
  'Compartilhamentos feitos pelo app':
    'Shares made through the app',
  'Compartilhamentos multiplicados pela média de visualizações por link':
    'Shares multiplied by the average views per link',
  'Empresas apoiadoras autorizadas':
    'Authorized supporting companies',
  'Contratos e autorizações de marca':
    'Contracts and brand authorizations',
  'Campanhas sociais realizadas':
    'Social campaigns held',
  'Registro da equipe':
    'Team records',
  'Pessoas alcançadas nas ruas':
    'People reached in the streets',
  'Cartazes':
    'Posters',
  'Se você está em perigo agora, ligue 190 (Polícia). Violência contra a mulher: 180. O botão abaixo abre o "Pedir ajuda".':
    'If you are in danger now, call 190 (Police). Violence against women: 180. The button below opens "Get help".',
  'Para comunicar um desaparecimento, use "Cadastrar". Tenha em mãos uma foto recente, a roupa que a pessoa usava, onde e quando foi vista pela última vez. Para menores de 18, o boletim de ocorrência é obrigatório. Avise também a polícia: o app não avisa as autoridades sozinho.':
    'To report a disappearance, use "Register". Have a recent photo, the clothes the person was wearing, and where and when they were last seen. For people under 18, a police report is required. Also tell the police: the app does not notify the authorities by itself.',
  'Abra o caso no mapa ou na busca e toque em "Vi essa pessoa por perto". Conte onde, quando e como a pessoa estava. Não se aproxime se houver risco: ligue 190.':
    'Open the case on the map or in search and tap "I saw this person nearby". Say where, when and how the person looked. Don\'t approach if there is risk: call 190.',
  'O Encontra-me mostra casos de pessoas desaparecidas aprovados pela equipe, recebe avistamentos e ajuda a divulgar. A Central de Ajuda tem as respostas completas.':
    'Encontra-me shows missing-person cases approved by the team, receives sightings and helps share them. The Help Center has the full answers.',
  'Na página do caso, use "Divulgar este caso" ou o cartaz com QR Code. O link sempre mostra a situação atual do caso.':
    'On the case page, use "Share this case" or the poster with a QR Code. The link always shows the current status of the case.',
  'Na Central de alertas você escolhe a região, os tipos de aviso, a frequência e o som. Avisos de desaparecimento vêm sempre primeiro.':
    'In the Alert center you choose the area, the types of notice, the frequency and the sound. Disappearance notices always come first.',
  'O uso do app não é anônimo, e dados podem ser entregues às autoridades com ordem judicial. Seus dados não são vendidos. As regras completas estão em "Regras de uso e privacidade".':
    'Using the app is not anonymous, and data may be handed to the authorities with a court order. Your data is not sold. The full rules are in "Terms of use and privacy".',
  'Cole aqui a descrição da pessoa que eu aponto o que costuma ajudar a reconhecer: roupa, altura, cabelo, sinais, local e horário.':
    'Paste the person\'s description here and I\'ll point out what usually helps recognize them: clothes, height, hair, marks, place and time.',
  'Abrir "Pedir ajuda"':
    'Open "Get help"',
  'Abrir "Cadastrar"':
    'Open "Register"',
  'Ir para o mapa':
    'Go to the map',
  'Abrir a Central de Ajuda':
    'Open the Help Center',
  'Ver regras e privacidade':
    'See terms and privacy',
  'Abrir Configurações':
    'Open Settings',
  'Abrir a Central de alertas':
    'Open the Alert center',
  'Abrir Meus casos':
    'Open My cases',
  'Não consigo confirmar se uma pessoa é quem está desaparecida, nem comparar rostos. Se você acha que viu alguém, envie um avistamento: a equipe e as autoridades analisam.':
    'I can\'t confirm whether someone is the missing person, nor compare faces. If you think you saw someone, send a sighting: the team and the authorities review it.',
  'Eu não encerro alertas. Quem cadastrou pode pedir o encerramento em "Meus casos", e a equipe confirma antes.':
    'I don\'t close alerts. Whoever registered the case can request closing it in "My cases", and the team confirms first.',
  'Não posso apontar culpados. Se você tem uma informação sobre o caso, procure a polícia (190) ou envie um avistamento.':
    'I can\'t point to anyone as guilty. If you have information about the case, contact the police (190) or send a sighting.',
  'Não compartilho dados pessoais de famílias nem de quem relatou. Para falar sobre um caso, use o próprio caso no app.':
    'I don\'t share personal data of families or of people who reported. To talk about a case, use the case itself in the app.',
  'roupa':
    'clothes',
  'altura':
    'height',
  'cabelo':
    'hair',
  'sinais (tatuagem, cicatriz, óculos)':
    'marks (tattoo, scar, glasses)',
  'local':
    'place',
  'horário':
    'time',
  'Confira as preferências.':
    'Check the preferences.',
  'Confira o pedido.':
    'Check the request.',
  'Últimos 30 dias (exemplo)':
    'Last 30 days (sample)',
  'A descrição está completa. Confira também se a foto é recente e nítida.':
    'The description is complete. Also check that the photo is recent and sharp.',
  'Pode ajudar incluir:':
    'It may help to include:',
  'Ainda não sei responder isso. Posso ajudar a comunicar um desaparecimento, enviar um avistamento, divulgar um caso, ajustar avisos ou revisar uma descrição.':
    'I don\'t know how to answer that yet. I can help report a disappearance, send a sighting, share a case, adjust notices or review a description.',
};
