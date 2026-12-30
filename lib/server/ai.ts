import type { ProviderInfo } from "@/lib/types";
import { cleanText } from "@/lib/server/http";

export interface GenerationResult {
  ok: boolean;
  text?: string;
  error?: string;
  provider: ProviderInfo;
}

/**
 * Local Ollama endpoint resolution:
 * - AVERO_OLLAMA_URL always wins when set (environment-based configuration).
 * - Outside Vercel the original local default (http://127.0.0.1:11434) is kept for parity.
 * - On Vercel no local Ollama exists, so no implicit localhost probe is performed.
 */
function ollamaBaseUrl(): string {
  const configured = cleanText(process.env.AVERO_OLLAMA_URL);
  if (configured) return configured;
  if (process.env.VERCEL) return "";
  return "http://127.0.0.1:11434";
}

export function responseLanguageStatus(text: string, language: string): string {
  const usesUrduScript = /[\u0600-\u06ff]/u.test(text);
  if (language === "Urdu") return usesUrduScript ? "native-review-required" : "language-mismatch";
  if (language === "Roman Urdu") return usesUrduScript ? "language-mismatch" : "native-review-required";
  return "owner-review-required";
}

export async function providerStatus(): Promise<ProviderInfo> {
  const configuredProvider = cleanText(process.env.AVERO_AI_PROVIDER).toLowerCase();
  const ollamaUrl = ollamaBaseUrl();
  if (configuredProvider === "openai-compatible" && process.env.AVERO_AI_API_KEY && process.env.AVERO_AI_BASE_URL) {
    if (process.env.AVERO_EXTERNAL_AI_APPROVED !== "true") {
      return {
        provider: "openai-compatible",
        status: "approval-required",
        model: cleanText(process.env.AVERO_AI_MODEL || "not configured"),
        baseUrl: "configured securely on server",
        externalDataConsentRequired: true
      };
    }
    return {
      provider: "openai-compatible",
      status: "configured",
      model: cleanText(process.env.AVERO_AI_MODEL || "not configured"),
      baseUrl: "configured securely on server",
      externalDataConsentRequired: true
    };
  }
  if (configuredProvider === "ollama" || !configuredProvider) {
    if (!ollamaUrl) {
      return {
        provider: "ollama",
        status: "unavailable",
        model: cleanText(process.env.AVERO_OLLAMA_MODEL || ""),
        baseUrl: "",
        externalDataConsentRequired: false,
        error: "Ollama is not responding."
      };
    }
    try {
      const response = await fetch(`${ollamaUrl}/api/tags`, { signal: AbortSignal.timeout(5000), cache: "no-store" });
      if (response.ok) {
        const payload = (await response.json()) as { models?: { name?: string }[] };
        const models = Array.isArray(payload.models)
          ? payload.models.map(model => model.name).filter((name): name is string => Boolean(name))
          : [];
        const selectedModel = cleanText(process.env.AVERO_OLLAMA_MODEL || models[0] || "");
        return {
          provider: "ollama",
          status: !models.length ? "no-model" : models.includes(selectedModel) ? "available" : "model-unavailable",
          model: selectedModel,
          baseUrl: ollamaUrl,
          models,
          externalDataConsentRequired: false
        };
      }
      return {
        provider: "ollama",
        status: "unavailable",
        model: cleanText(process.env.AVERO_OLLAMA_MODEL || ""),
        baseUrl: ollamaUrl,
        externalDataConsentRequired: false
      };
    } catch (error) {
      return {
        provider: "ollama",
        status: "unavailable",
        model: cleanText(process.env.AVERO_OLLAMA_MODEL || ""),
        baseUrl: ollamaUrl,
        externalDataConsentRequired: false,
        error: error instanceof Error && error.name === "TimeoutError" ? "Ollama health check timed out." : "Ollama is not responding."
      };
    }
  }
  if (configuredProvider === "openai-compatible") {
    return {
      provider: "openai-compatible",
      status: "not-configured",
      model: cleanText(process.env.AVERO_AI_MODEL || ""),
      externalDataConsentRequired: true
    };
  }
  return {
    provider: configuredProvider || "none",
    status: "not-configured",
    model: cleanText(process.env.AVERO_AI_MODEL || process.env.AVERO_OLLAMA_MODEL || ""),
    externalDataConsentRequired: true
  };
}

