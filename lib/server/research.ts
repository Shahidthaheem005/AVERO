import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

export interface FetchedPage {
  url: string;
  title: string;
  excerpt: string;
}

export interface SearchResult {
  url: string;
  title: string;
}

export function isPublicAddress(address: string): boolean {
  if (isIP(address) === 4) {
    const [a, b, c] = address.split(".").map(Number);
    return !(
      a === 0 ||
      a === 10 ||
      a === 127 ||
      a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 192 && b === 0 && c === 0) ||
      (a === 192 && b === 0 && c === 2) ||
      (a === 198 && (b === 18 || b === 19 || b === 51)) ||
      (a === 203 && b === 0 && c === 113)
    );
  }
  if (isIP(address) === 6) {
    const normalized = address.toLowerCase();
    return /^[23]/.test(normalized) && !normalized.startsWith("2001:db8:");
  }
  return false;
}

export async function validatePublicHttpsUrl(value: string): Promise<URL> {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error("Source URL is invalid.");
  }
  if (url.protocol !== "https:" || url.username || url.password || (url.port && url.port !== "443")) {
    throw new Error("Only public HTTPS sources on the standard port are supported.");
  }
  const hostname = url.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (hostname === "localhost" || hostname.endsWith(".localhost") || hostname.endsWith(".local")) {
    throw new Error("Local network sources are not allowed.");
  }
  const addresses = isIP(hostname) ? [{ address: hostname }] : await lookup(hostname, { all: true, verbatim: true });
  if (!addresses.length || addresses.some(record => !isPublicAddress(record.address))) {
    throw new Error("Source does not resolve exclusively to public IP addresses.");
  }
  return url;
}

async function readLimitedBody(response: Response, limit = 2_000_000): Promise<string> {
  const reader = response.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      throw new Error("Public source response exceeded the size limit.");
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function decodeHtml(value: string): string {
  return value
    .replace(/&#x([0-9a-f]+);?/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);?/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function htmlText(html: string, limit = 4000): string {
  return decodeHtml(
    html
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  ).slice(0, limit);
}

export async function fetchPublicPage(value: string): Promise<FetchedPage> {
  let url = await validatePublicHttpsUrl(value);
  for (let redirects = 0; redirects <= 3; redirects += 1) {
    const response = await fetch(url, {
      redirect: "manual",
      signal: AbortSignal.timeout(12_000),
      headers: { "User-Agent": "AVERO-Research/1.0", Accept: "text/html,application/xhtml+xml" },
      cache: "no-store"
    });
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get("location");
      if (!location || redirects === 3) throw new Error("Source redirected too many times.");
      await response.body?.cancel();
      url = await validatePublicHttpsUrl(new URL(location, url).toString());
      continue;
    }
    if (!response.ok) throw new Error(`Source returned HTTP ${response.status}.`);
    const contentType = response.headers.get("content-type") || "";
    if (!/text\/html|application\/xhtml\+xml/i.test(contentType)) {
      throw new Error("Source did not return an HTML page.");
    }
    const html = await readLimitedBody(response);
    const title = decodeHtml(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || url.hostname)
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 180);
    return { url: url.toString(), title, excerpt: htmlText(html, 2200) };
  }
  throw new Error("Source redirect could not be followed.");
}

export async function searchPublicWeb(question: string): Promise<SearchResult[]> {
  const searchUrl = new URL("https://html.duckduckgo.com/html/");
  searchUrl.searchParams.set("q", `${question} Solana Web3`);
  const response = await fetch(searchUrl, {
    signal: AbortSignal.timeout(10_000),
    headers: { "User-Agent": "AVERO-Research/1.0", Accept: "text/html" },
    cache: "no-store"
  });
  if (!response.ok) throw new Error(`Public web search returned HTTP ${response.status}.`);
  const html = await readLimitedBody(response, 1_000_000);
  const results: SearchResult[] = [];
  for (const match of html.matchAll(/<a\b([^>]*\bclass=["'][^"']*\bresult__a\b[^"']*["'][^>]*)>([\s\S]*?)<\/a>/gi)) {
    const href = match[1].match(/\bhref=["']([^"']+)["']/i)?.[1];
    if (!href) continue;
    let url: string;
    try {
      const link = new URL(decodeHtml(href), searchUrl);
      url = link.searchParams.get("uddg") || link.toString();
    } catch {
      continue;
    }
    const title = htmlText(match[2], 180);
    if (url.startsWith("https://") && title) {
      try {
        const hostname = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
        if (
          !["google.com", "duckduckgo.com", "bing.com", "yahoo.com", "brave.com"].some(
            domain => hostname === domain || hostname.endsWith(`.${domain}`)
          )
        ) {
          results.push({ url, title });
        }
      } catch {
        continue;
      }
    }
    if (results.length === 5) break;
  }
  return results;
}
