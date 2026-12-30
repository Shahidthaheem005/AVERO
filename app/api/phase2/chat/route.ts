import { randomUUID } from "node:crypto";
import { generateWithProvider, responseLanguageStatus } from "@/lib/server/ai";
import { apiError, cleanText, json, readRequestJson } from "@/lib/server/http";
import { emptyPhase2State, moonzeeProfile } from "@/lib/server/profile";
import { readJson, writeJson } from "@/lib/server/store";
import type { ChatEntry, Phase2State } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET() {
  try {
    const state = await readJson<Phase2State>("state.json", emptyPhase2State());
    return json(200, { conversations: state.conversations || [] });
  } catch (error) {
    return apiError(error, "Assistant history");
  }
}

export async function POST(request: Request) {
  try {
    const input = await readRequestJson(request);
    const message = cleanText(input.message, 4000);
    const language = cleanText(input.language, 40) || "English";
    if (!message) return json(400, { error: "A message is required." });
    if (!["English", "Urdu", "Roman Urdu"].includes(language)) {
      return json(400, { error: "Choose English, Urdu, or Roman Urdu." });
    }
    const profile = await moonzeeProfile();
    const state = await readJson<Phase2State>("state.json", emptyPhase2State());
    const recent = Array.isArray(state.conversations) ? state.conversations.slice(-8) : [];
    const languageInstruction =
      language === "Urdu"
        ? "Respond only in Urdu using Urdu script."
        : language === "Roman Urdu"
          ? "Respond only in Roman Urdu using Latin script; do not answer in English."
          : "Respond only in English.";
    const context = {
      business: profile.business,
      projectStatements: profile.projectStatements || [],
      unsupportedClaims: profile.unsupportedClaims
    };
    const system = `You are AVERO's MoonZee growth assistant. ${languageInstruction} Reply in no more than two short sentences. Use this business context (project statements are not independently verified): ${JSON.stringify(context)}. Separate independently supported facts, project-stated claims, estimates, recommendations, and unknown information. Never invent prices, supply, partnerships, audits, rankings, or financial outcomes.`;
    const history = recent
      .slice(-4)
      .map(item => `User: ${cleanText(item.message, 500)}\nAssistant: ${cleanText(item.answer || "", 700)}`)
      .join("\n");
    const generated = await generateWithProvider(
      `${history ? `${history}\n` : ""}User: ${message}\nRequested response language: ${language}.`,
      system,
      160
    );
    const languageStatus = generated.ok ? responseLanguageStatus(generated.text ?? "", language) : "not-generated";
    const languageMismatch = languageStatus === "language-mismatch";
    const entry: ChatEntry = {
      id: `chat-${randomUUID()}`,
      message,
      language,
      answer: generated.ok && !languageMismatch ? (generated.text ?? null) : null,
      error: languageMismatch
        ? `The local model did not produce ${language} as requested. Choose another model or use a language it handles reliably.`
        : generated.ok
          ? null
          : (generated.error ?? null),
      languageStatus,
      createdAt: new Date().toISOString(),
      provider: generated.provider,
      externalActionTaken: false
    };
    state.conversations = [...(state.conversations || []), entry].slice(-100);
    state.audit.unshift({
      id: `audit-${randomUUID()}`,
      action: "assistant-message",
      timestamp: entry.createdAt,
      externalAction: false
    });
    await writeJson("state.json", state);
    return json(200, entry);
  } catch (error) {
    return apiError(error, "Assistant request");
  }
}