export async function generateWithProvider(prompt: string, system: string, maxTokens = 800): Promise<GenerationResult> {
  const provider = await providerStatus();
  if (provider.status === "available" || provider.provider === "ollama") {
    const ollamaUrl = ollamaBaseUrl();
    const model = cleanText(process.env.AVERO_OLLAMA_MODEL || provider.model);
    if (!model) return { ok: false, error: "No Ollama model is installed or selected.", provider };
    if (provider.status !== "available") {
      return { ok: false, error: provider.error || `Ollama is not ready (${provider.status}).`, provider };
    }
    const isQwen3 = /^qwen3(?::|$)/i.test(model);
    const userPrompt = isQwen3 ? `${prompt}\n/no_think` : prompt;
    let response: Response;
    try {
      response = await fetch(`${ollamaUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          stream: false,
          ...(isQwen3 ? { think: false } : {}),
          messages: [
            { role: "system", content: system },
            { role: "user", content: userPrompt }
          ],
          options: { num_predict: maxTokens, temperature: 0.2, repeat_penalty: 1.15 }
        }),
        signal: AbortSignal.timeout(120_000),
        cache: "no-store"
      });
    } catch (error) {
      return {
        ok: false,
        error: error instanceof Error && error.name === "TimeoutError" ? "Local model generation timed out." : "Local model could not complete the request.",
        provider
      };
    }
    if (!response.ok) {
      return { ok: false, error: `Ollama returned HTTP ${response.status}: ${cleanText(await response.text(), 500)}`, provider };
    }
    const payload = (await response.json()) as { message?: { content?: string }; done_reason?: string };
    const text = cleanText(payload.message?.content, 20_000);
    return text
      ? { ok: true, text, provider }
      : {
          ok: false,
          error:
            payload.done_reason === "length"
              ? "The model used its output limit without returning visible text."
              : "The model returned no user-visible text.",
          provider
        };
  }
  if (provider.status === "configured") {
    const baseUrl = cleanText(process.env.AVERO_AI_BASE_URL).replace(/\/$/, "");
    const model = cleanText(process.env.AVERO_AI_MODEL);
    let response: Response;
    try {
      response = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.AVERO_AI_API_KEY}`
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: system },
            { role: "user", content: prompt }
          ],
          temperature: 0.4,
          max_tokens: maxTokens
        }),
        signal: AbortSignal.timeout(120_000),
        cache: "no-store"
      });
    } catch (error) {
      return {
        ok: false,
        error: error instanceof Error && error.name === "TimeoutError" ? "External model generation timed out." : "External model could not complete the request.",
        provider
      };
    }
    if (!response.ok) return { ok: false, error: `External provider returned HTTP ${response.status}.`, provider };
    const payload = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    const text = cleanText(payload.choices?.[0]?.message?.content, 20_000);
    return text ? { ok: true, text, provider } : { ok: false, error: "The provider returned no text.", provider };
  }
  return {
    ok: false,
    error:
      provider.status === "approval-required"
        ? "An external AI provider is configured but requires explicit owner approval before any data is sent."
        : provider.status === "unavailable" || provider.status === "no-model" || provider.status === "model-unavailable"
          ? `Local Ollama is not ready (${provider.status}). Start Ollama and verify the selected model.`
          : "No AI provider is configured. Start Ollama locally or configure an approved OpenAI-compatible provider on the server.",
    provider
  };
}

export function generationStatus(result: GenerationResult, successStatus: string): string {
  if (result.ok) return successStatus;
  return ["available", "configured"].includes(result.provider.status) ? "generation-failed" : "needs-provider";
}
