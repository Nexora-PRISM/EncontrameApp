/**
 * Traducciones al español, indexadas por el texto original en portugués (el texto fuente de la app).
 * Tras crear o cambiar un texto en la app, ejecuta `npm run i18n:check` (scripts/check-i18n.js).
 * Los nombres propios y de la marca (Encontra-me, Sofia, WhatsApp, CPF…) se mantienen a propósito.
 */
export const es: Readonly<Record<string, string>> = {
  // components/bottom-bar.tsx
  'Pedir ajuda': 'Pedir ayuda',
  'Mostra os números de emergência e como comunicar um desaparecimento':
    'Muestra los números de emergencia y cómo comunicar una desaparición',
  'Início': 'Inicio',
  'Cadastrar': 'Registrar',
  // components/brand-field.tsx
  '{label}, obrigatório': '{label}, obligatorio',
  // components/brand-map.tsx
  'Você está aqui': 'Estás aquí',
  // components/brand-map.web.tsx
  'Defina EXPO_PUBLIC_GOOGLE_MAPS_WEB_API_KEY no ambiente':
    'Define EXPO_PUBLIC_GOOGLE_MAPS_WEB_API_KEY en el entorno',
  'Não foi possível carregar o mapa': 'No se pudo cargar el mapa',
  // components/brand-select.tsx
  'Escolher': 'Elegir',
  // components/chat-typing-dots.tsx
  'Sofia está escrevendo': 'Sofia está escribiendo',
  // components/emergency-sheet.tsx
  'Fechar': 'Cerrar',
  'Escolha o que está acontecendo.': 'Elige lo que está pasando.',
  'Acionar alerta de emergência. Contagem de 10 segundos, com opção de cancelar.':
    'Activar alerta de emergencia. Cuenta regresiva de 10 segundos, con opción de cancelar.',
  'Acionar alerta de emergência': 'Activar alerta de emergencia',
  'Contagem de 10 segundos para cancelar. Depois abre o 190 e deixa sua localização pronta para seus contatos.':
    'Cuenta regresiva de 10 segundos para cancelar. Después abre el 190 y deja tu ubicación lista para tus contactos.',
  'Perigo agora — ligar': 'Peligro ahora — llamar',
  'Ligar {number}, {name}. {when}': 'Llamar al {number}, {name}. {when}',
  'Ligar {number}, {name}': 'Llamar al {number}, {name}',
  'Não foi possível abrir o telefone. Ligue manualmente para {number}.':
    'No se pudo abrir el teléfono. Marca el {number} manualmente.',
  'Abrindo o telefone para ligar para {number}. Se nada acontecer, disque {number} manualmente.':
    'Abriendo el teléfono para llamar al {number}. Si no pasa nada, marca el {number} manualmente.',
  'Avisar alguém de confiança': 'Avisar a alguien de confianza',
  'Compartilhar minha localização': 'Compartir mi ubicación',
  'Mande onde você está por WhatsApp, SMS ou outro aplicativo.':
    'Envía dónde estás por WhatsApp, SMS u otra aplicación.',
  'Desaparecimento': 'Desaparición',
  'Comunicar um desaparecimento': 'Comunicar una desaparición',
  'Cadastre a pessoa no app. Faça também o boletim de ocorrência — não é preciso esperar 24 horas.':
    'Registra a la persona en la app. Haz también la denuncia policial — no hace falta esperar 24 horas.',
  'Vi uma pessoa desaparecida': 'Vi a una persona desaparecida',
  'Encontre o caso e informe onde a viu. Se ela estiver em perigo, ligue 190.':
    'Busca el caso e informa dónde la viste. Si está en peligro, llama al 190.',
  'A ligação é feita pelo seu celular. O Encontra-me não avisa a polícia sozinho, e sua localização só chega aos seus contatos quando você envia a mensagem.':
    'La llamada se hace desde tu celular. Encontra-me no avisa a la policía por sí solo, y tu ubicación solo llega a tus contactos cuando envías el mensaje.',
  // components/google-auth-button.tsx
  'Continuar com Google': 'Continuar con Google',
  // components/map-my-location-fab.tsx
  'Centralizar na minha localização': 'Centrar en mi ubicación',
  // components/person-alert-icon.tsx
  'Alerta': 'Alerta',
  // components/register-fab.tsx
  'Cadastrar uma pessoa': 'Registrar a una persona',
  // components/screen-header.tsx
  'Voltar': 'Volver',
  // components/settings-list.tsx
  'Em breve': 'Próximamente',
  'em breve': 'próximamente',
  // components/sofia-fab.tsx
  'Conversar com a Sofia': 'Hablar con Sofia',
  // constants/emergency.ts
  'Polícia Militar': 'Policía Militar',
  'Você ou alguém está em perigo agora.': 'Tú u otra persona están en peligro ahora.',
  'Central de Atendimento à Mulher': 'Central de Atención a la Mujer',
  'Violência contra a mulher. 24 horas, gratuito.':
    'Violencia contra la mujer. 24 horas, gratuito.',
  'Disque Direitos Humanos': 'Línea de Derechos Humanos',
  'Violência ou risco contra criança ou adolescente.':
    'Violencia o riesgo contra un niño, niña o adolescente.',
  'SAMU': 'SAMU (ambulancia)',
  'Emergência médica.': 'Emergencia médica.',
  'Bombeiros': 'Bomberos',
  'Resgate e incêndio.': 'Rescate e incendio.',
  // constants/sofia-palettes.ts
  'Verde acolhedor': 'Verde acogedor',
  'Azul sereno': 'Azul sereno',
  'Lavanda suave': 'Lavanda suave',
  'Areia quente': 'Arena cálida',
  // features/ajuda/ajuda.controller.ts
  'Escreva pelo menos {MESSAGE_MIN} caracteres para podermos ajudar.':
    'Escribe al menos {MESSAGE_MIN} caracteres para que podamos ayudar.',
  // features/ajuda/help-content.ts
  'Crianças e mulheres': 'Niños y mujeres',
  'Primeiros passos': 'Primeros pasos',
  'Pessoas desaparecidas': 'Personas desaparecidas',
  'Avistamentos e mapa': 'Avistamientos y mapa',
  'Emergência': 'Emergencia',
  'Rotas e círculo familiar': 'Rutas y círculo familiar',
  'Cadastro, login e senha': 'Registro, inicio de sesión y contraseña',
  'Privacidade e localização': 'Privacidad y ubicación',
  'Segurança e golpes': 'Seguridad y estafas',
  'O Encontra-me é só para crianças e mulheres?': '¿Encontra-me es solo para niños y mujeres?',
  'Não. Qualquer pessoa pode usar o app e cadastrar quem desapareceu. A proteção de crianças e de mulheres é uma prioridade do projeto, por isso há atalhos e orientações específicas para elas.':
    'No. Cualquier persona puede usar la app y registrar a quien desapareció. La protección de niños y mujeres es una prioridad del proyecto, por eso hay atajos y orientaciones específicas para ellos.',
  'público todos prioridade': 'público todos prioridad',
  'Uma criança desapareceu. O que faço primeiro?': 'Un niño desapareció. ¿Qué hago primero?',
  'Ligue 190 e procure a delegacia mais próxima imediatamente. Não é preciso esperar 24 horas: a lei determina que a busca por crianças e adolescentes desaparecidos comece logo após a comunicação. Depois, cadastre a criança no app com uma foto recente.':
    'Llama al 190 y ve a la comisaría más cercana de inmediato. No hace falta esperar 24 horas: la ley brasileña determina que la búsqueda de niños y adolescentes desaparecidos empiece apenas se comunica. Después, registra al niño en la app con una foto reciente.',
  'criança filho filha menor desaparecida 24 horas':
    'niño niña hijo hija menor desaparecido 24 horas',
  'Estou sofrendo violência. Para onde ligo?': 'Estoy sufriendo violencia. ¿A dónde llamo?',
  'Em perigo agora, ligue 190. Para orientação e denúncia de violência contra a mulher, ligue 180 (Central de Atendimento à Mulher, 24 horas e gratuito). Os dois números estão no botão vermelho "Pedir ajuda".':
    'Si estás en peligro ahora, llama al 190. Para orientación y denuncias de violencia contra la mujer, llama al 180 (Central de Atención a la Mujer, 24 horas y gratuito). Los dos números están en el botón rojo "Pedir ayuda".',
  'violência doméstica mulher 180 agressão': 'violencia doméstica mujer 180 agresión',
  'O que é medida protetiva?': '¿Qué es una medida de protección?',
  'É uma proteção que a Justiça pode dar à mulher em situação de violência doméstica, como afastar o agressor. O pedido pode ser feito na delegacia, de preferência na Delegacia da Mulher (Lei Maria da Penha).':
    'Es una protección que la Justicia puede dar a la mujer en situación de violencia doméstica, como alejar al agresor. Se puede pedir en la comisaría, de preferencia en la Comisaría de la Mujer (Ley Maria da Penha).',
  'maria da penha protetiva delegacia mulher': 'maria da penha medida protección comisaría mujer',
  'Como denuncio risco ou violência contra uma criança?':
    '¿Cómo denuncio un riesgo o violencia contra un niño?',
  'Ligue 100 (Disque Direitos Humanos), gratuito. Se a criança estiver em perigo agora, ligue 190. Você também pode procurar o Conselho Tutelar da sua cidade.':
    'Llama al 100 (Línea de Derechos Humanos), gratuito. Si el niño está en peligro ahora, llama al 190. También puedes acudir al Consejo Tutelar (Conselho Tutelar) de tu ciudad.',
  'criança abuso violência conselho tutelar 100': 'niño abuso violencia consejo tutelar 100',
  'Que cuidados tomar ao divulgar uma criança?':
    '¿Qué cuidados tener al difundir el caso de un niño?',
  'Use uma foto recente só do rosto, sem uniforme ou nome da escola. Não publique endereço, rotina, escola nem documentos. Ao divulgar em redes sociais, inclua só o essencial: nome, foto, cidade e data.':
    'Usa una foto reciente solo del rostro, sin uniforme ni nombre de la escuela. No publiques dirección, rutina, escuela ni documentos. Al difundir en redes sociales, incluye solo lo esencial: nombre, foto, ciudad y fecha.',
  'foto imagem criança exposição escola': 'foto imagen niño exposición escuela',
  'O que é o Encontra-me?': '¿Qué es Encontra-me?',
  'É um aplicativo de mobilização social para ajudar a encontrar pessoas desaparecidas. Você pode ver casos perto de você no mapa, cadastrar uma pessoa desaparecida e informar onde viu alguém. O Encontra-me é um produto da Nexora Prism.':
    'Es una aplicación de movilización social para ayudar a encontrar personas desaparecidas. Puedes ver casos cerca de ti en el mapa, registrar a una persona desaparecida e informar dónde viste a alguien. Encontra-me es un producto de Nexora Prism.',
  'sobre app objetivo': 'sobre app objetivo',
  'Como vejo pessoas desaparecidas perto de mim?': '¿Cómo veo personas desaparecidas cerca de mí?',
  'Como deixo o app claro ou escuro?': '¿Cómo pongo la app en modo claro u oscuro?',
  'No menu do Início (ícone de três linhas na barra inferior), em "Tema do app", escolha Auto, Claro ou Escuro. A mesma opção fica em Configurações › Aparência e acessibilidade. Auto (automático) acompanha o modo do celular.':
    'En el menú de Inicio (ícono de tres líneas en la barra inferior), en "Tema de la app", elige Auto, Claro u Oscuro. La misma opción está en Configuración › Apariencia y accesibilidad. Auto (automático) sigue el modo del celular.',
  'tema escuro claro modo noturno dark aparência cores':
    'tema oscuro claro modo nocturno apariencia colores',
  'Como mudo o idioma do app?': '¿Cómo cambio el idioma de la app?',
  'No menu do Início (barra inferior), em "Idioma", toque em PT (português), EN (inglês), ES (espanhol) ou Auto. A mesma opção fica em Configurações › Idioma. Auto segue o idioma do celular; se ele estiver em outro idioma, o app aparece em inglês. Não são traduzidos: o que as pessoas escrevem nos casos e nas conversas e as respostas da Sofia. Os números de emergência continuam os do Brasil (190, 180, 100, 192 e 193).':
    'En el menú de Inicio (barra inferior), en "Idioma", toca PT (portugués), EN (inglés), ES (español) o Auto. La misma opción está en Configuración › Idioma. Auto sigue el idioma del celular; si está en otro idioma, la app aparece en inglés. No se traducen: lo que las personas escriben en los casos y en las conversaciones, ni las respuestas de Sofia. Los números de emergencia siguen siendo los de Brasil (190, 180, 100, 192 y 193).',
  'idioma língua linguagem inglês espanhol português tradução english español language':
    'idioma lengua inglés español portugués traducción language',
  'Como cadastro uma pessoa desaparecida?': '¿Cómo registro a una persona desaparecida?',
  'Toque em "Cadastrar" na barra inferior, no botão laranja "Cadastrar pessoa" embaixo do mapa no computador, ou abra o menu e escolha "Cadastrar uma pessoa". Preencha o nome completo, a localidade onde a pessoa foi vista pela última vez, a idade e um telefone de contato. No fim do formulário, informe seu vínculo com a pessoa e confirme a declaração de veracidade. Foto, cidade, estado, país e características físicas são opcionais, mas ajudam muito. Depois do botão de enviar pode aparecer um anúncio horizontal, marcado como Anúncio.':
    'Toca "Registrar" en la barra inferior, el botón naranja "Registrar persona" debajo del mapa en la computadora, o abre el menú y elige "Registrar a una persona". Completa el nombre completo, el lugar donde la persona fue vista por última vez, la edad y un teléfono de contacto. Al final del formulario, indica tu vínculo con la persona y confirma la declaración de veracidad. Foto, ciudad, estado, país y características físicas son opcionales, pero ayudan mucho. Después del botón de enviar puede aparecer un anuncio horizontal, marcado como Anuncio.',
  'novo alerta cadastro registrar': 'nueva alerta registro registrar',
  'Como divulgo um caso?': '¿Cómo difundo un caso?',
  'Abra o caso e toque em "Divulgar este caso". O texto pronto — nome, idade, onde e quando a pessoa foi vista e características — abre no compartilhamento do celular para você mandar por WhatsApp ou redes sociais. Ele não inclui telefone nem endereço.':
    'Abre el caso y toca "Difundir este caso". El texto listo — nombre, edad, dónde y cuándo fue vista la persona y sus características — se abre en el menú para compartir del celular, para que lo envíes por WhatsApp o redes sociales. No incluye teléfono ni dirección.',
  'divulgar compartilhar whatsapp redes sociais espalhar':
    'difundir compartir whatsapp redes sociales',
  'Posso cadastrar sem ter conta?': '¿Puedo registrar sin tener cuenta?',
  'Sim, mas o cadastro fica salvo só neste aparelho e aparece como "Cadastro pendente" — ninguém mais o vê. Para enviá-lo, entre na sua conta e toque em "Revisar e enviar" no próprio cadastro ou em Meu perfil: você confere os dados, completa o que faltar e confirma a declaração. Nada é enviado sem essa revisão, nem quando alguém entra numa conta neste aparelho. Você pode apagar esses cadastros em Configurações > Privacidade e localização.':
    'Sí, pero el registro queda guardado solo en este dispositivo y aparece como "Registro pendiente" — nadie más lo ve. Para enviarlo, entra en tu cuenta y toca "Revisar y enviar" en el propio registro o en Mi perfil: revisas los datos, completas lo que falte y confirmas la declaración. Nada se envía sin esa revisión, ni siquiera cuando alguien entra en una cuenta en este dispositivo. Puedes borrar esos registros en Configuración > Privacidad y ubicación.',
  'offline visitante pendente revisar enviar': 'sin conexión visitante pendiente revisar enviar',
  'Por que o app pede meu vínculo e o boletim de ocorrência?':
    '¿Por qué la app pide mi vínculo y la denuncia policial?',
  'Para proteger quem está desaparecido e evitar cadastros falsos ou feitos para perseguir alguém — por exemplo, uma mulher que se afastou para se proteger. Você informa seu vínculo com a pessoa e confirma que as informações são verdadeiras. Para crianças e adolescentes (menos de 18 anos), o número do boletim de ocorrência é obrigatório; para adultos, é recomendado. Não é preciso esperar 24 horas para registrar o boletim.':
    'Para proteger a quien está desaparecido y evitar registros falsos o hechos para perseguir a alguien — por ejemplo, una mujer que se alejó para protegerse. Indicas tu vínculo con la persona y confirmas que la información es verdadera. Para niños y adolescentes (menores de 18 años), el número de la denuncia policial (boletim de ocorrência) es obligatorio; para adultos, se recomienda. No hace falta esperar 24 horas para hacer la denuncia.',
  'boletim ocorrência bo vínculo declaração menor criança adolescente':
    'denuncia policial bo vínculo declaración menor niño adolescente',
  'O que significam as situações de cada caso?': '¿Qué significan las situaciones de cada caso?',
  'Cada caso mostra uma situação, como Pendente, Procurado, Alerta ou Encontrado. "Cadastro pendente" indica um cadastro que ainda está só no seu aparelho e não foi enviado.':
    'Cada caso muestra una situación, como Pendiente, En búsqueda, Alerta o Encontrado. "Registro pendiente" indica un registro que todavía está solo en tu dispositivo y no fue enviado.',
  'status pendente procurado alerta encontrado':
    'situación estado pendiente búsqueda alerta encontrado',
  'A pessoa foi encontrada. Como encerro o caso?':
    'La persona fue encontrada. ¿Cómo cierro el caso?',
  'Abra o caso e, no fim da página, toque em "Pedir correção ou atualização". Seu app de e-mail abre com a identificação do caso: conte o que mudou e envie. O pedido só chega à equipe quando você enviar o e-mail. O encerramento direto pelo app ainda não existe.':
    'Abre el caso y, al final de la página, toca "Pedir corrección o actualización". Tu app de correo se abre con la identificación del caso: cuenta lo que cambió y envía. El pedido solo llega al equipo cuando envías el correo. El cierre directo desde la app todavía no existe.',
  'encontrada localizada encerrar fechar': 'encontrada localizada cerrar terminar',
  'Como informo que vi uma pessoa?': '¿Cómo informo que vi a una persona?',
  'Abra o caso da pessoa e toque para informar um avistamento. Você pode usar sua localização atual, digitar o endereço ou ajustar o ponto no mapa. É preciso estar com a conta conectada.':
    'Abre el caso de la persona y toca para informar un avistamiento. Puedes usar tu ubicación actual, escribir la dirección o ajustar el punto en el mapa. Es necesario tener la sesión iniciada.',
  'vi avistei relato informar': 'vi avisté avistamiento informar',
  'Um avistamento significa que a pessoa foi encontrada?':
    '¿Un avistamiento significa que la persona fue encontrada?',
  'Não. Um avistamento é uma informação enviada por alguém da comunidade e não é uma confirmação. Em situação urgente, ligue para a polícia (190).':
    'No. Un avistamiento es una información enviada por alguien de la comunidad y no es una confirmación. En una situación urgente, llama a la policía (190).',
  'confirmado verdade verificado': 'confirmado verdad verificado',
  'O que é o histórico no mapa de um caso?': '¿Qué es el historial en el mapa de un caso?',
  'São os locais informados para aquela pessoa, em ordem de data. O ponto mais recente aparece destacado.':
    'Son los lugares informados para esa persona, en orden de fecha. El punto más reciente aparece destacado.',
  'histórico trajeto rastro': 'historial trayecto rastro',
  'O que faz o botão vermelho "Pedir ajuda"?': '¿Qué hace el botón rojo "Pedir ayuda"?',
  'No celular ele fica no centro da barra inferior; no computador, no alto da tela, ao lado da busca. Ao tocar, você pode acionar o alerta de emergência (com contagem de 10 segundos), escolher para quem ligar (190, 180, 100, 192 ou 193), mandar sua localização a alguém de confiança ou comunicar um desaparecimento. A ligação é feita pelo seu celular, como uma chamada comum: o aplicativo não avisa a polícia sozinho.':
    'En el celular está en el centro de la barra inferior; en la computadora, arriba de la pantalla, junto a la búsqueda. Al tocarlo, puedes activar la alerta de emergencia (con cuenta regresiva de 10 segundos), elegir a quién llamar (190, 180, 100, 192 o 193), enviar tu ubicación a alguien de confianza o comunicar una desaparición. La llamada se hace desde tu celular, como una llamada común: la aplicación no avisa a la policía por sí sola.',
  'emergência 190 polícia ligar socorro botão vermelho pânico':
    'emergencia 190 policía llamar socorro botón rojo pánico',
  'Quais números de emergência posso usar?': '¿Qué números de emergencia puedo usar?',
  '190 — Polícia Militar. 180 — Central de Atendimento à Mulher. 100 — Disque Direitos Humanos (crianças e adolescentes). 192 — SAMU. 193 — Bombeiros. 188 — CVV (apoio emocional, 24 horas). As ligações são gratuitas.':
    '190 — Policía Militar. 180 — Central de Atención a la Mujer. 100 — Línea de Derechos Humanos (niños y adolescentes). 192 — SAMU (ambulancia). 193 — Bomberos. 188 — CVV (apoyo emocional, 24 horas). Las llamadas son gratuitas.',
  'samu bombeiros cvv telefone': 'samu ambulancia bomberos cvv teléfono',
  'Como funciona o alerta de emergência?': '¿Cómo funciona la alerta de emergencia?',
  'Em "Pedir ajuda", toque em "Acionar alerta de emergência". Começa uma contagem de 10 segundos com um botão grande para cancelar — assim um toque sem querer não vira alerta. Ao fim, o telefone abre com o 190 (você toca em ligar) e sua localização fica pronta para mandar aos seus contatos de confiança por WhatsApp ou SMS. O envio automático do alerta para o Encontra-me só aparece quando estiver disponível, e a tela só diz que ele foi recebido depois da confirmação do servidor.':
    'En "Pedir ayuda", toca "Activar alerta de emergencia". Empieza una cuenta regresiva de 10 segundos con un botón grande para cancelar — así un toque sin querer no se convierte en alerta. Al final, el teléfono se abre con el 190 (tú tocas llamar) y tu ubicación queda lista para enviarla a tus contactos de confianza por WhatsApp o SMS. El envío automático de la alerta a Encontra-me solo aparece cuando esté disponible, y la pantalla solo dice que fue recibida después de la confirmación del servidor.',
  'pânico alerta contagem 10 segundos cancelar socorro contatos':
    'pánico alerta cuenta regresiva 10 segundos cancelar socorro contactos',
  'O que são os contatos de confiança?': '¿Qué son los contactos de confianza?',
  'São até 5 pessoas para quem você manda sua localização com um toque, por WhatsApp ou SMS. Cadastre em Configurações › Emergência › Contatos de confiança. A lista fica salva só neste aparelho e não vai para o servidor. O app abre o WhatsApp ou o SMS com a mensagem pronta: ela só chega quando você toca em enviar.':
    'Son hasta 5 personas a las que envías tu ubicación con un toque, por WhatsApp o SMS. Regístralos en Configuración › Emergencia › Contactos de confianza. La lista queda guardada solo en este dispositivo y no va al servidor. La app abre WhatsApp o el SMS con el mensaje listo: solo llega cuando tocas enviar.',
  'contatos confiança família avisar whatsapp sms':
    'contactos confianza familia avisar whatsapp sms',
  'Como mando minha localização para alguém?': '¿Cómo envío mi ubicación a alguien?',
  'Em "Pedir ajuda", toque em "Compartilhar minha localização" (também em Configurações › Emergência). O app pega sua posição atual e monta uma mensagem com o link do mapa. Escolha um contato de confiança (WhatsApp ou SMS) ou outro aplicativo do celular. Sem permissão de localização, a mensagem vai sem o link.':
    'En "Pedir ayuda", toca "Compartir mi ubicación" (también en Configuración › Emergencia). La app obtiene tu posición actual y arma un mensaje con el enlace del mapa. Elige un contacto de confianza (WhatsApp o SMS) u otra aplicación del celular. Sin permiso de ubicación, el mensaje va sin el enlace.',
  'localização compartilhar mandar onde estou mapa whatsapp':
    'ubicación compartir enviar dónde estoy mapa whatsapp',
  'Posso pedir ajuda sem abrir o app?': '¿Puedo pedir ayuda sin abrir la app?',
  'Sim, no Android. Entre na sua conta, vá em Configurações › Emergência e ative "Atalho na tela inicial". Depois toque em "Adicionar à tela inicial" e confirme na janela do Android. O ícone vermelho "Pedir ajuda" abre direto a tela de emergência, onde você escolhe o número com um toque. Se o seu celular não adicionar o ícone sozinho, toque e segure o ícone do Encontra-me e arraste "Pedir ajuda" para a tela inicial.':
    'Sí, en Android. Entra en tu cuenta, ve a Configuración › Emergencia y activa "Atajo en la pantalla de inicio". Después toca "Añadir a la pantalla de inicio" y confirma en la ventana de Android. El ícono rojo "Pedir ayuda" abre directamente la pantalla de emergencia, donde eliges el número con un toque. Si tu celular no añade el ícono solo, mantén presionado el ícono de Encontra-me y arrastra "Pedir ayuda" a la pantalla de inicio.',
  'atalho widget tela inicial sem abrir rápido botão emergência':
    'atajo widget pantalla de inicio sin abrir rápido botón emergencia',
  'O atalho liga ou envia algo sozinho?': '¿El atajo llama o envía algo por sí solo?',
  'Não. O atalho só abre a tela "Pedir ajuda". Nada é ligado ou enviado sem você tocar no número ou confirmar a mensagem. Ligar para 190, 180 ou 100 e mandar sua localização nunca exigem login. Para desligar o atalho, vá em Configurações › Emergência.':
    'No. El atajo solo abre la pantalla "Pedir ayuda". Nada se llama ni se envía sin que toques el número o confirmes el mensaje. Llamar al 190, 180 o 100 y enviar tu ubicación nunca requieren iniciar sesión. Para desactivar el atajo, ve a Configuración › Emergencia.',
  'atalho seguro acidental desativar': 'atajo seguro accidental desactivar',
  'Posso acompanhar meu trajeto até chegar em casa?':
    '¿Puedo seguir mi trayecto hasta llegar a casa?',
  'rota trajeto acompanhar caminho': 'ruta trayecto seguir camino',
  'O que é o círculo familiar?': '¿Qué es el círculo familiar?',
  'família círculo compartilhar': 'familia círculo compartir',
  'Como crio minha conta?': '¿Cómo creo mi cuenta?',
  'Na tela de entrada, escolha criar conta. São pedidos nome, CPF, e-mail, celular e CEP, o aceite das regras de uso e, depois, uma senha. Também é possível começar com sua conta Google. Seu CPF não aparece para outras pessoas no app.':
    'En la pantalla de entrada, elige crear cuenta. Se piden nombre, CPF (documento brasileño), correo electrónico, celular y CEP (código postal), la aceptación de las reglas de uso y, después, una contraseña. También es posible empezar con tu cuenta de Google. Tu CPF no aparece para otras personas en la app.',
  'cadastro registrar criar conta google': 'registro registrar crear cuenta google',
  'Quais são as regras de uso?': '¿Cuáles son las reglas de uso?',
  'Estão em Configurações > Regras de uso e privacidade. Em resumo: cadastre só casos reais, com vínculo ou autorização da família; não use o app para expor ou perseguir ninguém; e saiba que o uso não é anônimo — seus dados de cadastro identificam sua conta e podem ser usados para apurar abusos. A Política de Privacidade e os Termos de Uso completos estão publicados no site e em Sobre.':
    'Están en Configuración > Reglas de uso y privacidad. En resumen: registra solo casos reales, con vínculo o autorización de la familia; no uses la app para exponer o perseguir a nadie; y ten en cuenta que el uso no es anónimo — tus datos de registro identifican tu cuenta y pueden usarse para investigar abusos. La Política de Privacidad y los Términos de Uso completos están publicados en el sitio y en Acerca de.',
  'regras termos uso política privacidade responsabilidade':
    'reglas términos uso política privacidad responsabilidad',
  'Esqueci minha senha. E agora?': 'Olvidé mi contraseña. ¿Y ahora?',
  'A recuperação de senha pelo próprio app ainda não está disponível. Use "Falar com o suporte", escolha "Cadastro, login ou senha" e escreva o e-mail da sua conta. Nunca envie sua senha para ninguém, nem para o suporte.':
    'La recuperación de contraseña desde la propia app todavía no está disponible. Usa "Hablar con soporte", elige "Registro, inicio de sesión o contraseña" y escribe el correo de tu cuenta. Nunca envíes tu contraseña a nadie, ni siquiera a soporte.',
  'senha esqueci recuperar acesso': 'contraseña olvidé recuperar acceso',
  'Posso entrar com a digital ou o rosto?': '¿Puedo entrar con la huella o el rostro?',
  'Sim, no celular. Ative em Configurações > Segurança > "Entrar com biometria". Com ela ligada, o app pede a biometria assim que abre e, ao sair, só trava a conta; para sair de vez, desligue a biometria antes.':
    'Sí, en el celular. Actívalo en Configuración > Seguridad > "Entrar con biometría". Con ella activada, la app pide la biometría apenas se abre y, al salir, solo bloquea la cuenta; para salir del todo, desactiva antes la biometría.',
  'digital face id biometria': 'huella face id biometría',
  'Como excluo minha conta?': '¿Cómo elimino mi cuenta?',
  'Em Configurações > Minha conta, toque em "Excluir minha conta" e confirme. A conta e os dados pessoais são apagados na hora. Cadastros de pessoas desaparecidas que você publicou podem continuar no ar. Sem o app instalado, o pedido também pode ser feito pela página da política de privacidade.':
    'En Configuración > Mi cuenta, toca "Excluir minha conta" y confirma. La cuenta y los datos personales se borran en el momento. Los registros de personas desaparecidas que publicaste pueden seguir visibles. Sin la app instalada, el pedido también se hace en la página de la política de privacidad.',
  'excluir apagar conta deletar': 'eliminar borrar cuenta',
  'Quando o app usa minha localização?': '¿Cuándo usa la app mi ubicación?',
  'Só enquanto o app está aberto: para mostrar casos perto de você e, quando você pede, para marcar o local de um avistamento ou mandar sua localização a um contato. O Encontra-me não acompanha sua localização em segundo plano.':
    'Solo mientras la app está abierta: para mostrar casos cerca de ti y, cuando lo pides, para marcar el lugar de un avistamiento o enviar tu ubicación a un contacto. Encontra-me no sigue tu ubicación en segundo plano.',
  'gps localização rastreio segundo plano': 'gps ubicación rastreo segundo plano',
  'Como mudo as permissões de localização, câmera ou fotos?':
    '¿Cómo cambio los permisos de ubicación, cámara o fotos?',
  'Em Configurações > Privacidade e localização, toque em "Abrir ajustes do aparelho". Lá você liga ou desliga cada permissão do Encontra-me.':
    'En Configuración > Privacidad y ubicación, toca "Abrir ajustes del dispositivo". Allí activas o desactivas cada permiso de Encontra-me.',
  'permissão câmera fotos galeria': 'permiso cámara fotos galería',
  'Como peço acesso ou correção dos meus dados?': '¿Cómo pido acceso o corrección de mis datos?',
  'Use "Falar com o suporte" e escolha "Privacidade e meus dados". Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir acesso, correção e exclusão dos seus dados pessoais.':
    'Usa "Hablar con soporte" y elige "Privacidad y mis datos". Por la Ley General de Protección de Datos de Brasil (LGPD), puedes pedir acceso, corrección y eliminación de tus datos personales.',
  'lgpd dados pessoais acesso correção': 'lgpd datos personales acceso corrección',
  'Alguém pediu dinheiro dizendo ter informações. É golpe?':
    'Alguien pidió dinero diciendo que tiene información. ¿Es una estafa?',
  'Desconfie. O Encontra-me nunca pede pagamento para divulgar um caso ou passar informações. Não faça depósitos nem PIX para desconhecidos, não envie códigos recebidos por SMS e procure a polícia. Você também pode nos avisar em "Denunciar conteúdo ou golpe".':
    'Desconfía. Encontra-me nunca pide pago para difundir un caso ni para pasar información. No hagas depósitos ni PIX a desconocidos, no envíes códigos recibidos por SMS y acude a la policía. También puedes avisarnos en "Denunciar contenido o estafa".',
  'golpe pix dinheiro extorsão resgate': 'estafa pix dinero extorsión rescate',
  'Como denuncio um cadastro falso ou que coloca alguém em risco?':
    '¿Cómo denuncio un registro falso o que pone a alguien en riesgo?',
  'Abra o caso e, no fim da página, toque em "Denunciar este cadastro". A denúncia fica registrada para a equipe. Dá para bloquear quem publicou, e o conteúdo dessa conta sai da sua lista. No grupo, cada mensagem de outra pessoa tem Denunciar e Bloquear. Em perigo, ligue 190.':
    'Abre el caso y, al final de la página, toca "Denunciar este registro". La denuncia queda registrada para el equipo. Se puede bloquear a quien publicó, y el contenido de esa cuenta sale de tu lista. En el grupo, cada mensaje de otra persona tiene Denunciar y Bloquear. Si estás en peligro, llama al 190.',
  'denúncia denunciar falso remover retirar sou eu perseguição':
    'denuncia denunciar falso eliminar retirar soy yo persecución',
  'Como me proteger ao divulgar um caso?': '¿Cómo protegerme al difundir un caso?',
  'Evite publicar endereço de casa, rotina da família e documentos. Use um telefone de contato que você possa atender e confirme qualquer informação recebida com a polícia antes de agir.':
    'Evita publicar la dirección de tu casa, la rutina de la familia y documentos. Usa un teléfono de contacto que puedas atender y confirma cualquier información recibida con la policía antes de actuar.',
  'segurança exposição endereço': 'seguridad exposición dirección',
  'Quem é a Sofia?': '¿Quién es Sofia?',
  'A Sofia é uma inteligência artificial para conversar e oferecer apoio. Ela não substitui psicólogo, médico ou atendimento de emergência. Em crise, ligue 188 (CVV) ou 192 (SAMU). De vez em quando, depois de algumas respostas, aparece um cartão marcado como Anúncio. Ele não é uma fala da Sofia. Em acolhimento ou emergência, o anúncio não entra.':
    'Sofia es una inteligencia artificial para conversar y ofrecer apoyo. No reemplaza a un psicólogo, a un médico ni la atención de emergencia. En una crisis, llama al 188 (CVV) o al 192 (SAMU). De vez en cuando, después de algunas respuestas, aparece una tarjeta marcada como Anuncio. No es un mensaje de Sofia. En acogida o emergencia, el anuncio no aparece.',
  'ia inteligência artificial chat apoio': 'ia inteligencia artificial chat apoyo',
  // features/ajuda/sections/ajuda-contact-section.tsx
  'Ainda precisa de ajuda?': '¿Todavía necesitas ayuda?',
  'Relatar um problema': 'Informar un problema',
  'Falar com o suporte': 'Hablar con soporte',
  'Denunciar conteúdo ou golpe': 'Denunciar contenido o estafa',
  'Mensagem pronta no seu e-mail': 'Mensaje listo en tu correo',
  'Abrimos seu app de e-mail com a mensagem preenchida. Ela só chega até nós quando você tocar em enviar. Você recebe a resposta no seu e-mail.':
    'Abrimos tu app de correo con el mensaje completo. Solo nos llega cuando tocas enviar. Recibirás la respuesta en tu correo.',
  'Ainda não geramos número de protocolo pelo app. Guarde o e-mail enviado como comprovante.':
    'La app todavía no genera número de protocolo. Guarda el correo enviado como comprobante.',
  'Fechar formulário': 'Cerrar formulario',
  'Assunto': 'Asunto',
  'Mensagem': 'Mensaje',
  'Conte o que aconteceu. Não escreva sua senha.': 'Cuenta lo que pasó. No escribas tu contraseña.',
  'Mensagem para o suporte': 'Mensaje para soporte',
  'Não encontramos um app de e-mail neste aparelho. Escreva para {supportEmail} a partir de qualquer e-mail.':
    'No encontramos una app de correo en este dispositivo. Escribe a {supportEmail} desde cualquier correo.',
  'Ao continuar, seu app de e-mail abre com a mensagem para {supportEmail}. A mensagem só é enviada quando você confirmar no e-mail.':
    'Al continuar, tu app de correo se abre con el mensaje para {supportEmail}. El mensaje solo se envía cuando lo confirmas en el correo.',
  'Continuar no e-mail': 'Continuar en el correo',
  // features/ajuda/sections/ajuda-faq-section.tsx
  'Pesquisar na ajuda (ex.: senha, avistamento)':
    'Buscar en la ayuda (ej.: contraseña, avistamiento)',
  'Pesquisar na ajuda': 'Buscar en la ayuda',
  'Limpar pesquisa': 'Borrar búsqueda',
  'Voltar para as categorias': 'Volver a las categorías',
  'Todas as categorias': 'Todas las categorías',
  '1 resultado': '1 resultado',
  '{count} resultados': '{count} resultados',
  'Não encontramos nada com essas palavras. Tente outro termo ou fale com o suporte.':
    'No encontramos nada con esas palabras. Prueba otro término o habla con soporte.',
  // features/alerta-emergencia/alerta-emergencia.controller.ts
  'Alerta recebido pelo servidor do Encontra-me.':
    'Alerta recibida por el servidor de Encontra-me.',
  'Alerta de emergência em {ALERT_COUNTDOWN_SECONDS} segundos. Toque em cancelar para parar.':
    'Alerta de emergencia en {ALERT_COUNTDOWN_SECONDS} segundos. Toca cancelar para detenerla.',
  'Alerta cancelado. Nada foi enviado.': 'Alerta cancelada. No se envió nada.',
  // features/alerta-emergencia/sections/alerta-countdown-section.tsx
  'Contagem pausada: responda sobre a localização': 'Cuenta pausada: responde sobre la ubicación',
  'O alerta começa em': 'La alerta empieza en',
  '1 segundo': '1 segundo',
  '{count} segundos': '{count} segundos',
  'segundo': 'segundo',
  'segundos': 'segundos',
  'Cancelar alerta': 'Cancelar alerta',
  'Quando a contagem terminar:': 'Cuando termine la cuenta regresiva:',
  'O telefone abre com o {callNumber}. Você toca em ligar.':
    'El teléfono se abre con el {callNumber}. Tú tocas llamar.',
  'Um alerta com sua localização vai para o Encontra-me. Esta tela mostra quando ele for recebido.':
    'Una alerta con tu ubicación va a Encontra-me. Esta pantalla muestra cuándo se recibe.',
  'Sua localização fica pronta para você mandar a seus contatos de confiança.':
    'Tu ubicación queda lista para que la envíes a tus contactos de confianza.',
  'Não esperar: abrir o telefone com o {callNumber} agora':
    'No esperar: abrir el teléfono con el {callNumber} ahora',
  'Não esperar — ligar {callNumber} agora': 'No esperar — llamar al {callNumber} ahora',
  // features/alerta-emergencia/sections/alerta-result-section.tsx
  'Telefone aberto com o {callNumber}': 'Teléfono abierto con el {callNumber}',
  'Toque em ligar para falar com a Polícia Militar. Se o telefone não abriu, disque {callNumber}.':
    'Toca llamar para hablar con la Policía Militar. Si el teléfono no se abrió, marca el {callNumber}.',
  'Não foi possível abrir o telefone': 'No se pudo abrir el teléfono',
  'Disque {callNumber} manualmente.': 'Marca el {callNumber} manualmente.',
  'Ligue para o {callNumber}': 'Llama al {callNumber}',
  'Toque no botão abaixo para abrir o telefone.': 'Toca el botón de abajo para abrir el teléfono.',
  'Ligar {callNumber}': 'Llamar al {callNumber}',
  'Alerta automático ainda não disponível': 'Alerta automática todavía no disponible',
  'Por enquanto o Encontra-me não envia o alerta sozinho para ninguém. Avise seus contatos abaixo.':
    'Por ahora Encontra-me no envía la alerta a nadie por sí solo. Avisa a tus contactos abajo.',
  'Alerta não enviado: entre na sua conta': 'Alerta no enviada: entra en tu cuenta',
  'Com a conta conectada, o alerta vai para o Encontra-me. Ligar e mandar a localização funcionam sem conta.':
    'Con la cuenta conectada, la alerta va a Encontra-me. Llamar y enviar la ubicación funcionan sin cuenta.',
  'Entrar na conta': 'Entrar en la cuenta',
  'Enviando o alerta… aguarde a confirmação do servidor.':
    'Enviando la alerta… espera la confirmación del servidor.',
  'Alerta recebido pelo Encontra-me': 'Alerta recibida por Encontra-me',
  'Recebido às {time} · protocolo {alertId}.': 'Recibida a las {time} · protocolo {alertId}.',
  'O servidor avisou 1 contato.': 'El servidor avisó a 1 contacto.',
  'O servidor avisou {count} contatos.': 'El servidor avisó a {count} contactos.',
  'Teste do modo de desenvolvimento: nenhum alerta real foi enviado.':
    'Prueba del modo de desarrollo: no se envió ninguna alerta real.',
  'Envio do alerta não confirmado': 'Envío de la alerta no confirmado',
  'O alerta pode não ter chegado. Ligue {callNumber} e avise seus contatos.':
    'Puede que la alerta no haya llegado. Llama al {callNumber} y avisa a tus contactos.',
  'Tentar enviar de novo': 'Intentar enviar de nuevo',
  'Avise seus contatos': 'Avisa a tus contactos',
  'Outros números': 'Otros números',
  'Voltar ao início': 'Volver al inicio',
  // features/biometric/sections/biometric-enroll-section.tsx
  'Agora não': 'Ahora no',
  // features/cadastrar-pessoa/cadastrar-pessoa.controller.ts
  'Branca': 'Blanca',
  'Preta': 'Negra',
  'Parda': 'Parda (mestiza)',
  'Amarela': 'Amarilla (asiática)',
  'Indígena': 'Indígena',
  'Magro': 'Delgado',
  'Médio': 'Mediano',
  'Atlético': 'Atlético',
  'Forte': 'Robusto',
  'Entre na sua conta': 'Entra en tu cuenta',
  'Para revisar e enviar um cadastro feito neste aparelho, entre na sua conta.':
    'Para revisar y enviar un registro hecho en este dispositivo, entra en tu cuenta.',
  'Cadastro não encontrado': 'Registro no encontrado',
  'Ele pode já ter sido enviado ou apagado deste aparelho.':
    'Puede que ya se haya enviado o borrado de este dispositivo.',
  'Não foi possível abrir o cadastro': 'No se pudo abrir el registro',
  'Tente novamente em instantes.': 'Inténtalo de nuevo en unos instantes.',
  'Foto muito grande': 'Foto demasiado grande',
  'A foto deve ter no máximo 2 MB.': 'La foto debe tener como máximo 2 MB.',
  'Foto inválida': 'Foto no válida',
  'Não foi possível ler a imagem selecionada.': 'No se pudo leer la imagen seleccionada.',
  'Permissão necessária': 'Permiso necesario',
  'Autorize o acesso à galeria para escolher uma foto.':
    'Autoriza el acceso a la galería para elegir una foto.',
  'Autorize o acesso à câmera para tirar uma foto.':
    'Autoriza el acceso a la cámara para tomar una foto.',
  'Não foi possível ler a imagem capturada.': 'No se pudo leer la imagen capturada.',
  'Formato inválido': 'Formato no válido',
  'Envie apenas fotos PNG ou JPG.': 'Envía solo fotos PNG o JPG.',
  'Não foi possível ler o arquivo selecionado.': 'No se pudo leer el archivo seleccionado.',
  'Adicionar foto': 'Añadir foto',
  'Escolha a origem da imagem': 'Elige el origen de la imagen',
  'Câmera': 'Cámara',
  'Galeria': 'Galería',
  'Cancelar': 'Cancelar',
  'Falta pouco': 'Falta poco',
  'No fim do formulário, informe seu vínculo com a pessoa, o boletim de ocorrência (obrigatório para crianças e adolescentes) e confirme a declaração.':
    'Al final del formulario, indica tu vínculo con la persona, la denuncia policial (obligatoria para niños y adolescentes) y confirma la declaración.',
  'Sua sessão terminou. Entre de novo para enviar este cadastro.':
    'Tu sesión terminó. Entra de nuevo para enviar este registro.',
  'Cadastro enviado': 'Registro enviado',
  'O caso foi enviado pela sua conta e saiu da lista de cadastros deste aparelho.':
    'El caso se envió desde tu cuenta y salió de la lista de registros de este dispositivo.',
  'Cadastro concluído': 'Registro completado',
  'A pessoa foi cadastrada com sucesso.': 'La persona fue registrada con éxito.',
  'Cadastro salvo só neste aparelho. Para enviá-lo, entre na sua conta e toque em "Revisar e enviar" no próprio cadastro ou em Meu perfil.':
    'Registro guardado solo en este dispositivo. Para enviarlo, entra en tu cuenta y toca "Revisar y enviar" en el propio registro o en Mi perfil.',
  // features/cadastrar-pessoa/legitimacy.ts
  'Mãe ou pai': 'Madre o padre',
  'Responsável legal': 'Tutor legal',
  'Outro familiar': 'Otro familiar',
  'Cônjuge ou companheiro(a)': 'Cónyuge o pareja',
  'Amigo(a)': 'Amigo(a)',
  'Outro': 'Otro',
  // features/cadastrar-pessoa/sections/cadastrar-pessoa-basic-section.tsx
  'Cadastro feito neste aparelho': 'Registro hecho en este dispositivo',
  'Carregando o cadastro…': 'Cargando el registro…',
  'Confira os dados, complete o que faltar e confirme a declaração no fim. Ao enviar, o caso fica ligado à sua conta.':
    'Revisa los datos, completa lo que falte y confirma la declaración al final. Al enviarlo, el caso queda vinculado a tu cuenta.',
  'Proteja quem você procura': 'Protege a quien buscas',
  'Não informe endereço de casa, escola, rotina nem documentos — principalmente de crianças e de mulheres em situação de risco. Faça também o boletim de ocorrência: não é preciso esperar 24 horas.':
    'No indiques dirección de casa, escuela, rutina ni documentos — principalmente de niños y de mujeres en situación de riesgo. Haz también la denuncia policial: no hace falta esperar 24 horas.',
  'Nome completo': 'Nombre completo',
  'Fulano Beltrano da Silva': 'Fulano de Tal',
  'Localidade': 'Localidad',
  'Ex.: Savassi, Belo Horizonte - MG': 'Ej.: Savassi, Belo Horizonte - MG',
  'Onde a pessoa foi vista pela última vez: bairro ou ponto de referência e cidade.':
    'Dónde fue vista la persona por última vez: barrio o punto de referencia, y ciudad.',
  'De onde a pessoa é (opcional)': 'De dónde es la persona (opcional)',
  'Cidade': 'Ciudad',
  'Ex.: Belo Horizonte': 'Ej.: Belo Horizonte',
  'Estado': 'Estado',
  'Ex.: MG': 'Ej.: MG',
  'País': 'País',
  'Ex.: Brasil': 'Ej.: Brasil',
  'Bairro': 'Barrio',
  'Ex.: Savassi': 'Ej.: Savassi',
  'Telefone': 'Teléfono',
  'Da família ou de quem cadastra, para receber informações sobre a pessoa.':
    'De la familia o de quien registra, para recibir información sobre la persona.',
  'Foto': 'Foto',
  'Foto escolhida': 'Foto elegida',
  'Remover foto': 'Quitar foto',
  'Recente e nítida, de preferência só do rosto. PNG ou JPG, até 2 MB.':
    'Reciente y nítida, de preferencia solo del rostro. PNG o JPG, hasta 2 MB.',
  'Apelido': 'Apodo',
  'Fulano': 'Fulano',
  'Idade': 'Edad',
  'Porte físico': 'Complexión',
  'Altura': 'Altura',
  '180 cm': '180 cm',
  'Cor/Etnia': 'Color/Etnia',
  'Roupas': 'Ropa',
  'Camisa branca, calça jeans etc.': 'Camisa blanca, pantalón vaquero, etc.',
  // features/cadastrar-pessoa/sections/cadastrar-pessoa-details-section.tsx
  'Cabelo': 'Cabello',
  'Cabelo preto cacheado': 'Cabello negro rizado',
  'Olhos': 'Ojos',
  'Olhos castanhos': 'Ojos marrones',
  'Tatuagem': 'Tatuaje',
  'Tatuagem de leão no braço esquerdo': 'Tatuaje de león en el brazo izquierdo',
  'Acessórios': 'Accesorios',
  'Brincos, colar, pulseiras etc.': 'Aretes, collar, pulseras, etc.',
  'Data em que foi vista pela última vez': 'Fecha en que fue vista por última vez',
  'dd/mm/aaaa': 'dd/mm/aaaa',
  'Enviar cadastro': 'Enviar registro',
  // features/cadastrar-pessoa/sections/cadastrar-pessoa-responsibility-section.tsx
  'Sobre quem está cadastrando': 'Sobre quien registra',
  'Seu vínculo com a pessoa *': 'Tu vínculo con la persona *',
  'Escolha': 'Elige',
  'Número do boletim de ocorrência': 'Número de la denuncia policial',
  'Ex.: 2026-123456': 'Ej.: 2026-123456',
  'Para crianças e adolescentes, o número do boletim de ocorrência é obrigatório. Registre na delegacia mais próxima ou, se o seu estado permitir, na delegacia on-line — não é preciso esperar 24 horas.':
    'Para niños y adolescentes, el número de la denuncia policial (boletim de ocorrência) es obligatorio. Regístrala en la comisaría más cercana o, si tu estado lo permite, en la comisaría en línea — no hace falta esperar 24 horas.',
  'Recomendado. Com o boletim de ocorrência, o caso fica mais confiável para a comunidade.':
    'Recomendado. Con la denuncia policial, el caso es más confiable para la comunidad.',
  'Declaro que as informações são verdadeiras, que tenho vínculo com a pessoa ou autorização da família e que o cadastro não tem como objetivo perseguir ou expor ninguém':
    'Declaro que la información es verdadera, que tengo vínculo con la persona o autorización de la familia y que el registro no tiene como objetivo perseguir ni exponer a nadie',
  'Declaro que as informações são verdadeiras, que tenho vínculo com a pessoa ou autorização da família e que o cadastro não tem como objetivo perseguir ou expor ninguém. Sei que informações falsas podem levar ao bloqueio da conta e à responsabilização civil e criminal.':
    'Declaro que la información es verdadera, que tengo vínculo con la persona o autorización de la familia y que el registro no tiene como objetivo perseguir ni exponer a nadie. Sé que la información falsa puede llevar al bloqueo de la cuenta y a la responsabilidad civil y penal.',
  'Ver regras de uso': 'Ver reglas de uso',
  // features/chat/sections/chat-disclaimer-section.tsx
  'Antes de conversar com a Sofia': 'Antes de conversar con Sofia',
  'Sofia é uma inteligência artificial criada para conversar e oferecer apoio e informações. Ela não substitui um terapeuta, psicólogo, psiquiatra, médico ou outro profissional de saúde qualificado.\n\nSofia não realiza diagnósticos, tratamentos ou atendimento de emergência.\n\nSe você estiver em perigo ou passando por uma situação de emergência, procure ajuda profissional ou um serviço de emergência da sua região.':
    'Sofia es una inteligencia artificial creada para conversar y ofrecer apoyo e información. No reemplaza a un terapeuta, psicólogo, psiquiatra, médico u otro profesional de salud calificado.\n\nSofia no realiza diagnósticos, tratamientos ni atención de emergencia.\n\nSi estás en peligro o pasando por una situación de emergencia, busca ayuda profesional o un servicio de emergencia de tu región.',
  'Em emergência no Brasil, ligue:': 'En una emergencia en Brasil, llama al:',
  '188 · CVV (apoio emocional)\n192 · SAMU\n193 · Bombeiros\n190 · Polícia Militar':
    '188 · CVV (apoyo emocional)\n192 · SAMU (ambulancia)\n193 · Bomberos\n190 · Policía Militar',
  'Entendi, continuar': 'Entendido, continuar',
  // features/chat/sections/chat-header-section.tsx
  'Sobre a Sofia': 'Sobre Sofia',
  'Sofia': 'Sofia',
  'aqui com você': 'aquí contigo',
  'Exercícios rápidos': 'Ejercicios rápidos',
  'Apagar conversa': 'Borrar conversación',
  // features/chat/sections/chat-input-section.tsx
  'Escreva o que está sentindo…': 'Escribe lo que estás sintiendo…',
  'Enviar': 'Enviar',
  // features/chat/sections/chat-messages-section.tsx
  'Um momento…': 'Un momento…',
  // features/compartilhar-localizacao/sections/location-share-section.tsx
  'Enviar minha localização': 'Enviar mi ubicación',
  'Localização obtida às {value}': 'Ubicación obtenida a las {value}',
  'Buscando sua localização…': 'Buscando tu ubicación…',
  'Sem permissão de localização': 'Sin permiso de ubicación',
  'Não foi possível obter a localização': 'No se pudo obtener la ubicación',
  'Precisão não informada pelo GPS.': 'Precisión no informada por el GPS.',
  'Isso leva alguns segundos.': 'Esto tarda unos segundos.',
  'Você ainda pode avisar seus contatos: a mensagem vai sem o link do mapa.':
    'Aún puedes avisar a tus contactos: el mensaje va sin el enlace del mapa.',
  'Verifique se o GPS está ligado. A mensagem vai sem o link do mapa.':
    'Verifica que el GPS esté activado. El mensaje va sin el enlace del mapa.',
  'Permitir nos ajustes': 'Permitir en los ajustes',
  'Atualizar localização': 'Actualizar ubicación',
  'Enviar por WhatsApp para {name}': 'Enviar por WhatsApp a {name}',
  'WhatsApp': 'WhatsApp',
  'Enviar SMS para {name}': 'Enviar SMS a {name}',
  'SMS': 'SMS',
  'Você ainda não tem contatos de confiança. Cadastre até 5 pessoas para avisar com um toque.':
    'Todavía no tienes contactos de confianza. Registra hasta 5 personas para avisarles con un toque.',
  'Escolher no celular': 'Elegir en el celular',
  'Gerenciar contatos de confiança': 'Administrar contactos de confianza',
  'Cadastrar contatos de confiança': 'Registrar contactos de confianza',
  'Abrimos {opened}. A mensagem só chega quando você tocar em enviar.':
    'Abrimos {opened}. El mensaje solo llega cuando tocas enviar.',
  'O app não envia nada sozinho: ele abre o WhatsApp, o SMS ou o compartilhamento com a mensagem pronta e você confirma o envio.':
    'La app no envía nada por sí sola: abre WhatsApp, el SMS o el menú para compartir con el mensaje listo y tú confirmas el envío.',
  // features/compartilhar-localizacao/use-location-share.ts
  'Não foi possível abrir': 'No se pudo abrir',
  'Tente outra opção ou toque em "Escolher no celular".':
    'Prueba otra opción o toca "Elegir en el celular".',
  'Número inválido': 'Número no válido',
  'Confira o celular de {name} em Contatos de confiança.':
    'Revisa el celular de {name} en Contactos de confianza.',
  'Abra os ajustes do celular e permita a localização.':
    'Abre los ajustes del celular y permite la ubicación.',
  'o WhatsApp com a mensagem para {name}': 'WhatsApp con el mensaje para {name}',
  'o SMS com a mensagem para {name}': 'el SMS con el mensaje para {name}',
  'Minha localização': 'Mi ubicación',
  'o compartilhamento do celular': 'el menú para compartir del celular',
  // features/configuracoes/configuracoes.controller.ts
  'Permitida': 'Permitida',
  'Negada': 'Denegada',
  'Não definida': 'No definida',
  'Entrar com biometria': 'Entrar con biometría',
  'Confirme para ativar o login com biometria.':
    'Confirma para activar el inicio de sesión con biometría.',
  'Abra os ajustes do celular e procure por Encontra-me.':
    'Abre los ajustes del celular y busca Encontra-me.',
  'Apagar cadastros deste aparelho?': '¿Borrar los registros de este dispositivo?',
  'Os cadastros que ainda não foram enviados serão apagados e não poderão ser recuperados.':
    'Los registros que todavía no se enviaron se borrarán y no podrán recuperarse.',
  'Apagar': 'Borrar',
  'Pronto': 'Listo',
  'Os cadastros salvos neste aparelho foram apagados.':
    'Se borraron los registros guardados en este dispositivo.',
  'Não foi possível apagar': 'No se pudo borrar',
  'Sair da conta?': '¿Cerrar sesión?',
  'Com a biometria ligada, sua conta fica travada neste aparelho até você entrar de novo.':
    'Con la biometría activada, tu cuenta queda bloqueada en este dispositivo hasta que vuelvas a entrar.',
  'Você precisará entrar de novo para enviar cadastros e avistamentos.':
    'Tendrás que entrar de nuevo para enviar registros y avistamientos.',
  'Sair': 'Salir',
  'Excluir a conta?': '¿Eliminar la cuenta?',
  'A conta e os dados pessoais são apagados agora. Cadastros de pessoas desaparecidas que você publicou podem continuar no ar.':
    'La cuenta y los datos personales se borran ahora. Los registros de personas desaparecidas que publicaste pueden seguir visibles.',
  'Excluir conta': 'Eliminar cuenta',
  'Não foi possível excluir a conta': 'No fue posible eliminar la cuenta',
  'Tente de novo. Se o app não abrir, escreva para {supportEmail}.':
    'Inténtalo de nuevo. Si la app no abre, escribe a {supportEmail}.',
  'Conta excluída': 'Cuenta eliminada',
  'Seus dados pessoais foram apagados.': 'Tus datos personales fueron borrados.',
  'Apaga a conta e os dados pessoais ligados a ela.': 'Borra la cuenta y los datos personales ligados a ella.',
  'Para denunciar ou bloquear, entre na sua conta.': 'Para denunciar o bloquear, entra en tu cuenta.',
  'Denunciar esta mensagem?': '¿Denunciar este mensaje?',
  'A denúncia fica registrada para a equipe analisar.': 'La denuncia queda registrada para que el equipo la analice.',
  'Denúncia registrada': 'Denuncia registrada',
  'A equipe pode analisar esta denúncia.': 'El equipo puede analizar esta denuncia.',
  'Não foi possível registrar': 'No fue posible registrar',
  'Tente de novo em alguns instantes.': 'Inténtalo de nuevo en unos instantes.',
  'Bloquear esta pessoa?': '¿Bloquear a esta persona?',
  'Você deixa de ver as mensagens e os cadastros publicados por esta conta.':
    'Dejas de ver los mensajes y los registros publicados por esta cuenta.',
  'Bloquear': 'Bloquear',
  'Pessoa bloqueada': 'Persona bloqueada',
  'O conteúdo desta conta saiu da sua lista.': 'El contenido de esta cuenta salió de tu lista.',
  'Não foi possível bloquear': 'No fue posible bloquear',
  'Denunciar esta mensagem': 'Denunciar este mensaje',
  'Bloquear esta pessoa': 'Bloquear a esta persona',
  'Para denunciar um aviso, entre na sua conta.': 'Para denunciar un aviso, entra en tu cuenta.',
  'Para denunciar um cadastro, entre na sua conta.': 'Para denunciar un registro, entra en tu cuenta.',
  'Para bloquear quem publicou, entre na sua conta.': 'Para bloquear a quien publicó, entra en tu cuenta.',
  'Bloquear quem publicou?': '¿Bloquear a quien publicó?',
  'Você deixa de ver os cadastros e as mensagens desta conta.':
    'Dejas de ver los registros y los mensajes de esta cuenta.',
  'Bloquear quem publicou': 'Bloquear a quien publicó',
  'A correção abre o seu app de e-mail. A denúncia fica registrada no app para a equipe analisar.':
    'La corrección abre tu app de correo. La denuncia queda registrada en la app para que el equipo la analice.',
  'Continuar': 'Continuar',
  'Usa o idioma do navegador. Agora: {language}.':
    'Usa el idioma del navegador. Ahora: {language}.',
  'Usa o idioma do celular. Agora: {language}.': 'Usa el idioma del celular. Ahora: {language}.',
  // features/configuracoes/sections/configuracoes-groups-section.tsx
  'Disponível no aplicativo Android.': 'Disponible en la aplicación para Android.',
  'Atualize o Encontra-me para usar este recurso.': 'Actualiza Encontra-me para usar esta función.',
  'Requer Android 7.1 ou mais recente.': 'Requiere Android 7.1 o más reciente.',
  'Minha conta': 'Mi cuenta',
  'Editar perfil e foto': 'Editar perfil y foto',
  'Depende de atualização da API.': 'Depende de una actualización de la API.',
  'Alterar ou recuperar senha': 'Cambiar o recuperar contraseña',
  'Enquanto não está no app, peça pela Central de Ajuda.':
    'Mientras no esté en la app, pídelo en el Centro de Ayuda.',
  'Saindo…': 'Saliendo…',
  'Sair da conta': 'Cerrar sesión',
  'Entrar ou criar conta': 'Entrar o crear cuenta',
  'Necessário para enviar cadastros e avistamentos.':
    'Necesario para enviar registros y avistamientos.',
  'O atalho abre direto a tela "Pedir ajuda". Nada liga ou é enviado sozinho: você toca no número ou confirma o envio da mensagem. Ligar para 190, 180 ou 100 e mandar sua localização nunca exigem login.':
    'El atajo abre directamente la pantalla "Pedir ayuda". Nada llama ni se envía por sí solo: tú tocas el número o confirmas el envío del mensaje. Llamar al 190, 180 o 100 y enviar tu ubicación nunca requieren iniciar sesión.',
  'Alerta de emergência': 'Alerta de emergencia',
  'Contagem de 10 segundos para cancelar; depois abre o 190.':
    'Cuenta regresiva de 10 segundos para cancelar; después abre el 190.',
  'Contatos de confiança': 'Contactos de confianza',
  'Para quem mandar sua localização com um toque.': 'A quién enviar tu ubicación con un toque.',
  'Nenhum contato ainda. Cadastre até 5.': 'Ningún contacto todavía. Registra hasta 5.',
  '1 contato salvo neste aparelho.': '1 contacto guardado en este dispositivo.',
  '{count} contatos salvos neste aparelho.': '{count} contactos guardados en este dispositivo.',
  'Por WhatsApp, SMS ou outro aplicativo.': 'Por WhatsApp, SMS u otra aplicación.',
  'Atalho na tela inicial': 'Atajo en la pantalla de inicio',
  'Ativado neste celular.': 'Activado en este celular.',
  'Peça ajuda sem precisar abrir o app.': 'Pide ayuda sin necesidad de abrir la app.',
  'Entre na sua conta para ativar.': 'Entra en tu cuenta para activarlo.',
  'Adicionar à tela inicial': 'Añadir a la pantalla de inicio',
  'Coloca o ícone vermelho "Pedir ajuda" ao lado dos seus apps.':
    'Pone el ícono rojo "Pedir ayuda" junto a tus apps.',
  'Como funciona': 'Cómo funciona',
  'Notificações': 'Notificaciones',
  'Os avisos são um apoio e podem atrasar ou não chegar. O Encontra-me não avisa a polícia: em emergência, ligue 190. Na tela bloqueada, a notificação não mostra nome nem foto.':
    'Los avisos son un apoyo y pueden demorarse o no llegar. Encontra-me no avisa a la policía: en una emergencia, llama al 190. En la pantalla de bloqueo, la notificación no muestra nombre ni foto.',
  'Por enquanto, o Encontra-me só envia o lembrete de cadastros salvos neste aparelho. Os avisos de casos ainda não foram lançados.':
    'Por ahora, Encontra-me solo envía el recordatorio de registros guardados en este dispositivo. Los avisos de casos todavía no se lanzaron.',
  'Notificações bloqueadas no celular': 'Notificaciones bloqueadas en el celular',
  'Toque para abrir os ajustes e permitir.': 'Toca para abrir los ajustes y permitirlas.',
  'Lembrete de cadastros salvos': 'Recordatorio de registros guardados',
  'Uma vez por dia, às 19h, enquanto houver cadastro feito neste aparelho aguardando envio.':
    'Una vez al día, a las 19 h, mientras haya un registro hecho en este dispositivo esperando envío.',
  'Casos perto de mim': 'Casos cerca de mí',
  'Novos casos perto da sua região aproximada. Usa a localização só se você já permitiu.':
    'Casos nuevos cerca de tu zona aproximada. Usa la ubicación solo si ya la permitiste.',
  'Novos cadastros da minha região': 'Registros nuevos en mi región',
  'Pessoas desaparecidas recém-cadastradas na sua cidade e estado.':
    'Personas desaparecidas registradas hace poco en tu ciudad y estado.',
  'Atualizações dos casos que acompanho': 'Novedades de los casos que sigo',
  'Quando um caso que você acompanha muda de situação ou recebe avistamento.':
    'Cuando un caso que sigues cambia de situación o recibe un avistamiento.',
  'Notificações desligadas': 'Notificaciones desactivadas',
  'Permita as notificações do Encontra-me nos ajustes do celular para receber avisos.':
    'Permite las notificaciones de Encontra-me en los ajustes del celular para recibir avisos.',
  'Abrir ajustes': 'Abrir ajustes',
  'Não disponível neste aparelho': 'No disponible en este dispositivo',
  'Atualize o Encontra-me para receber notificações.': 'Actualiza Encontra-me para recibir notificaciones.',
  'Confira sua conexão e tente de novo.': 'Revisa tu conexión e inténtalo de nuevo.',
  'Avisos indisponíveis neste aparelho': 'Avisos no disponibles en este dispositivo',
  'Este aparelho não recebe avisos do servidor. Instale o Encontra-me pela loja de aplicativos em um celular.':
    'Este dispositivo no recibe avisos del servidor. Instala Encontra-me desde la tienda de aplicaciones en un celular.',
  'Para acompanhar um caso, entre na sua conta.': 'Para seguir un caso, entra en tu cuenta.',
  'Não foi possível parar de acompanhar': 'No se pudo dejar de seguir',
  'Para receber as novidades deste caso, permita as notificações do Encontra-me nos ajustes do celular.':
    'Para recibir las novedades de este caso, permite las notificaciones de Encontra-me en los ajustes del celular.',
  'Você está acompanhando este caso': 'Estás siguiendo este caso',
  'Avisamos quando ele mudar de situação ou receber um novo avistamento. A notificação pode atrasar.':
    'Te avisamos cuando cambie de situación o reciba un nuevo avistamiento. La notificación puede demorarse.',
  'Não foi possível acompanhar': 'No se pudo seguir el caso',
  'Acompanhando este caso': 'Siguiendo este caso',
  'Acompanhar este caso': 'Seguir este caso',
  'Casos e lembretes': 'Casos y recordatorios',
  'O app envia notificações?': '¿La app envía notificaciones?',
  'Só se você ligar, em Configurações › Notificações, no aplicativo de celular. O "Lembrete de cadastros salvos" avisa uma vez por dia, às 19h, enquanto houver cadastro feito neste aparelho aguardando envio; ele só é enviado quando você revisa e confirma. Os avisos de casos perto de você, de novos cadastros da sua região e dos casos que você acompanha aparecem como "Em breve" enquanto não forem lançados. Quando estiverem disponíveis, você precisa estar com a conta conectada. Na tela bloqueada, a notificação não mostra nome nem foto. Os avisos podem atrasar e o app não avisa a polícia: em emergência, ligue 190.':
    'Solo si las activas, en Configuración › Notificaciones, en la app del celular. El "Recordatorio de registros guardados" avisa una vez al día, a las 19 h, mientras haya un registro hecho en este dispositivo esperando envío; solo se envía cuando lo revisas y confirmas. Los avisos de casos cerca de ti, de registros nuevos en tu región y de los casos que sigues aparecen como "Próximamente" mientras no se lancen. Cuando estén disponibles, necesitas tener la cuenta conectada. En la pantalla de bloqueo, la notificación no muestra nombre ni foto. Los avisos pueden demorarse y la app no avisa a la policía: en una emergencia, llama al 190.',
  'notificação aviso lembrete alerta push acompanhar seguir': 'notificación aviso recordatorio alerta push seguir',
  'Como acompanho um caso?': '¿Cómo sigo un caso?',
  'Quando o recurso estiver disponível no seu aplicativo, a página da pessoa mostra o botão "Acompanhar este caso". Com a conta conectada, toque nele e permita as notificações: você recebe um aviso quando o caso mudar de situação ou receber um novo avistamento. Toque de novo para parar. Para desligar todos esses avisos, use Configurações › Notificações.':
    'Cuando la función esté disponible en tu app, la página de la persona muestra el botón "Seguir este caso". Con la cuenta conectada, tócalo y permite las notificaciones: recibes un aviso cuando el caso cambie de situación o reciba un nuevo avistamiento. Toca de nuevo para dejar de seguirlo. Para desactivar todos estos avisos, usa Configuración › Notificaciones.',
  'acompanhar seguir caso atualização notificação': 'seguir caso novedad notificación',
  'Cadastro aguardando envio': 'Registro esperando envío',
  'Você tem 1 cadastro salvo neste aparelho. Ele só é enviado quando você revisa e confirma.':
    'Tienes 1 registro guardado en este dispositivo. Solo se envía cuando lo revisas y confirmas.',
  'Você tem {count} cadastros salvos neste aparelho. Eles só são enviados quando você revisa e confirma.':
    'Tienes {count} registros guardados en este dispositivo. Solo se envían cuando los revisas y confirmas.',
  'O app usa sua localização só enquanto está aberto, para mostrar casos próximos, marcar avistamentos e, quando você pede, mandar sua localização a um contato.':
    'La app usa tu ubicación solo mientras está abierta, para mostrar casos cercanos, marcar avistamientos y, cuando lo pides, enviar tu ubicación a un contacto.',
  'Permissão de localização': 'Permiso de ubicación',
  'No navegador': 'En el navegador',
  'No navegador, a permissão é controlada nas configurações do site.':
    'En el navegador, el permiso se controla en la configuración del sitio.',
  'Abrir ajustes do aparelho': 'Abrir ajustes del dispositivo',
  'Ligue ou desligue localização, câmera e fotos.': 'Activa o desactiva ubicación, cámara y fotos.',
  'Cadastros salvos neste aparelho': 'Registros guardados en este dispositivo',
  'Não foi possível verificar.': 'No se pudo verificar.',
  'Nenhum cadastro aguardando envio.': 'Ningún registro esperando envío.',
  '{localPendingCount} aguardando envio. Toque para apagar.':
    '{localPendingCount} esperando envío. Toca para borrar.',
  'Como usamos seus dados': 'Cómo usamos tus datos',
  'Resumo no app. A política completa está no site.':
    'Resumen en la app. La política completa está en el sitio.',
  'Segurança': 'Seguridad',
  'Pede sua digital ou rosto para abrir a conta neste celular.':
    'Pide tu huella o tu rostro para abrir la cuenta en este celular.',
  'Disponível só no aplicativo de celular.': 'Disponible solo en la aplicación para celular.',
  'Este aparelho não tem biometria cadastrada.': 'Este dispositivo no tiene biometría registrada.',
  'Dicas contra golpes': 'Consejos contra estafas',
  'Sessões ativas': 'Sesiones activas',
  'Idioma': 'Idioma',
  'Não são traduzidos: o que as pessoas escrevem nos casos e nas conversas e as respostas da Sofia. Os números de emergência continuam os do Brasil.':
    'No se traducen: lo que las personas escriben en los casos y en las conversaciones, ni las respuestas de Sofia. Los números de emergencia siguen siendo los de Brasil.',
  'Idioma do app': 'Idioma de la app',
  'Aparência e acessibilidade': 'Apariencia y accesibilidad',
  'Tema: Automático segue o modo claro ou escuro do celular. O tamanho do texto acompanha a configuração de fonte do aparelho.':
    'Tema: Automático sigue el modo claro u oscuro del celular. El tamaño del texto sigue la configuración de fuente del dispositivo.',
  'Tema': 'Tema',
  'Cores do chat da Sofia': 'Colores del chat de Sofia',
  'Ajuda e informações': 'Ayuda e información',
  'Ajuda e suporte': 'Ayuda y soporte',
  'Sobre o Encontra-me': 'Sobre Encontra-me',
  'Regras de uso e privacidade': 'Reglas de uso y privacidad',
  // features/configuracoes/use-emergency-shortcut-settings.ts
  'Confirme no Android': 'Confirma en Android',
  'Na janela do Android, toque em "Adicionar" para colocar o ícone "Pedir ajuda" na tela inicial.':
    'En la ventana de Android, toca "Añadir" para poner el ícono "Pedir ayuda" en la pantalla de inicio.',
  'Adicione manualmente': 'Añádelo manualmente',
  'Toque e segure o ícone do Encontra-me na tela inicial e arraste "Pedir ajuda" para onde quiser.':
    'Mantén presionado el ícono de Encontra-me en la pantalla de inicio y arrastra "Pedir ayuda" adonde quieras.',
  'Desativar o atalho de emergência?': '¿Desactivar el atajo de emergencia?',
  'O ícone "Pedir ajuda" da tela inicial vai parar de funcionar neste celular.':
    'El ícono "Pedir ayuda" de la pantalla de inicio dejará de funcionar en este celular.',
  'Desativar': 'Desactivar',
  'Confirme para ativar o atalho de emergência.': 'Confirma para activar el atajo de emergencia.',
  'Não foi possível ativar': 'No se pudo activar',
  'Tente de novo. Se continuar, atualize o Encontra-me pela loja de aplicativos.':
    'Inténtalo de nuevo. Si continúa, actualiza Encontra-me desde la tienda de aplicaciones.',
  'Atalho ativado': 'Atajo activado',
  'Quer colocar o ícone "Pedir ajuda" na tela inicial agora?':
    '¿Quieres poner el ícono "Pedir ayuda" en la pantalla de inicio ahora?',
  'Adicionar': 'Añadir',
  'Depois': 'Después',
  'Toque e segure o ícone do Encontra-me para ver "Pedir ajuda". Você pode arrastá-lo para a tela inicial.':
    'Mantén presionado el ícono de Encontra-me para ver "Pedir ayuda". Puedes arrastrarlo a la pantalla de inicio.',
  // features/contatos-confianca/contatos-confianca.controller.ts
  'Não foi possível salvar': 'No se pudo guardar',
  '{name} foi adicionado(a) aos seus contatos de confiança.':
    '{name} se añadió a tus contactos de confianza.',
  'Remover {name}?': '¿Quitar a {name}?',
  'O contato sai só desta lista. Nada é avisado a ele.':
    'El contacto sale solo de esta lista. No se le avisa nada.',
  'Remover': 'Quitar',
  '{name} saiu da lista.': '{name} salió de la lista.',
  // features/contatos-confianca/sections/contatos-confianca-section.tsx
  'Pessoas para quem você manda sua localização com um toque, por WhatsApp ou SMS — no alerta de emergência ou em "Compartilhar localização". A lista fica salva só neste aparelho e o app não envia nada sozinho.':
    'Personas a las que envías tu ubicación con un toque, por WhatsApp o SMS — en la alerta de emergencia o en "Compartir ubicación". La lista queda guardada solo en este dispositivo y la app no envía nada por sí sola.',
  'Nenhum contato ainda. Adicione até {max} pessoas.':
    'Ningún contacto todavía. Añade hasta {max} personas.',
  'Remover {name}': 'Quitar a {name}',
  'Você chegou ao limite de {max} contatos. Remova um para adicionar outro.':
    'Llegaste al límite de {max} contactos. Quita uno para añadir otro.',
  'Adicionar contato': 'Añadir contacto',
  'Nome': 'Nombre',
  'Ex.: Mãe': 'Ej.: Mamá',
  'Celular com DDD': 'Celular con código de área',
  'Combine antes com essas pessoas o que fazer ao receber um pedido de ajuda — por exemplo, ligar para você e, se não atender, ligar para o 190.':
    'Acuerda antes con estas personas qué hacer al recibir un pedido de ayuda — por ejemplo, llamarte y, si no contestas, llamar al 190.',
  // features/exercises/exercises.controller.ts
  'Inspire': 'Inhala',
  'Segure': 'Mantén',
  'Expire': 'Exhala',
  // features/exercises/sections/exercise-gratitude-section.tsx
  'Pelo que você é grata(o) agora?': '¿Por qué estás agradecida(o) ahora?',
  'Escreva algo aqui…': 'Escribe algo aquí…',
  'Guardado com carinho': 'Guardado con cariño',
  'Guardar': 'Guardar',
  // features/exercises/sections/exercise-grounding-section.tsx
  'Encontre com calma:\n5 coisas que você vê\n4 que pode tocar\n3 que ouve\n2 que sente cheiro\n1 que pode saborear':
    'Encuentra con calma:\n5 cosas que ves\n4 que puedes tocar\n3 que oyes\n2 que hueles\n1 que puedes saborear',
  // features/exercises/sections/exercises-list-section.tsx
  'Pequenos gestos que fazem muita diferença': 'Pequeños gestos que hacen mucha diferencia',
  // features/google-auth/use-google-auth.ts
  'Não foi possível entrar com o Google.': 'No se pudo entrar con Google.',
  // features/grupo-chat/sections/grupo-chat-input-section.tsx
  'Digite sua mensagem aqui...': 'Escribe tu mensaje aquí...',
  // features/grupo-chat/sections/grupo-chat-messages-section.tsx
  'Usuário': 'Usuario',
  // features/home/sections/home-actions-section.tsx
  'Começar': 'Empezar',
  'Já possuo uma conta ›': 'Ya tengo una cuenta ›',
  // features/home/sections/home-desktop-auth-section.tsx
  'Criar uma conta': 'Crear una cuenta',
  // features/inicio/sections/inicio-onboarding-section.tsx
  'Passo {value} de {count}': 'Paso {value} de {count}',
  'Avistei uma pessoa — quero reportar': 'Vi a una persona — quiero informarlo',
  'Quero cadastrar uma pessoa desaparecida': 'Quiero registrar a una persona desaparecida',
  // features/inicio/sections/inicio-alerts-section.tsx
  'Nenhuma pessoa próxima.': 'Ninguna persona cercana.',
  'Pessoas desaparecidas. Deslize para o lado para ver mais.':
    'Personas desaparecidas. Desliza hacia un lado para ver más.',
  'Ver todas': 'Ver todas',
  'Ver detalhes de {fullName}': 'Ver detalles de {fullName}',
  // features/inicio/sections/inicio-people-sidebar-section.tsx
  'Pessoas próximas': 'Personas cercanas',
  'Idade: {age}': 'Edad: {age}',
  // features/inicio/sections/inicio-top-bar-section.tsx
  'Chat com a Sofia (IA)': 'Chat con Sofia (IA)',
  'Grupo de apoio': 'Grupo de apoyo',
  'Meu perfil': 'Mi perfil',
  'Configurações': 'Configuración',
  'Entrar': 'Entrar',
  'Nome, bairro ou cidade': 'Nombre, barrio o ciudad',
  'Buscar pessoas': 'Buscar personas',
  'Limpar busca': 'Borrar búsqueda',
  'Buscar': 'Buscar',
  'Ative a localização para ver pessoas próximas.':
    'Activa la ubicación para ver personas cercanas.',
  'Fechar menu': 'Cerrar menú',
  'Menu': 'Menú',
  'Tema do app': 'Tema de la app',
  // features/login/login.controller.ts
  'Não foi possível entrar com a digital. Use e-mail e senha.':
    'No se pudo entrar con la huella. Usa correo y contraseña.',
  'Entrar com a digital': 'Entrar con la huella',
  // features/login/sections/login-form-section.tsx
  'ou': 'o',
  'E-mail / CPF': 'Correo / CPF',
  'exemplo@email.com': 'ejemplo@email.com',
  'Senha': 'Contraseña',
  'Ocultar senha': 'Ocultar contraseña',
  'Mostrar senha': 'Mostrar contraseña',
  'Se cadastrar': 'Registrarse',
  'Usar outra conta': 'Usar otra cuenta',
  // features/perfil/sections/perfil-activity-section.tsx
  'Cadastrar pessoa': 'Registrar persona',
  'Ver casos': 'Ver casos',
  'Falar com a Sofia': 'Hablar con Sofia',
  'Minhas atividades': 'Mis actividades',
  'cadastro aguardando envio': 'registro esperando envío',
  'cadastros aguardando envio': 'registros esperando envío',
  'Em breve você verá aqui os alertas que publicou e os avistamentos que enviou.':
    'Pronto verás aquí las alertas que publicaste y los avistamientos que enviaste.',
  'Revisar e enviar': 'Revisar y enviar',
  'Estes cadastros foram feitos neste aparelho sem conta. Nada é enviado sem a sua revisão: confira os dados, aceite a declaração e o caso passa a ficar ligado à sua conta.':
    'Estos registros se hicieron en este dispositivo sin cuenta. Nada se envía sin tu revisión: revisa los datos, acepta la declaración y el caso pasa a quedar vinculado a tu cuenta.',
  'Cadastro sem nome': 'Registro sin nombre',
  'Toque para revisar e enviar': 'Toca para revisar y enviar',
  'Atalhos': 'Atajos',
  'Para mandar sua localização com um toque.': 'Para enviar tu ubicación con un toque.',
  'Círculo familiar': 'Círculo familiar',
  'Mais': 'Más',
  // features/perfil/sections/perfil-hero-section.tsx
  'Visitante': 'Visitante',
  // features/pessoa-detalhe/case-feedback.ts
  'Caso: {name}': 'Caso: {name}',
  'Identificação do caso: {id}': 'Identificación del caso: {id}',
  'O que precisa mudar (por exemplo: a pessoa foi encontrada, há um dado errado, tenho uma foto mais recente):':
    'Qué hay que cambiar (por ejemplo: la persona fue encontrada, hay un dato incorrecto, tengo una foto más reciente):',
  'Meu vínculo com a pessoa:': 'Mi vínculo con la persona:',
  'Motivo (cadastro falso, golpe ou pedido de dinheiro, exposição indevida, sou a pessoa cadastrada e estou em segurança, outro):':
    'Motivo (registro falso, estafa o pedido de dinero, exposición indebida, soy la persona registrada y estoy a salvo, otro):',
  'Detalhes:': 'Detalles:',
  // features/pessoa-detalhe/person-share.ts
  'roupas: {clothes}': 'ropa: {clothes}',
  'PESSOA DESAPARECIDA: {name}, {age} anos': 'PERSONA DESAPARECIDA: {name}, {age} años',
  'PESSOA DESAPARECIDA: {name}': 'PERSONA DESAPARECIDA: {name}',
  'Conhecida como {nickname}.': 'Conocida como {nickname}.',
  'Vista pela última vez em {place}, em {date}.': 'Vista por última vez en {place}, el {date}.',
  'Vista pela última vez em {place}.': 'Vista por última vez en {place}.',
  'Vista pela última vez em {date}.': 'Vista por última vez el {date}.',
  'Características: {traits}.': 'Características: {traits}.',
  'Se você viu esta pessoa, ligue 190 ou informe pelo app {app}.':
    'Si viste a esta persona, llama al 190 o informa por la app {app}.',
  'Veja o caso: {url}': 'Mira el caso: {url}',
  'Divulgado pelo {app} — {slogan}.': 'Difundido por {app} — {slogan}.',
  // features/pessoa-detalhe/pessoa-detalhe.controller.ts
  'Este cadastro está salvo só neste aparelho. Entre na sua conta para revisar e enviar — depois disso ele pode receber avistamentos.':
    'Este registro está guardado solo en este dispositivo. Entra en tu cuenta para revisarlo y enviarlo — después de eso puede recibir avistamientos.',
  'Este cadastro foi feito neste aparelho e ainda não foi enviado. Revise os dados e confirme para enviá-lo pela sua conta.':
    'Este registro se hizo en este dispositivo y todavía no se envió. Revisa los datos y confirma para enviarlo desde tu cuenta.',
  'Não foi possível abrir o e-mail': 'No se pudo abrir el correo',
  'Escreva para {supportEmail} e informe a identificação do caso: {id}.':
    'Escribe a {supportEmail} e indica la identificación del caso: {id}.',
  'Permita o acesso à localização para usar este recurso.':
    'Permite el acceso a la ubicación para usar esta función.',
  'Localização atual': 'Ubicación actual',
  'Não foi possível obter sua localização.': 'No se pudo obtener tu ubicación.',
  'Não encontramos esse endereço. Tente outro ou use sua localização.':
    'No encontramos esa dirección. Prueba otra o usa tu ubicación.',
  'Local não informado': 'Lugar no informado',
  'Escolha um endereço da lista.': 'Elige una dirección de la lista.',
  'Não foi possível registrar o avistamento. Tente novamente.':
    'No se pudo registrar el avistamiento. Inténtalo de nuevo.',
  'Pessoa desaparecida': 'Persona desaparecida',
  // features/pessoa-detalhe/sections/pessoa-detalhe-feedback-section.tsx
  'Algo errado neste cadastro?': '¿Algo mal en este registro?',
  'Peça a correção se houver dados errados ou se a pessoa já foi encontrada. Denuncie se o cadastro for falso, um golpe ou puder colocar alguém em risco — inclusive se você é a pessoa cadastrada, está em segurança e não quer ser localizada.':
    'Pide la corrección si hay datos incorrectos o si la persona ya fue encontrada. Denuncia si el registro es falso, una estafa o puede poner a alguien en riesgo — incluso si eres la persona registrada, estás a salvo y no quieres ser localizada.',
  'Pedir correção ou atualização': 'Pedir corrección o actualización',
  'Denunciar este cadastro': 'Denunciar este registro',
  // features/pessoa-detalhe/sections/pessoa-detalhe-hero-section.tsx
  '{age} anos': '{age} años',
  // features/pessoa-detalhe/sections/pessoa-detalhe-history-section.tsx
  'Histórico de avistamentos': 'Historial de avistamientos',
  'Não foi possível carregar o histórico.': 'No se pudo cargar el historial.',
  'Ainda não há avistamentos com localização.': 'Todavía no hay avistamientos con ubicación.',
  // features/pessoa-detalhe/sections/pessoa-detalhe-info-section.tsx
  'Último local': 'Último lugar',
  'Visto em': 'Visto el',
  'Etnia': 'Etnia',
  'Divulgar este caso': 'Difundir este caso',
  // features/pessoa-detalhe/sections/pessoa-detalhe-sighting-section.tsx
  'Vi essa pessoa por perto': 'Vi a esta persona cerca',
  'Onde você viu?': '¿Dónde la viste?',
  'Digite para buscar o endereço': 'Escribe para buscar la dirección',
  'Buscando endereços…': 'Buscando direcciones…',
  'Toque no mapa ou arraste o pin para indicar o local.':
    'Toca el mapa o arrastra el pin para indicar el lugar.',
  'Usar minha localização': 'Usar mi ubicación',
  'Registrar avistamento': 'Registrar avistamiento',
  // features/pessoa-detalhe/sections/pessoa-detalhe-thanks-section.tsx
  'Obrigada por ajudar': 'Gracias por ayudar',
  'Cada avistamento pode ser o passo que faltava para encontrar {personName}. Sua ajuda é muito importante — de verdade.':
    'Cada avistamiento puede ser el paso que faltaba para encontrar a {personName}. Tu ayuda es muy importante — de verdad.',
  'Cada avistamento pode ser o passo que faltava para alguém voltar para casa. Sua ajuda é muito importante — de verdade.':
    'Cada avistamiento puede ser el paso que faltaba para que alguien vuelva a casa. Tu ayuda es muy importante — de verdad.',
  'Voltar para o início': 'Volver al inicio',
  // features/pessoas-desaparecidas/pessoas-desaparecidas.controller.ts
  'Todos': 'Todos',
  'Procurado': 'En búsqueda',
  'Encontrado': 'Encontrado',
  'Última vez vista': 'Última vez vista',
  'De onde é': 'De dónde es',
  // features/pessoas-desaparecidas/sections/pessoas-desaparecidas-filters-section.tsx
  'Pesquisar': 'Buscar',
  'Nome ou apelido': 'Nombre o apodo',
  'Faixa de idade': 'Rango de edad',
  'Todas as idades': 'Todas las edades',
  'Crianças e adolescentes': 'Niños y adolescentes',
  'Ocultar filtros': 'Ocultar filtros',
  'Filtros (ativos)': 'Filtros (activos)',
  'Filtros': 'Filtros',
  'Status': 'Situación',
  'Idade mínima': 'Edad mínima',
  'Idade máxima': 'Edad máxima',
  'Endereço considerado': 'Dirección considerada',
  'Belo Horizonte': 'Belo Horizonte',
  'MG': 'MG',
  'Savassi': 'Savassi',
  'Brasil': 'Brasil',
  // features/pessoas-desaparecidas/sections/pessoas-desaparecidas-list-section.tsx
  'Nenhuma pessoa encontrada com esses filtros.':
    'No se encontró ninguna persona con esos filtros.',
  'Idade: {value}': 'Edad: {value}',
  '{count} pessoa': '{count} persona',
  '{count} pessoas': '{count} personas',
  // features/regras/regras-content.ts
  'O Encontra-me existe para ajudar a encontrar pessoas desaparecidas, com prioridade para crianças e mulheres. Para funcionar com segurança, todas as pessoas que usam o app seguem estas regras.':
    'Encontra-me existe para ayudar a encontrar personas desaparecidas, con prioridad para niños y mujeres. Para funcionar con seguridad, todas las personas que usan la app siguen estas reglas.',
  'Regras da comunidade': 'Reglas de la comunidad',
  'Publique só informações verdadeiras e que você conhece.':
    'Publica solo información verdadera y que conoces.',
  'Cadastre uma pessoa apenas se você tem vínculo com ela ou autorização da família. Para crianças e adolescentes, informe o número do boletim de ocorrência.':
    'Registra a una persona solo si tienes vínculo con ella o autorización de la familia. Para niños y adolescentes, indica el número de la denuncia policial.',
  'Não use o app para procurar alguém que se afastou para se proteger, nem para perseguir, vigiar ou expor qualquer pessoa.':
    'No uses la app para buscar a alguien que se alejó para protegerse, ni para perseguir, vigilar o exponer a ninguna persona.',
  'Não publique endereço de casa, escola, rotina ou documentos.':
    'No publiques dirección de casa, escuela, rutina ni documentos.',
  'Em avistamentos, informe só o que você viu. Em perigo, ligue 190.':
    'En los avistamientos, informa solo lo que viste. Si hay peligro, llama al 190.',
  'Não peça nem ofereça dinheiro por informações. Denuncie golpes.':
    'No pidas ni ofrezcas dinero por información. Denuncia las estafas.',
  'Respeite as famílias: nada de ofensas, acusações sem prova, assédio ou discriminação.':
    'Respeta a las familias: nada de insultos, acusaciones sin prueba, acoso ni discriminación.',
  'Viu algo errado ou abusivo? Denuncie o cadastro, a mensagem do grupo ou o aviso de segurança. Dá para bloquear a conta de quem publicou: o conteúdo dela some da sua lista.':
    '¿Viste algo incorrecto o abusivo? Denuncia el registro, el mensaje del grupo o el aviso de seguridad. Se puede bloquear la cuenta de quien publicó: su contenido sale de tu lista.',
  'Responsabilidade': 'Responsabilidad',
  'Cada cadastro, avistamento e mensagem fica ligado à conta de quem publicou.':
    'Cada registro, avistamiento y mensaje queda vinculado a la cuenta de quien lo publicó.',
  'Cadastros feitos sem conta ficam só neste aparelho. Eles só são enviados depois que alguém entra na conta, revisa os dados e confirma a declaração — e passam a ficar ligados a essa conta.':
    'Los registros hechos sin cuenta quedan solo en este dispositivo. Solo se envían después de que alguien entra en la cuenta, revisa los datos y confirma la declaración — y pasan a quedar vinculados a esa cuenta.',
  'Conteúdo falso, golpe, assédio ou uso malicioso pode ser removido e levar ao bloqueio da conta.':
    'El contenido falso, las estafas, el acoso o el uso malicioso pueden eliminarse y llevar al bloqueo de la cuenta.',
  'Quem publica informações falsas pode responder civil e criminalmente.':
    'Quien publica información falsa puede responder civil y penalmente.',
  'Os dados de identificação podem ser entregues às autoridades quando houver ordem judicial ou outra obrigação legal. Por isso, o uso do app não é anônimo.':
    'Los datos de identificación pueden entregarse a las autoridades cuando haya una orden judicial u otra obligación legal. Por eso, el uso de la app no es anónimo.',
  'Seus dados (resumo)': 'Tus datos (resumen)',
  'Conta: nome, CPF, e-mail, celular e CEP — para identificar quem usa o app e apurar abusos.':
    'Cuenta: nombre, CPF, correo, celular y CEP — para identificar a quien usa la app e investigar abusos.',
  'Seu CPF não aparece para outras pessoas no app.':
    'Tu CPF no aparece para otras personas en la app.',
  'Cadastros de pessoas: foto e características, para ajudar na busca.':
    'Registros de personas: foto y características, para ayudar en la búsqueda.',
  'Localização: usada só com o app aberto, para mostrar casos próximos, marcar avistamentos e, quando você pede, mandar sua localização a um contato.':
    'Ubicación: se usa solo con la app abierta, para mostrar casos cercanos, marcar avistamientos y, cuando lo pides, enviar tu ubicación a un contacto.',
  'Contatos de confiança: ficam salvos só neste aparelho e não vão para o servidor.':
    'Contactos de confianza: quedan guardados solo en este dispositivo y no van al servidor.',
  'Digital ou rosto: conferidos pelo próprio celular. O app não recebe sua biometria.':
    'Huella o rostro: los verifica el propio celular. La app no recibe tu biometría.',
  'Você pode pedir acesso, correção ou exclusão dos seus dados (LGPD) pela Central de Ajuda.':
    'Puedes pedir acceso, corrección o eliminación de tus datos (LGPD) en el Centro de Ayuda.',
  'A Política de Privacidade e os Termos de Uso estão publicados no site.':
    'La Política de Privacidad y los Términos de Uso están publicados en el sitio.',
  'Ler os termos de uso': 'Leer los términos de uso',
  'Ler a política de privacidade': 'Leer la política de privacidad',
  // features/regras/sections/regras-content-section.tsx
  'Dúvidas sobre seus dados': 'Dudas sobre tus datos',
  // features/signup-password/sections/signup-password-form-section.tsx
  'Pelo menos 8 caracteres, com letras e números. Não use a mesma senha de outros sites.':
    'Al menos 8 caracteres, con letras y números. No uses la misma contraseña de otros sitios.',
  'Confirmar senha': 'Confirmar contraseña',
  // features/signup/sections/signup-form-section.tsx
  'CPF': 'CPF',
  'E-mail': 'Correo electrónico',
  'CEP': 'CEP (código postal)',
  'Li e aceito as regras de uso e a forma como meus dados são usados':
    'Leí y acepto las reglas de uso y la forma en que se usan mis datos',
  'Li e aceito as': 'Leí y acepto las',
  'regras de uso e privacidade': 'reglas de uso y privacidad',
  '. Sei que meus dados identificam minha conta e podem ser usados para apurar abusos.':
    '. Sé que mis datos identifican mi cuenta y pueden usarse para investigar abusos.',
  'Criar conta': 'Crear cuenta',
  'Próximo': 'Siguiente',
  // features/signup/sections/signup-google-controls.tsx
  'ou preencha os dados': 'o completa los datos',
  // features/signup/signup.controller.ts
  'A sessão do Google expirou. Toque em Continuar com Google novamente.':
    'La sesión de Google expiró. Toca Continuar con Google de nuevo.',
  'Não foi possível concluir o cadastro.': 'No se pudo completar el registro.',
  // features/sobre/sections/sobre-info-section.tsx
  'Logo do {name}': 'Logo de {name}',
  'Aplicativo': 'Aplicación',
  'Versão': 'Versión',
  'Empresa responsável': 'Empresa responsable',
  'Contato': 'Contacto',
  'Site da Nexora Prism': 'Sitio de Nexora Prism',
  'Documentos': 'Documentos',
  'A política de privacidade e os termos de uso estão publicados.':
    'La política de privacidad y los términos de uso están publicados.',
  'Texto completo, publicado no site.': 'Texto completo, publicado en el sitio.',
  'Resumo das regras da comunidade e do uso dos seus dados.':
    'Resumen de las reglas de la comunidad y del uso de tus datos.',
  'Termos de uso': 'Términos de uso',
  'Política de privacidade': 'Política de privacidad',
  // features/sobre/sobre.controller.ts
  'Escreva para {email}.': 'Escribe a {email}.',
  'Acesse {site}.': 'Visita {site}.',
  // features/sofia-perfil/sections/sofia-perfil-hero-section.tsx
  'IA de apoio emocional do Encontra-me': 'IA de apoyo emocional de Encontra-me',
  'Conversar': 'Conversar',
  'Exercícios': 'Ejercicios',
  'Personalizar cores': 'Personalizar colores',
  'Cores': 'Colores',
  'Sobre': 'Sobre',
  'Sofia é uma inteligência artificial criada para conversar e oferecer apoio. Ela não é psicóloga, terapeuta ou médica e não substitui atendimento humano profissional. Não realiza diagnósticos, tratamentos ou atendimento de emergência.':
    'Sofia es una inteligencia artificial creada para conversar y ofrecer apoyo. No es psicóloga, terapeuta ni médica y no reemplaza la atención humana profesional. No realiza diagnósticos, tratamientos ni atención de emergencia.',
  'Em emergência no Brasil': 'En una emergencia en Brasil',
  // features/sofia-theme/sections/sofia-theme-picker-section.tsx
  'Tema claro': 'Tema claro',
  'Claro': 'Claro',
  'Tema escuro': 'Tema oscuro',
  'Escuro': 'Oscuro',
  'Cor da Sofia': 'Color de Sofia',
  // features/sofia-welcome/sections/sofia-welcome-hero-section.tsx
  'Espaço seguro • 100% confidencial': 'Espacio seguro • 100% confidencial',
  'Oi, eu sou a Sofia': 'Hola, soy Sofia',
  'Uma IA de apoio emocional, pronta para te escutar sem pressa e sem julgamento. Não substitui um profissional.':
    'Una IA de apoyo emocional, lista para escucharte sin prisa y sin juicios. No reemplaza a un profesional.',
  // lib/api-error-modal.tsx
  'Algo deu errado': 'Algo salió mal',
  'Entendi': 'Entendido',
  // lib/api-errors.ts
  'A requisição demorou demais. Tente novamente.':
    'La solicitud tardó demasiado. Inténtalo de nuevo.',
  'Não foi possível conectar. Verifique sua internet.':
    'No se pudo conectar. Verifica tu conexión a internet.',
  // lib/app-info.ts
  'Mobilização social para encontrar pessoas desaparecidas, com prioridade para a proteção de crianças e mulheres — e aberta a toda a sociedade.':
    'Movilización social para encontrar personas desaparecidas, con prioridad para la protección de niños y mujeres — y abierta a toda la sociedad.',
  // lib/biometric.ts
  'Entrar com Face ID?': '¿Entrar con Face ID?',
  'Quer entrar com a Face ID deste celular da próxima vez?':
    '¿Quieres entrar con el Face ID de este celular la próxima vez?',
  'Usar Face ID': 'Usar Face ID',
  'Confirme com a Face ID para ativar o login rápido.':
    'Confirma con Face ID para activar el inicio de sesión rápido.',
  'Entrar com Face ID': 'Entrar con Face ID',
  'Use a Face ID para entrar': 'Usa Face ID para entrar',
  'Entrar com a digital?': '¿Entrar con la huella?',
  'Quer entrar com a digital deste celular da próxima vez?':
    '¿Quieres entrar con la huella de este celular la próxima vez?',
  'Usar digital': 'Usar huella',
  'Confirme com a digital para ativar o login rápido.':
    'Confirma con la huella para activar el inicio de sesión rápido.',
  'Use a digital para entrar': 'Usa la huella para entrar',
  'Entrar com biometria?': '¿Entrar con biometría?',
  'Quer entrar com a biometria deste celular da próxima vez?':
    '¿Quieres entrar con la biometría de este celular la próxima vez?',
  'Usar biometria': 'Usar biometría',
  'Confirme a biometria para ativar o login rápido.':
    'Confirma la biometría para activar el inicio de sesión rápido.',
  'Use a biometria para entrar': 'Usa la biometría para entrar',
  // lib/brand-theme.tsx
  'Automático': 'Automático',
  // lib/dialog.ts
  'Confirmar': 'Confirmar',
  // lib/emergency-shortcut.ts
  'Encontra-me: pedir ajuda': 'Encontra-me: pedir ayuda',
  'Atalho desativado. Para usar de novo, ative em Configurações no Encontra-me.':
    'Atajo desactivado. Para usarlo de nuevo, actívalo en Configuración de Encontra-me.',
  // lib/error-messages.ts
  'Campo obrigatório.': 'Campo obligatorio.',
  'Formato inválido.': 'Formato no válido.',
  'Muito curto.': 'Demasiado corto.',
  'Valor fora do permitido.': 'Valor fuera de lo permitido.',
  'Já cadastrado.': 'Ya registrado.',
  'Imagem inválida.': 'Imagen no válida.',
  'Imagem vazia.': 'Imagen vacía.',
  'A imagem deve ter no máximo 2 MB.': 'La imagen debe tener como máximo 2 MB.',
  'CPF inválido.': 'CPF no válido.',
  'Este CPF já está cadastrado.': 'Este CPF ya está registrado.',
  'Informe um e-mail válido.': 'Ingresa un correo válido.',
  'Este e-mail já está cadastrado.': 'Este correo ya está registrado.',
  'Informe DDD e número, como (31) 99999-9999.':
    'Ingresa el código de área y el número, como (31) 99999-9999.',
  'O CEP deve ter 8 dígitos.': 'El CEP debe tener 8 dígitos.',
  'Informe o nome completo.': 'Ingresa el nombre completo.',
  'A senha deve ter ao menos 8 caracteres.': 'La contraseña debe tener al menos 8 caracteres.',
  'Use letras e números na senha.': 'Usa letras y números en la contraseña.',
  'A confirmação não corresponde à senha.': 'La confirmación no coincide con la contraseña.',
  'Idade inválida.': 'Edad no válida.',
  'Informe a idade (pode ser aproximada).': 'Ingresa la edad (puede ser aproximada).',
  'Use o formato dd/mm/aaaa, com uma data que já passou.':
    'Usa el formato dd/mm/aaaa, con una fecha que ya pasó.',
  'Para criar a conta, aceite as regras de uso.': 'Para crear la cuenta, acepta las reglas de uso.',
  'Informe seu vínculo com a pessoa.': 'Indica tu vínculo con la persona.',
  'Para crianças e adolescentes, informe o número do boletim de ocorrência.':
    'Para niños y adolescentes, indica el número de la denuncia policial.',
  'Confira o número do boletim de ocorrência.': 'Revisa el número de la denuncia policial.',
  'Confirme a declaração para continuar.': 'Confirma la declaración para continuar.',
  'Este número já está na sua lista.': 'Este número ya está en tu lista.',
  'Informe o nome do contato.': 'Ingresa el nombre del contacto.',
  'Altura inválida.': 'Altura no válida.',
  'Informe o endereço ou use sua localização.': 'Ingresa la dirección o usa tu ubicación.',
  'Informe onde a pessoa foi vista pela última vez.':
    'Indica dónde fue vista la persona por última vez.',
  'O raio deve ser de até 200 km.': 'El radio debe ser de hasta 200 km.',
  'Campo inválido.': 'Campo no válido.',
  'Verifique os campos destacados.': 'Revisa los campos destacados.',
  'Estes dados já estão cadastrados.': 'Estos datos ya están registrados.',
  'E-mail/CPF ou senha inválidos.': 'Correo/CPF o contraseña no válidos.',
  'Não autorizado.': 'No autorizado.',
  'Registro não encontrado.': 'Registro no encontrado.',
  'A Sofia está indisponível no momento. Tente novamente em instantes.':
    'Sofia no está disponible en este momento. Inténtalo de nuevo en unos instantes.',
  'Não foi possível concluir. Tente novamente.': 'No se pudo completar. Inténtalo de nuevo.',
  // lib/location-share.ts
  'precisão de cerca de {meters} m': 'precisión de unos {meters} m',
  'PRECISO DE AJUDA.': 'NECESITO AYUDA.',
  'às {time}': 'a las {time}',
  'Minha localização agora: {link} ({details}).': 'Mi ubicación ahora: {link} ({details}).',
  'Não consegui pegar minha localização pelo GPS.': 'No pude obtener mi ubicación por GPS.',
  'Se não conseguir falar comigo, ligue 190.': 'Si no logras hablar conmigo, llama al 190.',
  'Enviado pelo app Encontra-me.': 'Enviado desde la app Encontra-me.',
  // lib/person-status.ts
  'Cadastro pendente': 'Registro pendiente',
  'Pendente': 'Pendiente',
  'Procurando': 'Buscando',
  'Cancelado': 'Cancelado',
  // lib/share.ts
  'Copie o texto para enviar': 'Copia el texto para enviarlo',
  // lib/support.ts
  'Dúvida sobre o app': 'Duda sobre la app',
  'Cadastro, login ou senha': 'Registro, inicio de sesión o contraseña',
  'Corrigir ou atualizar um caso': 'Corregir o actualizar un caso',
  'Privacidade e meus dados': 'Privacidad y mis datos',
  'Excluir minha conta': 'Eliminar mi cuenta',
  // lib/use-photo-picker.ts
  'A foto deve ter no máximo {maxMb} MB.': 'La foto debe tener como máximo {maxMb} MB.',
  // pages/alerta-emergencia/index.tsx
  'Alerta cancelado': 'Alerta cancelada',
  'Nada foi enviado e o telefone não foi aberto.': 'No se envió nada y el teléfono no se abrió.',
  'Acionar de novo': 'Activar de nuevo',
  // pages/chat/index.tsx
  'Apagar toda a conversa?': '¿Borrar toda la conversación?',
  // pages/compartilhar-localizacao/index.tsx
  'Compartilhar localização': 'Compartir ubicación',
  'Mande onde você está agora para alguém de confiança — por exemplo, ao voltar para casa sozinha ou ao sair com alguém que acabou de conhecer.':
    'Envía dónde estás ahora a alguien de confianza — por ejemplo, al volver sola a casa o al salir con alguien que acabas de conocer.',
  // pages/pessoa/[id]/index.tsx
  'Este cadastro não está mais neste aparelho: ele pode ter sido enviado ou apagado.':
    'Este registro ya no está en este dispositivo: puede haberse enviado o borrado.',
  'Não encontramos essa pessoa.': 'No encontramos a esta persona.',
  // pages/sobre/index.tsx
  'Sobre o app': 'Sobre la app',
  // pages/sofia-theme/index.tsx
  'Personalizar Sofia': 'Personalizar Sofia',
  'Começar a conversar': 'Empezar a conversar',
  // services/emergency/emergency.types.ts
  'O servidor não confirmou o recebimento do alerta.':
    'El servidor no confirmó la recepción de la alerta.',
  // features/ajuda/help-content.ts — rotas e círculo familiar
  'O monitoramento ampliado de trajetos é um recurso futuro e ainda não está disponível. Quando for lançado, só funcionará com sua permissão e terminará assim que você chegar ao destino. Mandar sua localização atual para um contato já funciona e é grátis.':
    'El monitoreo ampliado de trayectos es una función futura y todavía no está disponible. Cuando se lance, solo funcionará con tu permiso y terminará en cuanto llegues a tu destino. Enviar tu ubicación actual a un contacto ya funciona y es gratis.',
  'É um recurso futuro para compartilhar sua segurança com pessoas de confiança, sempre com convite e aceite de cada uma. Ele ainda não está disponível e nunca permitirá acompanhar alguém sem que essa pessoa saiba e concorde.':
    'Es una función futura para compartir tu seguridad con personas de confianza, siempre con invitación y aceptación de cada una. Todavía no está disponible y nunca permitirá seguir a alguien sin que esa persona lo sepa y esté de acuerdo.',
  // Rodada 3 — Início novo, passo a passo e filtros por idade
  'Na tela Início, permita o acesso à localização. As fotos de "Alertas recentes" e o mapa mostram casos próximos. Arraste o mapa para baixo para abrir a lista e role para ver mais. Os botões ao lado de "Alertas recentes" trocam entre foto, com o nome embaixo, e cartão. De vez em quando aparece um card marcado como Anúncio: ele não é uma pessoa desaparecida. Os botões no alto do mapa filtram por idade: a borda usa a cor do tema e o botão escolhido fica preenchido. O botão de satélite troca a imagem do mapa. Para buscar por nome ou ver a lista completa, toque na lupa no alto da tela ou em "Ver todos": lá dá para filtrar por cidade, estado, bairro, idade e situação. No celular, o botão Filtros fica acima dos atalhos de idade. Na lista, os botões ao lado do total trocam entre os cartões horizontais e fotos quadradas só com o nome embaixo. O número abaixo dos filtros é o total dessa busca.':
    'En la pantalla Inicio, permite el acceso a la ubicación. Las fotos de "Alertas recientes" y el mapa muestran casos cercanos. Arrastra el mapa hacia abajo para abrir la lista y desplázate para ver más. Los botones junto a "Alertas recientes" cambian entre foto, con el nombre debajo, y tarjeta. De vez en cuando aparece una tarjeta marcada como Anuncio: no es una persona desaparecida. Los botones en la parte superior del mapa filtran por edad: el borde usa el color del tema y el botón elegido se rellena. El botón de satélite cambia la imagen del mapa. Para buscar por nombre o ver la lista completa, toca la lupa en la parte superior de la pantalla o "Ver todos": allí puedes filtrar por ciudad, estado, barrio, edad y situación. En el celular, el botón Filtros queda arriba de los atajos de edad. En la lista, los botones junto al total cambian entre las tarjetas horizontales y fotos cuadradas solo con el nombre debajo. El número bajo los filtros es el total de esa búsqueda.',
  'mapa lista perto localização filtro satélite crianças idosos':
    'mapa lista cerca ubicación filtro satélite niños mayores',
  'Como vejo o passo a passo do app de novo?': '¿Cómo veo de nuevo el paso a paso de la app?',
  'Abra o Menu e toque em "Como usar o app". Também dá em Configurações > Aparência e acessibilidade > "Ver o passo a passo de novo". Em qualquer passo, "Pular" fecha o passo a passo.':
    'Abre el Menú y toca "Cómo usar la app". También puedes ir a Configuración > Apariencia y accesibilidad > "Ver el paso a paso de nuevo". En cualquier paso, "Saltar" cierra el paso a paso.',
  'tutorial apresentação onboarding passo a passo como usar ajuda':
    'tutorial presentación onboarding paso a paso cómo usar ayuda',
  'Passo a passo reativado': 'Paso a paso reactivado',
  'Ele vai aparecer quando você voltar ao Início.': 'Aparecerá cuando vuelvas al Inicio.',
  'Ver o passo a passo de novo': 'Ver el paso a paso de nuevo',
  'Alertas recentes': 'Alertas recientes',
  'Ver todas as pessoas desaparecidas': 'Ver todas las personas desaparecidas',
  'Ver todos': 'Ver todos',
  'Nenhum alerta nesta faixa de idade por aqui.': 'No hay alertas de este grupo de edad por aquí.',
  'Ver só as fotos': 'Ver solo las fotos',
  'Ver cartões com detalhes': 'Ver tarjetas con detalles',
  'Ver mais pessoas': 'Ver más personas',
  'Voltar à fileira': 'Volver a la fila',
  'Arraste o mapa para baixo para ver mais pessoas. Arraste para cima para voltar à fileira.':
    'Arrastra el mapa hacia abajo para ver más personas. Arrastra hacia arriba para volver a la fila.',
  'Como usar o app': 'Cómo usar la app',
  'Ver mapa comum': 'Ver mapa común',
  'Ver imagem de satélite': 'Ver imagen de satélite',
  'Nenhuma pessoa no mapa por aqui.': 'No hay personas en el mapa por aquí.',
  'Nenhuma pessoa desta faixa de idade no mapa.':
    'No hay personas de este grupo de edad en el mapa.',
  'Filtrar por faixa de idade': 'Filtrar por grupo de edad',
  'Pessoas': 'Personas',
  'Apoio': 'Apoyo',
  'Sua conta': 'Tu cuenta',
  'Pular': 'Saltar',
  'Fecha o passo a passo. Você pode ver de novo pelo Menu, em "Como usar o app".':
    'Cierra el paso a paso. Puedes verlo de nuevo en el Menú, en "Cómo usar la app".',
  'Começar a usar': 'Empezar a usar',
  'Começar o passo a passo': 'Empezar el paso a paso',
  'Crianças': 'Niños',
  'Idosos': 'Mayores',
  'Oi! Eu sou a Sofia.': '¡Hola! Soy Sofia.',
  'Vou te mostrar, em poucos passos, como usar o Encontra-me. Se já conhece, toque em "Pular".':
    'En pocos pasos te muestro cómo usar Encontra-me. Si ya la conoces, toca "Saltar".',
  'Veja quem está desaparecido perto de você': 'Mira quién está desaparecido cerca de ti',
  'No alto da tela ficam as pessoas procuradas perto de você. Os dois botões ao lado do título trocam entre foto, com o nome embaixo, e cartão. De vez em quando aparece um card marcado como Anúncio: ele não é uma pessoa desaparecida. Arraste o mapa para baixo para ver a lista e role para carregar mais. Toque no caso para abrir.':
    'En la parte superior de la pantalla están las personas buscadas cerca de ti. Los dos botones junto al título cambian entre foto, con el nombre debajo, y tarjeta. De vez en cuando aparece una tarjeta marcada como Anuncio: no es una persona desaparecida. Arrastra el mapa hacia abajo para ver la lista y desplázate para cargar más. Toca el caso para abrirlo.',
  'Use o mapa': 'Usa el mapa',
  'Viu alguém? Avise.': '¿Viste a alguien? Avisa.',
  'Na página da pessoa, toque em "Vi essa pessoa por perto" e marque onde você viu. Isso ajuda a família.':
    'En la página de la persona, toca "Vi a esta persona cerca" y marca dónde la viste. Eso ayuda a la familia.',
  'Em perigo? Botão vermelho.': '¿En peligro? Botón rojo.',
  'O botão vermelho "Pedir ajuda" fica sempre à vista. No celular, no meio da barra de baixo; no computador, no alto da tela. Ele mostra os números de emergência, como o 190. O app não chama a polícia sozinho.':
    'El botón rojo "Pedir ayuda" está siempre a la vista. En el celular, en el centro de la barra de abajo; en la computadora, arriba de la pantalla. Muestra los números de emergencia, como el 190. La app no llama a la policía por sí sola.',
  'Cadastrar e Menu': 'Registrar y Menú',
  'Para comunicar um desaparecimento, toque em "Cadastrar". No computador, use o botão laranja "Cadastrar pessoa" embaixo do mapa. No "Menu" ficam a Sofia, o seu perfil, as configurações e a ajuda.':
    'Para comunicar una desaparición, toca "Registrar". En la computadora, usa el botón naranja "Registrar persona" debajo del mapa. En el "Menú" están Sofia, tu perfil, la configuración y la ayuda.',
  'Pronto! Como você quer começar?': '¡Listo! ¿Cómo quieres empezar?',
  'Para ver este passo a passo de novo, abra o Menu e toque em "Como usar o app".':
    'Para ver este paso a paso de nuevo, abre el Menú y toca "Cómo usar la app".',
  'Adultos': 'Adultos',
  'Adolescente': 'Adolescente',
  'Criança': 'Niño/a',
  'Pessoa idosa': 'Persona mayor',
  'Adulto': 'Adulto',
  // Rodada 4 — Avisos de segurança no mapa e cartão flutuante
  'Posso avisar sobre uma rua perigosa?': '¿Puedo avisar sobre una calle peligrosa?',
  'O mapa do Início mostra losangos amarelos com avisos da comunidade, como "assaltos frequentes" ou "rua deserta à noite". Toque num aviso para ver o horário e a referência do lugar e marcar "Continua assim" ou "Não está mais assim". Para avisar, entre na sua conta e toque em "Adicionar aviso". Fale do lugar, nunca de pessoas: sem nomes, placas ou telefones. O aviso some em 30 dias se ninguém confirmar. São relatos da comunidade, não verificados, e não substituem a polícia: em perigo, use "Pedir ajuda".':
    'El mapa de Inicio muestra rombos amarillos con avisos de la comunidad, como "robos frecuentes" o "calle desierta de noche". Toca un aviso para ver el horario y la referencia del lugar y marcar "Sigue así" o "Ya no está así". Para avisar, inicia sesión y toca "Agregar aviso". Habla del lugar, nunca de personas: sin nombres, matrículas ni teléfonos. El aviso desaparece en 30 días si nadie lo confirma. Son relatos de la comunidad, no verificados, y no reemplazan a la policía: en peligro, usa "Pedir ayuda".',
  'aviso rua perigosa assalto deserta escura iluminação horário segurança comunidade mapa':
    'aviso calle peligrosa robo desierta oscura iluminación horario seguridad comunidad mapa',
  'Localização indisponível': 'Ubicación no disponible',
  'Permita o acesso à localização ou toque no mapa para marcar o lugar.':
    'Permite el acceso a la ubicación o toca el mapa para marcar el lugar.',
  'Não coloque telefone, CPF, e-mail ou perfil. Fale do lugar, não de pessoas.':
    'No pongas teléfono, CPF, correo ni perfil. Habla del lugar, no de personas.',
  'Marque o local no mapa.': 'Marca el lugar en el mapa.',
  'Escolha o tipo de aviso.': 'Elige el tipo de aviso.',
  'Escreva uma referência do local (rua, praça ou ponto conhecido).':
    'Escribe una referencia del lugar (calle, plaza o punto conocido).',
  'Confirme a declaração para publicar.': 'Confirma la declaración para publicar.',
  'Aviso publicado': 'Aviso publicado',
  'Ele aparece no mapa para quem estiver por perto e fica {days} dias, ou mais se outras pessoas confirmarem.':
    'Aparece en el mapa para quien esté cerca y se queda {days} días, o más si otras personas lo confirman.',
  'Não foi possível publicar': 'No se pudo publicar',
  'Tente de novo em instantes.': 'Inténtalo de nuevo en un momento.',
  'Local do aviso': 'Lugar del aviso',
  'Ajude quem passa por aqui': 'Ayuda a quien pasa por aquí',
  'Avise sobre um lugar, não sobre pessoas. É um relato da comunidade e não substitui a polícia: em perigo, use "Pedir ajuda".':
    'Avisa sobre un lugar, no sobre personas. Es un relato de la comunidad y no reemplaza a la policía: en peligro, usa "Pedir ayuda".',
  'Onde?': '¿Dónde?',
  'Toque no mapa ou arraste o marcador para ajustar.':
    'Toca el mapa o arrastra el marcador para ajustar.',
  'Toque no mapa para marcar o lugar.': 'Toca el mapa para marcar el lugar.',
  'O que acontece neste lugar?': '¿Qué pasa en este lugar?',
  'Em que horário?': '¿En qué horario?',
  'Referência do local': 'Referencia del lugar',
  'Rua, praça ou ponto conhecido': 'Calle, plaza o punto conocido',
  'Ex.: Rua das Flores, perto da praça': 'Ej.: Rua das Flores, cerca de la plaza',
  'Observação (opcional)': 'Observación (opcional)',
  'Ex.: Prefira a avenida depois das 20h.': 'Ej.: Prefiere la avenida después de las 20 h.',
  'Antes de publicar': 'Antes de publicar',
  'Fale do lugar, não de pessoas: sem nomes, placas, telefones ou aparência de ninguém.':
    'Habla del lugar, no de personas: sin nombres, matrículas, teléfonos ni apariencia de nadie.',
  'Seu nome não aparece no mapa, mas o aviso fica ligado à sua conta. Não é anônimo.':
    'Tu nombre no aparece en el mapa, pero el aviso queda vinculado a tu cuenta. No es anónimo.',
  'O aviso some em {days} dias se ninguém confirmar. Quem passar por lá pode marcar "Não está mais assim".':
    'El aviso desaparece en {days} días si nadie lo confirma. Quien pase por allí puede marcar "Ya no está así".',
  'Avisos falsos, ofensivos ou preconceituosos violam as regras de uso e podem ser removidos.':
    'Los avisos falsos, ofensivos o con prejuicios violan las reglas de uso y pueden ser eliminados.',
  'Ler as regras de uso': 'Leer las reglas de uso',
  'Declaro que este aviso é verdadeiro, fala só do lugar e não cita pessoas.':
    'Declaro que este aviso es verdadero, habla solo del lugar y no menciona a personas.',
  'Publicar aviso': 'Publicar aviso',
  'Para confirmar ou atualizar um aviso, entre na sua conta. Assim cada pessoa vota uma vez.':
    'Para confirmar o actualizar un aviso, inicia sesión. Así cada persona vota una vez.',
  'Ver detalhes': 'Ver detalles',
  'Na página da pessoa você pode avisar que a viu por perto.':
    'En la página de la persona puedes avisar que la viste cerca.',
  'Aviso da comunidade': 'Aviso de la comunidad',
  '{count} confirmação': '{count} confirmación',
  '{count} confirmações': '{count} confirmaciones',
  'Continua assim': 'Sigue así',
  'Não está mais assim': 'Ya no está así',
  'Relato da comunidade, não verificado. Em perigo, use "Pedir ajuda".':
    'Relato de la comunidad, no verificado. En peligro, usa "Pedir ayuda".',
  'Denunciar este aviso': 'Denunciar este aviso',
  'Denunciar': 'Denunciar',
  'Esconder avisos de segurança': 'Ocultar avisos de seguridad',
  'Mostrar avisos de segurança': 'Mostrar avisos de seguridad',
  'Adicionar aviso de segurança': 'Agregar aviso de seguridad',
  'Avise sobre uma rua ou lugar perigoso': 'Avisa sobre una calle o lugar peligroso',
  'Adicionar aviso': 'Agregar aviso',
  'Avisar sobre um lugar perigoso': 'Avisar sobre un lugar peligroso',
  'Cada foto no mapa é uma pessoa procurada: toque nela para ver um resumo. Os botões no alto filtram por idade. A borda usa a cor do tema e o botão escolhido fica preenchido.':
    'Cada foto en el mapa es una persona buscada: tócala para ver un resumen. Los botones de arriba filtran por edad. El borde usa el color del tema y el botón elegido se rellena.',
  'Avisos de segurança': 'Avisos de seguridad',
  'Os losangos amarelos são avisos da comunidade, como "rua deserta à noite". Toque para ver e confirmar. Para avisar sobre um lugar, use "Adicionar aviso".':
    'Los rombos amarillos son avisos de la comunidad, como "calle desierta de noche". Tócalos para ver y confirmar. Para avisar sobre un lugar, usa "Agregar aviso".',
  'Atenção redobrada': 'Atención redoblada',
  'Lugar arriscado: fique atento ao passar.': 'Lugar riesgoso: mantente atento al pasar.',
  'Assaltos frequentes': 'Robos frecuentes',
  'Relatos repetidos de roubo ou furto.': 'Relatos repetidos de robo o hurto.',
  'Rua deserta': 'Calle desierta',
  'Pouco movimento e pouca gente por perto.': 'Poco movimiento y poca gente cerca.',
  'Iluminação ruim': 'Mala iluminación',
  'Rua escura ou postes apagados.': 'Calle oscura o postes apagados.',
  'Evite neste horário': 'Evita en este horario',
  'Tranquilo em parte do dia, arriscado em outra.': 'Tranquilo en parte del día, riesgoso en otra.',
  'Outro cuidado': 'Otro cuidado',
  'Outro motivo para redobrar a atenção.': 'Otro motivo para redoblar la atención.',
  'Qualquer horário': 'Cualquier horario',
  'Madrugada': 'Madrugada',
  'Manhã': 'Mañana',
  'Tarde': 'Tarde',
  'Noite': 'Noche',
  'Publicado hoje': 'Publicado hoy',
  'Publicado ontem': 'Publicado ayer',
  'Publicado há {count} dias': 'Publicado hace {count} días',
  'Aviso de segurança: {reference}': 'Aviso de seguridad: {reference}',
  'Identificação do aviso: {id}': 'Identificación del aviso: {id}',
  'Motivo (aviso falso, ofensivo, preconceituoso, cita pessoas, já não é verdade, outro):':
    'Motivo (aviso falso, ofensivo, con prejuicios, menciona a personas, ya no es verdad, otro):',
  'Novo aviso de segurança': 'Nuevo aviso de seguridad',
  '{name}: voltar ao início': '{name}: volver al inicio',
  'Padrões de segurança infantil': 'Normas de seguridad infantil',
  'Última atualização: 19 de novembro de 2026': 'Última actualización: 19 de noviembre de 2026',
  'Compromisso com a segurança infantil': 'Compromiso con la seguridad infantil',
  'O Encontra-me, produto da Nexora Prism, não tolera abuso ou exploração sexual infantil (CSAE) nem material de abuso sexual infantil (CSAM). Esta regra vale para qualquer pessoa que use o app e para todo conteúdo ou interação nele.':
    'Encontra-me, un producto de Nexora Prism, no tolera el abuso ni la explotación sexual infantil (CSAE), ni el material de abuso sexual infantil (CSAM). Esta regla se aplica a todas las personas que usan la app y a todo el contenido y las interacciones que ocurren en ella.',
  'Condutas proibidas': 'Conductas prohibidas',
  'É proibido usar o Encontra-me para aliciar ou preparar crianças para exploração sexual (grooming), praticar extorsão sexual, facilitar tráfico ou exploração sexual de crianças, solicitar ou compartilhar CSAM, ou de qualquer outra forma sexualizar, abusar ou colocar uma criança em risco. Não publique, envie, peça, armazene nem compartilhe esse material.':
    'Está prohibido usar Encontra-me para captar o preparar a menores para la explotación sexual (grooming), extorsionarlos sexualmente, facilitar la trata o explotación sexual de menores, solicitar o compartir CSAM, o sexualizar, abusar o poner en riesgo a un menor de cualquier otra forma. No publiques, envíes, solicites, almacenes ni compartas este material.',
  'Como denunciar': 'Cómo denunciar',
  'Denuncie conteúdo ou comportamento preocupante no app em Ajuda e suporte › Denunciar conteúdo ou golpe. Você também pode escrever para {email}. A denúncia só chega à equipe quando você envia o e-mail. Se uma criança estiver em perigo imediato, procure os serviços de emergência e as autoridades locais.':
    'Denuncia contenido o comportamiento preocupante desde la app en Ayuda y soporte › Denunciar contenido o estafa. También puedes escribir a {email}. El equipo recibe la denuncia solo cuando envías el correo. Si un menor está en peligro inmediato, contacta con los servicios de emergencia y las autoridades locales.',
  'Tratamento de denúncias e medidas': 'Gestión de denuncias y medidas',
  'A Nexora Prism analisará as denúncias recebidas e tomará as medidas cabíveis conforme as leis aplicáveis. Quando tivermos conhecimento de CSAM ou de exploração sexual infantil, poderemos restringir conteúdo ou contas e comunicar as autoridades competentes, conforme exigido por lei. Não use nem reenvie o material para comprovar uma denúncia; informe o contexto e onde ele aparece no app.':
    'Nexora Prism revisará las denuncias recibidas y tomará las medidas adecuadas conforme a las leyes aplicables. Cuando tengamos conocimiento de CSAM o explotación sexual infantil, podremos restringir contenido o cuentas y comunicarlo a las autoridades competentes cuando la ley lo exija. No uses ni reenvíes el material para respaldar una denuncia; describe el contexto y dónde aparece en la app.',
  'Leis e cooperação': 'Leyes y cooperación',
  'Cumprimos as leis aplicáveis de proteção infantil e cooperamos com autoridades competentes quando exigido por lei. Esta política complementa as Regras de uso do Encontra-me.':
    'Cumplimos las leyes aplicables de protección infantil y cooperamos con las autoridades competentes cuando la ley lo exige. Esta política complementa las Normas de uso de Encontra-me.',
  'Contato de segurança infantil': 'Contacto de seguridad infantil',
  'O ponto de contato de segurança infantil da Nexora Prism é {name}. Para questões sobre prevenção de CSAM e conformidade com os padrões de segurança infantil do Google Play, contate {email}.':
    'La persona de contacto de seguridad infantil de Nexora Prism es {name}. Para consultas sobre la prevención del CSAM y el cumplimiento de las normas de seguridad infantil de Google Play, contacta con {email}.',
  // refino premium (12/2026)
  'Você já avisou sobre este lugar':
    'Ya avisaste sobre este lugar',
  'Já existe um aviso seu igual aqui perto. Ele continua no mapa enquanto for confirmado.':
    'Ya tienes un aviso igual aquí cerca. Sigue en el mapa mientras otras personas lo confirmen.',
  'Já existe um aviso igual aqui perto':
    'Ya existe un aviso igual aquí cerca',
  'Em vez de publicar outro, confirme o aviso que já existe. Assim o mapa não repete o mesmo relato.':
    'En lugar de publicar otro, confirma el aviso que ya existe. Así el mapa no repite el mismo relato.',
  'Confirmar o aviso existente':
    'Confirmar el aviso existente',
  'Aviso confirmado':
    'Aviso confirmado',
  'Obrigado. A confirmação mantém o aviso no mapa por mais tempo.':
    'Gracias. La confirmación mantiene el aviso en el mapa por más tiempo.',
  'Não foi possível confirmar':
    'No se pudo confirmar',
  'Confirmado por {count} pessoas':
    'Confirmado por {count} personas',
  'Informações divergentes':
    'Información contradictoria',
  'Ainda não confirmado':
    'Aún no confirmado',
  'Você publicou este aviso. Quem passar pelo lugar pode confirmar ou atualizar.':
    'Publicaste este aviso. Quien pase por el lugar puede confirmarlo o actualizarlo.',
  'Relato da comunidade confirmado por outras pessoas, não é ocorrência oficial. Em perigo, use "Pedir ajuda".':
    'Relato de la comunidad confirmado por otras personas, no es un registro oficial. En peligro, usa "Pedir ayuda".',
  'Há pessoas dizendo que não está mais assim. Confira antes de evitar o lugar.':
    'Hay personas que dicen que ya no es así. Verifica antes de evitar el lugar.',
  'Aparência da Sofia':
    'Apariencia de Sofia',
  'Vale só para a conversa com a Sofia. O resto do app segue Configurações › Aparência.':
    'Solo vale para la conversación con Sofia. El resto de la app sigue Configuración › Apariencia.',
  'Conteúdo sexual não é permitido no Encontra-me.':
    'El contenido sexual no está permitido en Encontra-me.',
  'Conteúdo sexual envolvendo crianças ou adolescentes é crime. Se você tem informação sobre exploração, denuncie no Disque 100.':
    'El contenido sexual que involucra a niños o adolescentes es un delito. Si tienes información sobre explotación, denúncialo en el Disque 100.',
  'Ameaças não são permitidas. Se alguém ameaçou você, ligue 190.':
    'Las amenazas no están permitidas. Si alguien te amenazó, llama al 190.',
  'Não incentive violência nem "justiça com as próprias mãos". Leve a informação à polícia.':
    'No incentives la violencia ni la "justicia por mano propia". Lleva la información a la policía.',
  'Incentivar alguém a se machucar não é permitido.':
    'Incentivar a alguien a hacerse daño no está permitido.',
  'Ofensas e discriminação não são permitidas.':
    'Las ofensas y la discriminación no están permitidas.',
  'Revise o texto: palavrões e ofensas não são permitidos aqui.':
    'Revisa el texto: las groserías y ofensas no están permitidas aquí.',
  'O texto parece ter telefone, e-mail, perfil ou endereço. Divulgar esses dados pode expor você e outras pessoas.':
    'El texto parece tener teléfono, correo, perfil o dirección. Divulgar estos datos puede exponerte a ti y a otras personas.',
  'Parece que você está passando por um momento muito difícil. Você não precisa enfrentar isso sozinho(a): o CVV atende 24 horas pelo 188 (ligação gratuita).':
    'Parece que estás pasando por un momento muy difícil. No tienes que enfrentarlo solo(a): el CVV atiende las 24 horas en el 188 (llamada gratuita).',
  'Estamos com você':
    'Estamos contigo',
  'Enviar mensagem':
    'Enviar mensaje',
  'Revise antes de publicar':
    'Revisa antes de publicar',
  'Publicar assim mesmo':
    'Publicar de todos modos',
  'Revisar':
    'Revisar',
  'Sem conexão com o servidor. Suas informações continuam salvas.':
    'Sin conexión con el servidor. Tu información sigue guardada.',
  'Tentando…':
    'Intentando…',
  'Tentar de novo':
    'Intentar de nuevo',
  'Sofia e grupos de apoio':
    'Sofia y grupos de apoyo',
  'O que são os grupos de apoio?':
    '¿Qué son los grupos de apoyo?',
  'São conversas entre pessoas que usam o app, para troca de apoio. O grupo "Apoio" é aberto a quem tem conta. Você também pode criar um grupo para sua cidade, bairro ou assunto (até 5 abertos) e escolher se a entrada precisa de aprovação. Para ler e publicar num grupo criado por alguém, é preciso participar. Não compartilhe telefone, endereço ou documentos: mensagens com ofensa, ameaça ou conteúdo sexual não são publicadas.':
    'Son conversaciones entre personas que usan la app, para apoyarse. El grupo "Apoio" está abierto a quien tiene cuenta. También puedes crear un grupo para tu ciudad, barrio o tema (hasta 5 abiertos) y elegir si la entrada necesita aprobación. Para leer y publicar en un grupo creado por otra persona, hay que participar. No compartas teléfono, dirección ni documentos: los mensajes con insultos, amenazas o contenido sexual no se publican.',
  'grupo conversa comunidade criar participar':
    'grupo conversación comunidad crear participar',
  'Quem cuida de um grupo de apoio?':
    '¿Quién cuida un grupo de apoyo?',
  'Quem cria o grupo é o dono. Ele pode nomear administradores e moderadores. Moderadores aprovam pedidos de entrada, ocultam mensagens e removem participantes; administradores também editam e encerram o grupo. Qualquer pessoa pode denunciar uma mensagem ou o grupo inteiro: a denúncia vai para a equipe do Encontra-me.':
    'Quien crea el grupo es el dueño y puede nombrar administradores y moderadores. Los moderadores aprueban solicitudes, ocultan mensajes y quitan participantes; los administradores también editan y cierran el grupo. Cualquier persona puede denunciar un mensaje o el grupo entero: la denuncia va al equipo de Encontra-me.',
  'moderador administrador dono denunciar remover aprovar':
    'moderador administrador dueño denunciar quitar aprobar',
  'Grupos de apoio':
    'Grupos de apoyo',
  'Pedidos para entrar nos grupos que você modera e a resposta aos seus pedidos.':
    'Solicitudes para entrar en los grupos que moderas y la respuesta a tus solicitudes.',
  'Pedido enviado':
    'Solicitud enviada',
  'Quem administra o grupo vai analisar. Você recebe acesso às mensagens quando for aprovado.':
    'Quien administra el grupo lo revisará. Verás los mensajes cuando te aprueben.',
  'Não foi possível entrar no grupo':
    'No fue posible entrar al grupo',
  'Cancelar o pedido?':
    '¿Cancelar la solicitud?',
  'Sair do grupo?':
    '¿Salir del grupo?',
  'Você deixa de ver as mensagens. Pode pedir para entrar de novo depois.':
    'Dejarás de ver los mensajes. Puedes pedir entrar de nuevo después.',
  'Cancelar pedido':
    'Cancelar solicitud',
  'Não foi possível sair do grupo':
    'No fue posible salir del grupo',
  'Não foi possível enviar':
    'No fue posible enviar',
  'Apagar sua mensagem?':
    '¿Borrar tu mensaje?',
  'Ocultar esta mensagem?':
    '¿Ocultar este mensaje?',
  'A mensagem some para todos e fica registrada no histórico do grupo.':
    'El mensaje desaparece para todos y queda registrado en el historial del grupo.',
  'Ocultar':
    'Ocultar',
  'Não foi possível ocultar':
    'No fue posible ocultar',
  'A denúncia vai para a equipe do Encontra-me analisar.':
    'La denuncia va al equipo de Encontra-me para revisión.',
  'Denunciar este grupo?':
    '¿Denunciar este grupo?',
  'Use para golpe, assédio, conteúdo impróprio ou grupo falso. A equipe do Encontra-me analisa.':
    'Úsalo para estafas, acoso, contenido inapropiado o grupos falsos. El equipo de Encontra-me lo revisa.',
  'Encerrar o grupo?':
    '¿Cerrar el grupo?',
  'O grupo sai da busca e ninguém mais publica. As mensagens continuam visíveis para quem participa.':
    'El grupo sale de la búsqueda y nadie más publica. Los mensajes siguen visibles para quienes participan.',
  'Encerrar':
    'Cerrar',
  'Não foi possível encerrar':
    'No fue posible cerrar',
  'Excluir o grupo?':
    '¿Eliminar el grupo?',
  'O grupo some para todas as pessoas. Esta ação não pode ser desfeita pelo app.':
    'El grupo desaparece para todas las personas. Esta acción no se puede deshacer en la app.',
  'Excluir':
    'Eliminar',
  'Não foi possível excluir':
    'No fue posible eliminar',
  'Participantes e pedidos':
    'Participantes y solicitudes',
  'Participantes':
    'Participantes',
  'Editar':
    'Editar',
  'Denunciar grupo':
    'Denunciar grupo',
  '1 participante':
    '1 participante',
  '{count} participantes':
    '{count} participantes',
  'Grupo encerrado: as mensagens ficam só para leitura.':
    'Grupo cerrado: los mensajes son solo de lectura.',
  'Pedir para entrar':
    'Pedir entrar',
  'Entrar no grupo':
    'Entrar al grupo',
  'Pedido enviado. Quem administra o grupo vai analisar.':
    'Solicitud enviada. Quien administra el grupo la revisará.',
  'Sair do grupo':
    'Salir del grupo',
  'As mensagens ficam visíveis só para quem participa do grupo.':
    'Los mensajes son visibles solo para quienes participan del grupo.',
  'Não foi possível carregar as mensagens.':
    'No fue posible cargar los mensajes.',
  'Ainda não há publicações. Comece a conversa.':
    'Todavía no hay publicaciones. Empieza la conversación.',
  'Comentando a publicação de {name}':
    'Comentando la publicación de {name}',
  'Escreva um comentário':
    'Escribe un comentario',
  'Escreva para o grupo':
    'Escribe al grupo',
  'Seja gentil. Não publique telefone, endereço nem documentos.':
    'Sé amable. No publiques teléfono, dirección ni documentos.',
  'Comentar':
    'Comentar',
  'Publicar':
    'Publicar',
  'Comentar ({count})':
    'Comentar ({count})',
  'Você':
    'Tú',
  'Não foi possível aprovar':
    'No fue posible aprobar',
  'Recusar o pedido?':
    '¿Rechazar la solicitud?',
  'A pessoa não é avisada e pode pedir de novo depois.':
    'La persona no recibe aviso y puede pedir de nuevo después.',
  'Recusar':
    'Rechazar',
  'Não foi possível recusar':
    'No fue posible rechazar',
  'Não foi possível mudar o papel':
    'No fue posible cambiar el rol',
  'Remover {name} do grupo?':
    '¿Quitar a {name} del grupo?',
  'A pessoa deixa de ver as mensagens e não pode entrar de novo por conta própria.':
    'La persona deja de ver los mensajes y no puede volver a entrar por su cuenta.',
  'Não foi possível remover':
    'No fue posible quitar',
  'Entre no grupo para ver quem participa.':
    'Entra al grupo para ver quién participa.',
  'Pedidos para entrar':
    'Solicitudes para entrar',
  'Nenhum pedido no momento.':
    'No hay solicitudes por ahora.',
  'Aprovar':
    'Aprobar',
  'Histórico do grupo':
    'Historial del grupo',
  'Só quem modera vê o histórico.':
    'Solo quien modera ve el historial.',
  'Nada registrado ainda.':
    'Nada registrado todavía.',
  'Tornar {role}':
    'Hacer {role}',
  'Não coloque telefone, e-mail, @perfil ou endereço com número.':
    'No pongas teléfono, correo, @perfil ni dirección con número.',
  'Use até {max} caracteres.':
    'Usa hasta {max} caracteres.',
  'Dê um nome ao grupo.':
    'Ponle un nombre al grupo.',
  'Use pelo menos {min} letras.':
    'Usa al menos {min} letras.',
  'Escolha o assunto do grupo.':
    'Elige el tema del grupo.',
  'Informe a cidade do grupo.':
    'Indica la ciudad del grupo.',
  'Não foi possível salvar o grupo':
    'No fue posible guardar el grupo',
  'O grupo aparece na busca para quem tem conta. Não coloque telefone, endereço ou documentos de ninguém: combinem por mensagem dentro do grupo.':
    'El grupo aparece en la búsqueda para quien tiene cuenta. No pongas teléfono, dirección ni documentos de nadie: combinen por mensaje dentro del grupo.',
  'Escolher imagem do grupo':
    'Elegir imagen del grupo',
  'Imagem do grupo (opcional)':
    'Imagen del grupo (opcional)',
  'PNG ou JPG, até 1 MB. Evite fotos de crianças e de documentos.':
    'PNG o JPG, hasta 1 MB. Evita fotos de niños y de documentos.',
  'Remover imagem':
    'Quitar imagen',
  'Nome do grupo':
    'Nombre del grupo',
  'Ex.: Famílias do Barreiro':
    'Ej.: Familias de Barreiro',
  'Descrição':
    'Descripción',
  'Para quem é o grupo e como ele ajuda.':
    'Para quién es el grupo y cómo ayuda.',
  'Bairro ou região':
    'Barrio o región',
  'Ex.: Barreiro':
    'Ej.: Barreiro',
  'Aprovar quem pede para entrar':
    'Aprobar a quien pide entrar',
  'Recomendado. Você (ou um moderador) aprova cada pessoa antes de ela ver as mensagens.':
    'Recomendado. Tú (o un moderador) apruebas a cada persona antes de que vea los mensajes.',
  'Salvar alterações':
    'Guardar cambios',
  'Criar grupo':
    'Crear grupo',
  'Busca por uma pessoa':
    'Búsqueda de una persona',
  'Famílias':
    'Familias',
  'Luto e acolhimento':
    'Duelo y acogida',
  'Voluntários':
    'Voluntarios',
  'Outro assunto':
    'Otro tema',
  'Dono':
    'Dueño',
  'Administrador':
    'Administrador',
  'Moderador':
    'Moderador',
  'Participante':
    'Participante',
  '{name} criou o grupo':
    '{name} creó el grupo',
  '{name} editou o grupo':
    '{name} editó el grupo',
  '{name} entrou no grupo':
    '{name} entró al grupo',
  '{name} pediu para entrar':
    '{name} pidió entrar',
  '{name} aprovou um pedido':
    '{name} aprobó una solicitud',
  '{name} recusou um pedido':
    '{name} rechazó una solicitud',
  '{name} saiu do grupo':
    '{name} salió del grupo',
  '{name} removeu um participante':
    '{name} quitó a un participante',
  '{name} mudou um papel':
    '{name} cambió un rol',
  '{name} ocultou uma mensagem':
    '{name} ocultó un mensaje',
  '{name} encerrou o grupo':
    '{name} cerró el grupo',
  '{name} excluiu o grupo':
    '{name} eliminó el grupo',
  '{name} fez uma alteração':
    '{name} hizo un cambio',
  'Aberto a todas as contas':
    'Abierto a todas las cuentas',
  'Encerrado':
    'Cerrado',
  'Entrada com aprovação':
    'Entrada con aprobación',
  'Entrada livre':
    'Entrada libre',
  'Descobrir':
    'Descubrir',
  'Meus grupos':
    'Mis grupos',
  'Grupos de apoio entre famílias, amigos e voluntários. Não substituem a polícia nem atendimento profissional.':
    'Grupos de apoyo entre familias, amigos y voluntarios. No sustituyen a la policía ni a la atención profesional.',
  'Buscar por nome ou assunto':
    'Buscar por nombre o tema',
  'Criar um grupo':
    'Crear un grupo',
  'Não foi possível carregar os grupos.':
    'No fue posible cargar los grupos.',
  'Você ainda não participa de nenhum grupo.':
    'Todavía no participas en ningún grupo.',
  'Nenhum grupo encontrado.':
    'No se encontraron grupos.',
  'Crie um grupo para a sua cidade, bairro ou assunto e convide quem pode ajudar.':
    'Crea un grupo para tu ciudad, barrio o tema e invita a quien pueda ayudar.',
  'Não foi possível carregar os alertas.':
    'No fue posible cargar las alertas.',
  'Limite atingido. Tente de novo mais tarde.':
    'Límite alcanzado. Intenta de nuevo más tarde.',
  'Este texto não pode ser publicado. Revise e tente de novo.':
    'Este texto no se puede publicar. Revísalo e intenta de nuevo.',
  'Você não tem permissão para isso.':
    'No tienes permiso para eso.',
  'Entre no grupo para ver e publicar.':
    'Entra al grupo para ver y publicar.',
  'Este grupo foi encerrado.':
    'Este grupo fue cerrado.',
  'Você atingiu o limite permitido por agora. Encerre um item antigo ou tente mais tarde.':
    'Llegaste al límite permitido por ahora. Cierra un elemento antiguo o intenta más tarde.',
  'Muitas mensagens seguidas ou repetidas. Espere um pouco antes de enviar de novo.':
    'Demasiados mensajes seguidos o repetidos. Espera un poco antes de enviar de nuevo.',
  'A mensagem é longa demais.':
    'El mensaje es demasiado largo.',
  'Este grupo não está mais disponível.':
    'Este grupo ya no está disponible.',
  'Editar grupo':
    'Editar grupo',
  'Novo grupo de apoio':
    'Nuevo grupo de apoyo',
  'Não foi possível carregar a lista.':
    'No fue posible cargar la lista.',
  'Os novos grupos de apoio estão sendo ativados.':
    'Los nuevos grupos de apoyo se están activando.',
  'Enquanto isso, a conversa do grupo Apoio continua aberta a quem tem conta.':
    'Mientras tanto, la conversación del grupo Apoio sigue abierta a quien tiene cuenta.',
  'Abrir o grupo Apoio':
    'Abrir el grupo Apoio',
  'Anúncio': 'Anuncio',
  'Ad': 'Ad',
  'Anúncio de demonstração': 'Anuncio de demostración',
  'Espaço reservado para anúncio.': 'Espacio reservado para un anuncio.',
  'No aplicativo publicado, este espaço mostra um anúncio do Google.':
    'En la aplicación publicada, este espacio muestra un anuncio de Google.',
  'Preferências de anúncio': 'Preferencias de anuncios',
  'Veja ou altere o consentimento para anúncios personalizados.':
    'Consulta o cambia el consentimiento para anuncios personalizados.',
  'No site, as preferências de anúncio aparecem no aviso do Google, quando ele for exigido. No aplicativo, use um build nativo.':
    'En el sitio, las preferencias de anuncios aparecen en el aviso de Google, cuando se exige. En la aplicación, usa una compilación nativa.',
  'O app mostra anúncios?': '¿La aplicación muestra anuncios?',
  'Sim, em três lugares: cards marcados como Anúncio no meio de "Alertas recentes" (no computador, na lista "Pessoas próximas"), um anúncio horizontal no fim do cadastro de pessoa e um cartão de anúncio na conversa com a Sofia, depois de algumas mensagens. Não há anúncio em tela cheia. Busca de pessoas e emergência continuam gratuitas. Os anúncios podem ser personalizados: o Google pode usar o identificador de publicidade do aparelho, depois do seu consentimento. Nome, foto, telefone e a conversa com a Sofia não são enviados para escolher o anúncio. Para mudar a escolha, use Configurações › Privacidade e localização › Preferências de anúncio.':
    'Sí, en tres lugares: tarjetas marcadas como Anuncio en medio de "Alertas recientes" (en la computadora, en la lista "Personas cercanas"), un anuncio horizontal al final del registro de persona y una tarjeta de anuncio en la conversación con Sofia, después de algunos mensajes. No hay anuncios a pantalla completa. La búsqueda de personas y la emergencia siguen siendo gratuitas. Los anuncios pueden ser personalizados: Google puede usar el identificador de publicidad del aparato, después de tu consentimiento. Nombre, foto, teléfono y la conversación con Sofia no se envían para elegir el anuncio. Para cambiar la elección, usa Configuración › Privacidad y ubicación › Preferencias de anuncios.',
  'anúncio publicidade ads google personalizado consentimento':
    'anuncio publicidad ads google personalizado consentimiento',
  'Anúncios: cards marcados como Anúncio em Alertas recentes, no fim do cadastro e, às vezes, na conversa com a Sofia. Podem ser personalizados, com o seu consentimento. Casos, fotos e a conversa não são usados para escolher o anúncio.':
    'Anuncios: tarjetas marcadas como Anuncio en Alertas recientes, al final del registro y, a veces, en la conversación con Sofia. Pueden ser personalizados, con tu consentimiento. Casos, fotos y la conversación no se usan para elegir el anuncio.',
};
