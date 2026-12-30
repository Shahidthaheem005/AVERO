import { randomUUID } from "node:crypto";
import { apiError, cleanText, json, readRequestJson } from "@/lib/server/http";
import { emptyPhase2State } from "@/lib/server/profile";
import { readJson, writeJson } from "@/lib/server/store";
import type { Phase2State } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const input = await readRequestJson(request);
    const state = await readJson<Phase2State>("state.json", emptyPhase2State());
    const draft = state.drafts.find(item => item.id === id);
    if (!draft) return json(404, { error: "Draft not found." });
    if (!["edit", "approve"].includes(String(input.action))) return json(400, { error: "Choose edit or approve." });
    if (input.action === "edit" && typeof input.content !== "string") return json(400, { error: "Edited content must be text." });
    if (input.action === "edit") {
      draft.content = cleanText(input.content, 20_000);
      draft.approved = false;
      draft.status = "draft";
      draft.languageStatus = "human-edited";
      draft.error = null;
    }
    if (input.action === "approve") {
      if (!draft.content.trim()) return json(400, { error: "A draft needs content before it can be approved." });
      draft.approved = true;
      draft.status = "approved";
    }
    draft.updatedAt = new Date().toISOString();
    state.audit.unshift({
      id: `audit-${randomUUID()}`,
      action: input.action === "approve" ? "draft-approved" : "draft-edited",
      timestamp: draft.updatedAt,
      externalAction: false
    });
    await writeJson("state.json", state);
    return json(200, draft);
  } catch (error) {
    return apiError(error, "Draft update");
  }
}
