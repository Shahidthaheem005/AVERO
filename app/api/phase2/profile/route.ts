import { randomUUID } from "node:crypto";
import { apiError, cleanText, json, readRequestJson } from "@/lib/server/http";
import { emptyPhase2State, moonzeeProfile } from "@/lib/server/profile";
import { readJson, writeJson } from "@/lib/server/store";
import type { Phase2State } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return json(200, await moonzeeProfile());
  } catch (error) {
    return apiError(error, "MoonZee profile");
  }
}

export async function PUT(request: Request) {
  try {
    const input = await readRequestJson(request);
    const profile = await moonzeeProfile();
    profile.business = {
      ...profile.business,
      name: cleanText(input.name, 80) || profile.business.name,
      website: cleanText(input.website, 240) || profile.business.website,
      objective: cleanText(input.objective, 500) || profile.business.objective,
      marketingObjective: cleanText(input.marketingObjective, 500) || profile.business.marketingObjective
    };
    profile.updatedAt = new Date().toISOString();
    await writeJson("moonzee-profile.json", profile);
    const state = await readJson<Phase2State>("state.json", emptyPhase2State());
    state.profileUpdatedAt = profile.updatedAt;
    state.audit.unshift({
      id: `audit-${randomUUID()}`,
      action: "moonzee-profile-updated",
      timestamp: profile.updatedAt,
      externalAction: false
    });
    await writeJson("state.json", state);
    return json(200, profile);
  } catch (error) {
    return apiError(error, "MoonZee profile update");
  }
}
