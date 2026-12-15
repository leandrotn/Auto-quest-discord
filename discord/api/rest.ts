// @ts-nocheck
import { DISCORD_API, USER_AGENT } from "./constants.ts";
import { makeHeaders } from "./headers.ts";

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const MAX_RETRIES = 3;
const REQUEST_TIMEOUT_MS = 30_000;
const RETRYABLE_STATUS = [429, 500, 502, 503, 504];

function retryDelay(response, attempt) {
  const retryAfter = Number(response?.headers?.get?.("Retry-After"));
  if (Number.isFinite(retryAfter) && retryAfter >= 0) {
    return Math.min(retryAfter * 1000, 30_000);
  }
  return Math.min(1_000 * 2 ** attempt, 8_000);
}

function isRetryableNetworkError(error) {
  return error?.name === "AbortError" ||
    ["ECONNRESET", "ECONNREFUSED", "ETIMEDOUT", "EAI_AGAIN"].includes(error?.code);
}

async function request(token, method, path, { body, extraHeaders, query, attempt = 0 } = {}) {
  const headers = makeHeaders({
    Authorization: token,
    ...(extraHeaders || {})
  });

  let url = DISCORD_API + path;
  if (query && Object.keys(query).length) {
    const params = new URLSearchParams(query);
    url += `?${params.toString()}`;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  let res;

  try {
    res = await fetch(url, {
      method,
      headers: {
        ...headers,
        "User-Agent": headers["User-Agent"] || USER_AGENT,
        ...(body !== undefined ? { "Content-Type": "application/json" } : {})
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal
    });
  } catch (error) {
    if (attempt < MAX_RETRIES && isRetryableNetworkError(error)) {
      const delay = Math.min(1_000 * 2 ** attempt, 8_000);
      console.warn(`[discord-api] falha de rede em ${method} ${path}. Tentativa ${attempt + 1}/${MAX_RETRIES} em ${delay}ms`);
      await sleep(delay);
      return request(token, method, path, { body, extraHeaders, query, attempt: attempt + 1 });
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }

  if (RETRYABLE_STATUS.includes(res.status) && attempt < MAX_RETRIES) {
    const delay = retryDelay(res, attempt);
    console.warn(`[discord-api] ${res.status} em ${method} ${path}. Tentativa ${attempt + 1}/${MAX_RETRIES} em ${delay}ms`);
    await sleep(delay);
    return request(token, method, path, { body, extraHeaders, query, attempt: attempt + 1 });
  }

  if (res.status === 204) return null;

  const text = await res.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!res.ok) {
    const msg = typeof data === "object" && data?.message ? data.message : text || res.statusText;
    const err = new Error(`Discord API ${res.status} em ${method} ${path}: ${msg}`);
    err.status = res.status;
    err.code = typeof data === "object" ? data?.code ?? null : null;
    err.data = data;
    throw err;
  }

  return data;
}

function get(token, path, options = {}) {
  return request(token, "GET", path, options);
}

function post(token, path, body, options = {}) {
  return request(token, "POST", path, { ...options, body });
}

function del(token, path, options = {}) {
  return request(token, "DELETE", path, options);
}

export { request, get, post, del, REQUEST_TIMEOUT_MS };
