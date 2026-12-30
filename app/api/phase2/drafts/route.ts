import { randomUUID } from "node:crypto";
import { generateWithProvider, generationStatus, responseLanguageStatus } from "@/lib/server/ai";
import { apiError, cleanText, json, readRequestJson } from "@/lib/server/http";
import { emptyPhase2State, moonzeeProfile } from "@/lib/server/profile";
import { readJson, writeJson } from "@/lib/server/store";
import type { ContentDraft, Phase2State } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET() {
  try {
    const state = await readJson<Phase2State>("state.json", emptyPhase2State());
    return json(200, { drafts: state.drafts });
  } catch (error) {
    return apiError(error, "Drafts list");
  }
}

export async function POST(request: Request) {
  try {
    const input = await readRequestJson(request);
    const platform = cleanText(input.platform, 40);
    const objective = cleanText(input.objective, 160);
    const audience = cleanText(input.audience, 160);
    const language = cleanText(input.language, 40);
    const tone = cleanText(input.tone, 60);
    const allowedPlatforms = ["X", "Instagram", "Facebook", "TikTok", "YouTube"];
    const allowedLanguages = ["English", "Urdu", "Roman Urdu"];
    if (!allowedPlatforms.includes(platform)) return json(400, { error: "Choose X, Instagram, Facebook, TikTok, or YouTube." });
    if (!objective) return json(400, { error: "A content objective is required." });
    if (language && !allowedLanguages.includes(language)) return json(400, { error: "Choose English, Urdu, or Roman Urdu." });
    const profile = await moonzeeProfile();
    const formatInstructions: Record<string, string> = {
      X: "Write a concise post suitable for X. Include a hook, body, and a few relevant hashtags.",
      Instagram: "Write an Instagram caption with a strong opening, readable short paragraphs, and relevant hashtags.",
      Facebook: "Write a clear Facebook post with context and a natural community call to action.",
      TikTok: "Write a short video concept with an opening hook, spoken script, and caption.",
      YouTube: "Write a YouTube title, description, and short-form hook or video outline."
    };
    const prompt = `Create a concise ${platform} draft for MoonZee.\nObjective: ${objective}\nAudience: ${audience || "Relevant Web3 community members"}\nLanguage: ${language || "English"}\nTone: ${tone || "Clear and educational"}\nFormat: ${formatInstructions[platform]}\nBusiness context (project-provided, not independently verified): ${JSON.stringify(profile.business)}\nDo not invent prices, returns, token claims, partnership claims, guarantees, or urgency. Clearly flag factual details that need verification.`;
    const generated = await generateWithProvider(
      prompt,
      "You are AVERO's MoonZee content studio. Follow brand-safe, educational, organic-growth principles. Treat all project claims as project-stated unless independently supported. Never add unsupported token utility, exchange listing, partnership, return, reward, presale-statistic, or guaranteed-outcome claims. Do not invent statements about what MoonZee believes, does, or has achieved. Keep content brief and factual.",
      350
    );
    const languageStatus = generated.ok ? responseLanguageStatus(generated.text ?? "", language || "English") : "not-generated";
    const languageMismatch = languageStatus === "language-mismatch";
    const draft: ContentDraft = {
      id: `draft-${randomUUID()}`,
      platform,
      objective,
      audience,
      language,
      tone,
      content: generated.ok && !languageMismatch ? (generated.text ?? "") : "",
      status: languageMismatch ? "generation-failed" : generationStatus(generated, "draft"),
      languageStatus,
      approved: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      error: languageMismatch
        ? `The local model did not produce ${language} as requested. No content was saved as a usable draft.`
        : generated.ok
          ? null
          : (generated.error ?? null),
      provider: generated.provider,
      externalActionTaken: false
    };
    const state = await readJson<Phase2State>("state.json", emptyPhase2State());
    state.drafts.unshift(draft);
    state.drafts = state.drafts.slice(0, 200);
    state.audit.unshift({
      id: `audit-${randomUUID()}`,
      action: "draft-created",
      timestamp: draft.createdAt,
      externalAction: false
    });
    await writeJson("state.json", state);
    return json(200, draft);
  } catch (error) {
    return apiError(error, "Draft creation");
  }
}
