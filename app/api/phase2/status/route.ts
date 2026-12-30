import { providerStatus } from "@/lib/server/ai";
import { apiError, json } from "@/lib/server/http";
import { emptyPhase2State, moonzeeProfile } from "@/lib/server/profile";
import { readJson } from "@/lib/server/store";
import type { Phase2State } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const profile = await moonzeeProfile();
    const provider = await providerStatus();
    const state = await readJson<Phase2State>("state.json", emptyPhase2State());
    return json(200, {
      profile,
      provider,
      counts: {
        research: state.research.length,
        drafts: state.drafts.length,
        campaigns: state.campaigns.length,
        audit: state.audit.length
      },
      integrations: {
        ai: provider.status,
        social: "not-configured",
        googleSearchConsole: "not-configured",
        websiteAnalytics: "not-configured",
        moonzeePresale: "not-configured"
      }
    });
  } catch (error) {
    return apiError(error, "Status");
  }
}
