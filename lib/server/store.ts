import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import profileSeed from "@/data/seed/moonzee-profile.json";
import stateSeed from "@/data/seed/state.json";

export type StoreFile = "state.json" | "moonzee-profile.json";
export type StorageMode = "file" | "redis" | "ephemeral";

const REDIS_PREFIX = "avero:phase2:";

// Seed data is bundled with the server so a fresh deployment (Vercel/serverless) still has the
// original workspace profile and pilot data when no external store has been populated yet.
const SEEDS: Record<StoreFile, unknown> = {
  "state.json": stateSeed as unknown,
  "moonzee-profile.json": profileSeed as unknown
};

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function validatePhase2State(value: unknown) {
  if (!isRecord(value)) throw new Error("Phase 2 state has an unsupported format or invalid collections.");
  const collections = ["research", "drafts", "campaigns", "conversations", "audit"] as const;
  if (value.format !== "avero-phase2" || value.version !== 1 || collections.some(key => !Array.isArray(value[key]))) {
    throw new Error("Phase 2 state has an unsupported format or invalid collections.");
  }
  const isRecordWithId = (item: unknown): item is JsonRecord => isRecord(item) && typeof item.id === "string";
  const research = value.research as unknown[];
  const drafts = value.drafts as unknown[];
  const campaigns = value.campaigns as unknown[];
  const conversations = value.conversations as unknown[];
  const audit = value.audit as unknown[];
  if (
    research.some(item => !isRecordWithId(item) || typeof item.question !== "string" || !Array.isArray(item.sources)) ||
    drafts.some(
      item =>
        !isRecordWithId(item) ||
        typeof item.platform !== "string" ||
        typeof item.content !== "string" ||
        typeof item.approved !== "boolean"
    ) ||
    campaigns.some(item => !isRecordWithId(item)) ||
    conversations.some(item => !isRecordWithId(item) || typeof item.message !== "string") ||
    audit.some(item => !isRecordWithId(item) || typeof item.action !== "string" || typeof item.timestamp !== "string")
  ) {
    throw new Error("Phase 2 state contains records with an invalid shape.");
  }
}

function validateProfile(value: unknown) {
  if (!isRecord(value)) throw new Error("MoonZee profile has an unsupported format or invalid fields.");
  const business = value.business;
  if (
    value.format !== "avero-profile" ||
    value.version !== 1 ||
    !isRecord(business) ||
    typeof business.name !== "string" ||
    !Array.isArray(value.verifiedStatements) ||
    !Array.isArray(value.sources) ||
    (value.projectStatements !== undefined && !Array.isArray(value.projectStatements))
  ) {
    throw new Error("MoonZee profile has an unsupported format or invalid fields.");
  }
}

function redisCredentials(): { url: string; token: string } | null {
  const url = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "").trim().replace(/\/$/, "");
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "").trim();
  return url && token ? { url, token } : null;
}

/**
 * Storage resolution:
 * - "redis": Upstash Redis REST / Vercel KV (durable on serverless; selected automatically when configured)
 * - "file": JSON files in data/phase2 (or AVERO_DATA_DIR) — default for local and persistent self-hosted servers
 * - "ephemeral": /tmp JSON files — fallback on Vercel when no Redis is configured (not durable across instances)
 */
export function storageMode(): StorageMode {
  const configured = (process.env.AVERO_STORAGE || "auto").trim().toLowerCase();
  if (configured === "redis") return "redis";
  if (configured === "file") return "file";
  if (configured === "ephemeral") return "ephemeral";
  if (redisCredentials()) return "redis";
  if (process.env.VERCEL) return "ephemeral";
  return "file";
}

function fileDirectory(): string {
  const override = (process.env.AVERO_DATA_DIR || "").trim();
  if (override) return path.resolve(override);
  return path.join(process.cwd(), "data", "phase2");
}

function ephemeralDirectory(): string {
  return path.join(os.tmpdir(), "avero-phase2");
}

async function redisCommand(command: (string | number)[]): Promise<unknown> {
  const credentials = redisCredentials();
  if (!credentials) throw new Error("Redis storage is selected but UPSTASH_REDIS_REST_URL/TOKEN (or KV_REST_API_URL/TOKEN) is not configured.");
  const response = await fetch(credentials.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${credentials.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000)
  });
  if (!response.ok) throw new Error(`Redis storage returned HTTP ${response.status}.`);
  const payload = (await response.json()) as { result?: unknown; error?: string };
  if (payload.error) throw new Error(`Redis storage error: ${payload.error}`);
  return payload.result;
}

async function readRaw(name: StoreFile): Promise<string | null> {
  const mode = storageMode();
  if (mode === "redis") {
    const result = await redisCommand(["GET", `${REDIS_PREFIX}${name}`]);
    if (result === null || result === undefined) return null;
    return typeof result === "string" ? result : JSON.stringify(result);
  }
  const directory = mode === "file" ? fileDirectory() : ephemeralDirectory();
  try {
    return await readFile(path.join(directory, name), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

async function writeRaw(name: StoreFile, body: string): Promise<void> {
  const mode = storageMode();
  if (mode === "redis") {
    await redisCommand(["SET", `${REDIS_PREFIX}${name}`, body]);
    return;
  }
  const directory = mode === "file" ? fileDirectory() : ephemeralDirectory();
  await mkdir(directory, { recursive: true });
  const target = path.join(directory, name);
  const temporary = path.join(directory, `.${name}.${process.pid}.${randomUUID()}.tmp`);
  try {
    await writeFile(temporary, body, "utf8");
    await rename(temporary, target);
  } catch (error) {
    await unlink(temporary).catch(cleanupError => {
      if ((cleanupError as NodeJS.ErrnoException).code !== "ENOENT") console.error("Temporary state cleanup failed:", cleanupError);
    });
    throw error;
  }
}

export async function readJson<T>(name: StoreFile, fallback: T): Promise<T> {
  const raw = await readRaw(name);
  let value: unknown;
  if (raw === null) {
    value = structuredClone(SEEDS[name] ?? fallback);
  } else {
    value = JSON.parse(raw);
  }
  if (name === "state.json") validatePhase2State(value);
  if (name === "moonzee-profile.json") validateProfile(value);
  return value as T;
}

export async function writeJson(name: StoreFile, value: unknown): Promise<void> {
  await writeRaw(name, JSON.stringify(value, null, 2));
}
