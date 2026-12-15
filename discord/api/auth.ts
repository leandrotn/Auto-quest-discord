// @ts-nocheck
/**
 * Utilitários seguros para entrada e classificação de autenticação.
 * Não tenta capturar, renovar ou gerar tokens internos do Discord.
 */
function normalizeToken(input) {
  let token = String(input ?? "").trim();
  token = token.replace(/^['"`]+|['"`]+$/g, "").trim();
  token = token.replace(/^Bearer\s+/i, "");
  token = token.replace(/^Bot\s+/i, "");
  token = token.replace(/^['"`]+|['"`]+$/g, "");
  token = token.replace(/[\r\n]/g, "");
  return token.trim();
}

function getDiscordErrorCode(error) {
  return error?.code ?? error?.data?.code ?? null;
}

function classifyAuthError(error) {
  const status = error?.status ?? null;
  const code = getDiscordErrorCode(error);
  if (status === 401 || code === 40001) return "reauth_required";
  if (status === 429) return "rate_limited";
  if ([500, 502, 503, 504].includes(status)) return "temporary_error";
  if (error?.name === "AbortError" || error?.code === "ETIMEDOUT") return "timeout";
  if (!status) return "network_error";
  return "unknown_error";
}

function isCredentialRejected(error) {
  return classifyAuthError(error) === "reauth_required";
}

export { normalizeToken, getDiscordErrorCode, classifyAuthError, isCredentialRejected };
