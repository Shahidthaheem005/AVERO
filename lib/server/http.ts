import { NextResponse } from "next/server";

export class PayloadTooLargeError extends Error {
  statusCode = 413;
}

/** JSON response with the same no-store semantics as the original Node server. */
export function json<T>(status: number, value: T) {
  return NextResponse.json(value, {
    status,
    headers: { "Cache-Control": "no-store" }
  });
}

/** Reads a JSON object body, enforcing the original 1 MB limit and object-only rule. */
export async function readRequestJson(request: Request): Promise<Record<string, unknown>> {
  const body = await request.text();
  if (new TextEncoder().encode(body).byteLength > 1_000_000) {
    throw new PayloadTooLargeError("Request body exceeds the 1 MB limit.");
  }
  if (!body) return {};
  const value: unknown = JSON.parse(body);
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new SyntaxError("JSON request body must be an object.");
  }
  return value as Record<string, unknown>;
}

export function cleanText(value: unknown, limit = 4000): string {
  if (typeof value !== "string") return "";
  return value.replace(/\0/g, "").trim().slice(0, limit);
}

export function apiError(error: unknown, operation: string) {
  if (error instanceof PayloadTooLargeError) return json(413, { error: error.message });
  if (error instanceof SyntaxError) return json(400, { error: "Invalid JSON body." });
  console.error(`${operation} failed:`, error);
  return json(500, { error: `${operation} failed. Check the local server log for details.` });
}

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
