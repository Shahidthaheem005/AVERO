import { readJson } from "@/lib/server/store";
import type { MoonzeeProfile, Phase2State } from "@/lib/types";

export function emptyPhase2State(): Phase2State {
  return {
    format: "avero-phase2",
    version: 1,
    profileUpdatedAt: null,
    research: [],
    drafts: [],
    campaigns: [],
    conversations: [],
    audit: []
  };
}

export function defaultProfile(): MoonzeeProfile {
  return {
    format: "avero-profile",
    version: 1,
    business: {
      name: "MoonZee",
      website: "https://moonzee.xyz",
      category: "Web3 / Cryptocurrency / Solana ecosystem",
      token: "MNZ",
      objective: "Grow MoonZee's relevant global audience and customer base.",
      marketingObjective: "Increase qualified interest and verified presale purchases.",
      secondaryObjectives: [
        "Brand awareness",
        "Organic reach",
        "Website visits",
        "Community growth",
        "Legitimate lead generation"
      ]
    },
    verifiedStatements: [],
    projectStatements: [],
    unsupportedClaims: [
      "Token price or market performance must not be presented as guaranteed.",
      "Presale progress must come from the authorized presale service.",
      "Listings, partnerships, audits, returns and allocations require independent verification."
    ],
    sources: [
      { title: "Official MoonZee website", url: "https://moonzee.xyz", type: "official-project-source" }
    ],
    updatedAt: null
  };
}

export async function moonzeeProfile(): Promise<MoonzeeProfile> {
  return readJson<MoonzeeProfile>("moonzee-profile.json", defaultProfile());
}
