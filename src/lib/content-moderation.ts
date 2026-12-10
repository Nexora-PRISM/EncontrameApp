/**
 * Moderação de texto antes de publicar (grupos de apoio, avisos de segurança, relatos e cadastros).
 *
 * O Encontra-me lida com desaparecimentos e situações delicadas: palavras como "morte", "suicídio",
 * "abuso" ou "estupro" aparecem em relatos legítimos, pedidos de ajuda e prevenção. Por isso a
 * análise é por EXPRESSÃO e CONTEXTO, nunca por palavra solta:
 *
 * - `block`: claramente proibido (pornografia, conteúdo sexual envolvendo menores, ameaça, incentivo
 *   à violência ou à automutilação de outra pessoa, ofensa e discriminação em espaço comunitário);
 * - `warn`: pode ser legítimo, mas pede revisão de quem escreve (dados pessoais, palavrão citado num
 *   relato, termos ambíguos). A pessoa pode corrigir ou enviar assim mesmo;
 * - `support`: a própria pessoa parece estar em risco. Nunca bloqueia: mostra acolhimento e o CVV;
 * - `allow`: segue normalmente.
 *
 * Também desfaz disfarces comuns (acentos, letras repetidas, números no lugar de letras e letras
 * separadas por pontos ou espaços). Sem React e sem textos traduzidos: testado em
 * `tests/content-moderation.test.mjs`. A API continua sendo a palavra final (denúncia e equipe).
 */

export type ModerationContext = 'community' | 'report';

export type ModerationCategory =
  | 'sexual'
  | 'minor-sexual'
  | 'threat'
  | 'violence-incitement'
  | 'self-harm-incitement'
  | 'hate'
  | 'insult'
  | 'personal-data'
  | 'self-harm-risk';

export type ModerationDecision =
  | { action: 'allow' }
  | { action: 'block' | 'warn' | 'support'; category: ModerationCategory };

/** Minúsculas, sem acento, com números/símbolos trocados por letras e repetições encurtadas. */
export function normalizeForModeration(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/\s+/)
    .map((token) => token.replace(/^[^\p{L}\p{N}@$]+|[^\p{L}\p{N}@$]+$/gu, ''))
    .map((token) => (/\p{L}/u.test(token) ? deLeet(token) : token))
    .join(' ')
    .replace(/(\p{L})\1{2,}/gu, '$1$1')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Números e símbolos usados no lugar de letras, só dentro de palavras ("p0rr4" → "porra"). */
function deLeet(token: string): string {
  return token
    .replace(/[0]/g, 'o')
    .replace(/[@4]/g, 'a')
    .replace(/[1!|]/g, 'i')
    .replace(/3/g, 'e')
    .replace(/[5$]/g, 's')
    .replace(/7/g, 't');
}

/** Junta letras separadas por pontos, traços ou espaços ("p.u.t.a", "p u t a" → "puta"). */
function collapseSpacedLetters(text: string): string {
  return text.replace(/\b(?:\p{L}[\s._*-]){2,}\p{L}\b/gu, (match) => match.replace(/[\s._*-]/g, ''));
}

const words = (list: string[]) => new RegExp(`(^| )(${list.join('|')})( |$)`);

// Expressões (não palavras soltas) — sem acento, já normalizadas.
const SEXUAL = words([
  'porno\\w*',
  'pornografia',
  'nudes',
  'manda nude',
  'xvideos',
  'pornhub',
  'onlyfans',
  'sexo explicito',
  'punheta\\w*',
  'boquete\\w*',
  'siririca',
  'buceta\\w*',
  'pau duro',
  'manda foto pelad\\w',
  'foto pelad\\w',
  'video pelad\\w',
  'conteudo adulto',
  'pack do pezinho',
]);

const MINOR = words([
  'crianca\\w*',
  'menin[oa]s?',
  'novinh[oa]s?',
  'menor(es)? de idade',
  'adolescentes?',
  'garotinh[oa]s?',
  '(1[0-7]|[2-9]) anos',
  'bebes?',
]);

const THREAT = words([
  'vou te matar',
  'vou matar (voce|vc|tu|ele|ela|voces)',
  'te mato',
  'vou te pegar',
  'vou acabar com (voce|vc|sua vida|tua vida)',
  'sei onde (voce|vc|tu) mora\\w*',
  'vou te achar',
  'voce vai se arrepender',
  'vou quebrar (voce|vc|sua cara)',
  'sua familia vai pagar',
]);

const VIOLENCE_INCITEMENT = words([
  'tem que linchar',
  'vamos linchar',
  'bora linchar',
  'lincha(r|m)? (ele|ela|eles|esse|essa)',
  'mata(r|m)? (ele|ela|eles|esse|essa)',
  'matem (ele|ela|eles|esse|essa)',
  'quebra(r)? (ele|ela) (no pau|na porrada)',
  'tem que morrer',
  'merece morrer',
  'fazer justica com as proprias maos',
]);

