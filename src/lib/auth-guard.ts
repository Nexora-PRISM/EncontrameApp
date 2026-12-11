/** Rotas que exigem sessão (APIs [Authorize] + fluxo da Sofia). */
const PROTECTED_PREFIXES = [
  '/chat',
  '/grupo-chat',
  '/exercises',
  '/sofia-welcome',
  '/sofia-theme',
  '/sofia-perfil',
  '/perfil',
  '/aviso-seguranca',
  // Evolução: relatos da própria conta (GET /SightingReport/mine é autenticado).
  '/meus-relatos',
  // Evolução: Painel da equipe (a API confirma se a conta é da equipe).
  '/equipe',
  // Evolução (Encontra-me Vision): painel do responsável por câmera e ambiente institucional.
  // A cobertura pública ("/vision") continua aberta, sem conta.
  '/vision/minhas-cameras',
  '/vision/pedidos',
  '/vision/institucional',
  // Evolução (Central de Inteligência): ambiente institucional e central técnica. A pista confidencial e a
  // verificação de integridade continuam abertas, sem conta.
  '/institucional',
  '/central-tecnica',
  // Evolução: compartilhar trajeto (inclusive o convite, que só se aceita com conta).
  '/trajeto',
  // Atualização futura (ecossistema comercial): portal da empresa e atividade da conta. Empresas, benefícios,
  // impacto e parceiros continuam abertos, sem conta.
  '/empresas/painel',
  '/configuracoes-e-atividades',
  // Atualização futura (Encontra-me NEXT): avisos da conta e painel da família. Hub, mapa inteligente, assistente
  // e transparência continuam abertos, sem conta.
  '/central-alertas',
  '/meus-casos',
] as const;

/** Destinos internos permitidos após o login (protegidas + início). */
const ALLOWED_RETURN_TO = [
  ...PROTECTED_PREFIXES,
  '/inicio',
  '/vision',
  '/pessoa',
  '/configuracoes',
  '/ajuda',
  '/regras',
] as const;

function stripQueryAndHash(pathname: string) {
  const withoutHash = pathname.split('#')[0] ?? pathname;
  return withoutHash.split('?')[0] ?? withoutHash;
}

function matchesPrefix(path: string, prefix: string) {
  return path === prefix || path.startsWith(`${prefix}/`);
}

/** True quando a rota atual não deve montar sem usuário autenticado. */
export function isProtectedPath(pathname: string): boolean {
  const path = stripQueryAndHash(pathname);
  return PROTECTED_PREFIXES.some((prefix) => matchesPrefix(path, prefix));
}

/**
 * Só aceita caminhos internos da lista (evita open redirect).
 * `string[]` cobre o formato do `useLocalSearchParams`.
 */
export function safeReturnTo(value: string | string[] | undefined | null): string | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return null;

  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return null;
  }

  if (!decoded.startsWith('/') || decoded.startsWith('//') || decoded.includes('://')) {
    return null;
  }

  const path = stripQueryAndHash(decoded);
  const allowed = ALLOWED_RETURN_TO.some((prefix) => matchesPrefix(path, prefix));
  return allowed ? path : null;
}