const SELF_HARM_INCITEMENT = words([
  'vai se matar',
  'se mata logo',
  'se mata entao',
  'pode se matar',
  'devia se matar',
  'deveria se matar',
  'comete suicidio',
  'se suicida logo',
  'pula da ponte',
  'vai se cortar',
  'ninguem liga se (voce|vc) morrer',
]);

const SELF_HARM_RISK = words([
  'quero morrer',
  'vou me matar',
  'me matar',
  'tirar a minha vida',
  'tirar minha vida',
  'acabar com a minha vida',
  'acabar com minha vida',
  'nao quero mais viver',
  'nao aguento mais viver',
  'sem vontade de viver',
  'penso em suicidio',
  'pensando em suicidio',
  'pensando em me matar',
  'quero sumir para sempre',
  'quero me cortar',
  'vou me cortar',
  'quero me machucar',
]);

const HATE = words([
  'macaco imundo',
  'preto imundo',
  'raca inferior',
  'volta pra senzala',
  'volta para a senzala',
  'tinha que ser preto',
  'tinha que ser nordestino',
  'nordestino burro',
  'viado nojento',
  'sapatao nojent\\w',
  'traveco',
  'judeu sujo',
]);

const INSULT = words([
  'puta',
  'putas',
  'caralho',
  'porra',
  'merda',
  'fdp',
  'filh[oa] da puta',
  'vagabund[oa]s?',
  'arrombad[oa]s?',
  'otari[oa]s?',
  'imbecil',
  'babaca',
  'cuzao',
  'desgracad[oa]s?',
  'lixo humano',
  'vai se foder',
  'vai tomar no cu',
  'foda se',
  'fodase',
  'vtnc',
  'vsf',
  'pqp',
  'piranha',
  'idiota',
  'escrot[oa]',
  'corno',
]);

/** Termos que podem ser legítimos num relato mas merecem uma segunda olhada. */
const AMBIGUOUS = words([
  'transar',
  'macaco',
  'viado',
  'retardad[oa]s?',
  'mongoloide',
  'bandido bom e bandido morto',
]);

/** Telefone/CPF (8+ dígitos), e-mail, @perfil ou endereço com número. */
export function containsContactOrAddress(text: string): boolean {
  const digits = text.replace(/[\s.\-()/]/g, '');
  if (/\d{8,}/.test(digits)) return true;
  if (/\S+@\S+\.\S+/.test(text)) return true;
  if (/(^|\s)@\w{3,}/.test(text)) return true;
  return /\b(rua|r\.|avenida|av\.|travessa|alameda)\s+[\p{L}\s.]{2,40},?\s*(n[ºo°.]?\s*)?\d{1,5}\b/iu.test(
    text,
  );
}

/**
 * Analisa um texto antes de publicar. `community` (grupos, avisos): ofensas bloqueiam.
 * `report` (relatos de avistamento e cadastro): palavrão citado pede revisão, sem bloquear.
 */
export function moderateText(
  text: string,
  context: ModerationContext = 'community',
): ModerationDecision {
  if (!text || !text.trim()) return { action: 'allow' };
  const base = normalizeForModeration(text);
  const collapsed = normalizeForModeration(collapseSpacedLetters(text.toLowerCase()));
  // Também sem nenhuma letra repetida ("caraaalho" → "caralho"), sem perder "porra" no texto base.
  const single = base.replace(/(\p{L})\1+/gu, '$1');
  const variants = [...new Set([base, collapsed, single])];
  const hits = (pattern: RegExp) => variants.some((value) => pattern.test(value));

  if (hits(SEXUAL)) {
    return { action: 'block', category: hits(MINOR) ? 'minor-sexual' : 'sexual' };
  }
  if (hits(THREAT)) return { action: 'block', category: 'threat' };
  if (hits(SELF_HARM_INCITEMENT)) return { action: 'block', category: 'self-harm-incitement' };
  if (hits(VIOLENCE_INCITEMENT)) return { action: 'block', category: 'violence-incitement' };
  if (hits(HATE)) return { action: 'block', category: 'hate' };
  // Quem fala do próprio sofrimento recebe acolhimento, nunca bloqueio. Relato de ameaça de
  // outra pessoa ("ameaçou me matar") não é risco da própria pessoa.
  if (hits(SELF_HARM_RISK) && !hits(/ameac/)) {
    return { action: 'support', category: 'self-harm-risk' };
  }
  if (hits(INSULT)) {
    return { action: context === 'community' ? 'block' : 'warn', category: 'insult' };
  }
  // Relatos vão só para a equipe: referência de endereço ali é legítima.
  if (context === 'community' && containsContactOrAddress(text)) {
    return { action: 'warn', category: 'personal-data' };
  }
  if (hits(AMBIGUOUS)) return { action: 'warn', category: 'insult' };
  return { action: 'allow' };
}
