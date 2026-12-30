"use client";

import { Fragment } from "react";
import { useAppActions } from "@/components/app-context";
import { Badge, Icon } from "@/components/ui";
import type { AppState } from "@/lib/types";

interface WorkbenchProps {
  state: AppState;
  providerStatus: string;
  providerReady: boolean;
}

export function AssistantWorkbench({ state, providerStatus, providerReady }: WorkbenchProps) {
  const provider = state.phase2Status?.provider;
  return (
    <section className="panel phase2-workbench assistant-workbench">
      <div className="panel__header">
        <div>
          <h2>MoonZee AI workspace</h2>
          <p>Server-connected status · no sample answer is generated locally.</p>
        </div>
        <Badge label={providerStatus} tone={providerReady ? "green" : "amber"} small />
      </div>
      <div className="phase2-workbench__grid">
        <div className="phase2-status-card">
          <span>Business context</span>
          <strong>MoonZee · moonzee.xyz</strong>
          <small>MNZ · Web3 / Solana ecosystem</small>
        </div>
        <div className="phase2-status-card">
          <span>AI provider</span>
          <strong>{providerStatus}</strong>
          <small>{provider?.status === "available" ? "Local processing only" : "No external action until owner configures an approved provider"}</small>
        </div>
        <div className="phase2-status-card">
          <span>Saved drafts</span>
          <strong>{state.phase2Drafts.length}</strong>
          <small>Stored on this server</small>
        </div>
      </div>
      <div className="phase2-chat">
        <label htmlFor="assistant-message">Message AVERO</label>
        <p className="phase2-language-note">Local model language quality varies. Review Urdu and Roman Urdu responses with a fluent speaker; drafts are not published.</p>
        <div className="phase2-chat__messages">
          {state.phase2Conversations.length ? (
            state.phase2Conversations.slice(-6).map(entry => (
              <article key={entry.id}>
                <strong>You · {entry.language || "English"}</strong>
                <p>{entry.message}</p>
                <strong>AVERO · {entry.provider?.model || "provider unavailable"}</strong>
                <p>
                  {entry.answer ? (
                    entry.answer.split("\n").map((line, index, lines) => (
                      <Fragment key={index}>
                        {line}
                        {index < lines.length - 1 ? <br /> : null}
                      </Fragment>
                    ))
                  ) : (
                    entry.error || "No AI response was returned."
                  )}
                </p>
                {entry.languageStatus === "native-review-required" ? <small>Translation quality not independently checked. Review with a fluent speaker.</small> : null}
              </article>
            ))
          ) : (
            <div className="phase2-empty">No saved conversation yet.</div>
          )}
        </div>
        <div className="phase2-chat__composer">
          <input id="assistant-message" data-assistant-message type="text" placeholder="Ask how to improve MoonZee's organic growth" />
          <select data-assistant-language aria-label="Response language" defaultValue="English">
            <option>English</option>
            <option>Urdu</option>
            <option>Roman Urdu</option>
          </select>
          <button className="button button--primary" type="button" data-action="phase2-send-chat" disabled={state.phase2Loading}>
            <Icon name="assistant" size={15} /> {state.phase2Loading ? "Thinking…" : "Send"}
          </button>
        </div>
      </div>
    </section>
  );
}

function safeHttpsUrl(value: string): string {
  try {
    const parsed = new URL(value);
    if (parsed.protocol === "https:") return parsed.toString();
  } catch {
    // Invalid URLs are rendered as plain text, matching the original client-side guard.
  }
  return "";
}

export function ResearchWorkbench({ state }: Pick<WorkbenchProps, "state">) {
  return (
    <section className="panel phase2-workbench research-workbench">
      <div className="panel__header">
        <div>
          <h2>Public-source research workflow</h2>
          <p>Searches public web sources, retrieves readable pages, and records source links and timestamps. Source claims are not automatically verified.</p>
        </div>
        <Badge
          label={state.phase2Status?.provider?.status === "available" ? "PUBLIC WEB + LOCAL AI READY" : "PUBLIC WEB · AI STATUS BELOW"}
          tone="green"
          small
        />
      </div>
      <div className="phase2-query">
        <label htmlFor="research-question">Research question</label>
        <div>
          <input
            id="research-question"
            data-research-question
            type="text"
            placeholder="Example: Which organic growth opportunities fit MoonZee's community?"
          />
          <button className="button button--primary" type="button" data-action="phase2-create-research" disabled={state.phase2Loading}>
            <Icon name="research" size={15} /> {state.phase2Loading ? "Researching…" : "Run research"}
          </button>
        </div>
        <small>Research uses public web search and retrieved HTTPS pages. AI analysis is advisory, not independently verified fact.</small>
      </div>
      {state.phase2Research.length ? (
        <div className="phase2-results">
          {state.phase2Research.slice(0, 3).map(report => (
            <article key={report.id} className="phase2-result">
              <div>
                <strong>{report.question}</strong>
                <small>
                  {new Date(report.createdAt).toLocaleString()} · {report.status}
                </small>
              </div>
              <p className="phase2-evidence-note">{report.evidenceNote || "Source retrieval does not independently verify claims made by the source."}</p>
              {report.output ? (
                <>
                  <h3>AI analysis · verify claims against sources</h3>
                  <pre>{report.output}</pre>
                </>
              ) : (
                <p>{report.error || "No report text was generated."}</p>
              )}
              <div className="phase2-sources">
                {report.sources.map((source, index) => {
                  const safeUrl = safeHttpsUrl(source.url);
                  return (
                    <span key={`${source.url}-${index}`}>
                      <strong>{source.title || source.url}</strong> · {source.status} · {source.retrievedAt || ""}
                      {safeUrl ? (
                        <>
                          {" · "}
                          <a href={safeUrl} target="_blank" rel="noreferrer">
                            {source.url}
                          </a>
                        </>
                      ) : (
                        <> · {source.url}</>
                      )}
                      {source.excerpt ? (
                        <small>{source.excerpt}</small>
                      ) : source.error ? (
                        <small>{source.error}</small>
                      ) : null}
                    </span>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="phase2-empty">No saved research reports yet.</div>
      )}
    </section>
  );
}

export function ContentWorkbench({ state, providerStatus, providerReady }: WorkbenchProps) {
  const { onDraftChange, getDraftValue } = useAppActions();
  return (
    <section className="panel phase2-workbench content-workbench">
      <div className="panel__header">
        <div>
          <h2>MoonZee draft generator</h2>
          <p>Generate, edit, approve and export locally. Publishing is blocked until an authorized account is connected.</p>
        </div>
        <Badge label={providerStatus} tone={providerReady ? "green" : "amber"} small />
      </div>
      <div className="phase2-draft-form" data-draft-form>
        <label>
          <strong>Platform</strong>
          <select data-draft-field="platform" defaultValue="X">
            <option>X</option>
            <option>Instagram</option>
            <option>Facebook</option>
            <option>TikTok</option>
            <option>YouTube</option>
          </select>
        </label>
        <label>
          <strong>Language</strong>
          <select data-draft-field="language" defaultValue="English">
            <option>English</option>
            <option>Urdu</option>
            <option>Roman Urdu</option>
          </select>
        </label>
        <label>
          <strong>Objective</strong>
          <input data-draft-field="objective" defaultValue="Community education" maxLength={160} />
        </label>
        <label>
          <strong>Audience</strong>
          <input data-draft-field="audience" defaultValue="Web3 and Solana community members" maxLength={160} />
        </label>
        <label>
          <strong>Tone</strong>
          <input data-draft-field="tone" defaultValue="Clear and educational" maxLength={60} />
        </label>
        <button className="button button--primary" type="button" data-action="phase2-create-draft" disabled={state.phase2Loading}>
          <Icon name="spark" size={15} /> {state.phase2Loading ? "Generating…" : "Generate draft"}
        </button>
      </div>
      {state.phase2Drafts.length ? (
        <div className="phase2-results">
          {state.phase2Drafts.slice(0, 4).map(draft => (
            <article key={draft.id} className="phase2-result">
              <div>
                <strong>
                  {draft.platform} · {draft.objective}
                </strong>
                <small>
                  {draft.status} · {draft.approved ? "Approved locally" : "Not approved"} ·{" "}
                  {draft.languageStatus === "native-review-required"
                    ? "Native-speaker review required"
                    : draft.languageStatus === "language-mismatch"
                      ? "Language mismatch"
                      : "Owner fact review required"}
                </small>
              </div>
              {draft.content ? (
                <textarea
                  key={`${draft.id}:${draft.updatedAt}`}
                  aria-label="Editable draft"
                  data-phase2-draft={draft.id}
                  rows={6}
                  defaultValue={getDraftValue(draft.id) ?? draft.content}
                  onChange={event => onDraftChange(draft.id, event.target.value)}
                />
              ) : (
                <p>{draft.error || "No content generated."}</p>
              )}
              <div className="phase2-actions">
                {draft.content && !draft.approved ? (
                  <button className="button button--outline button--small" type="button" data-action="phase2-approve-draft" data-id={draft.id}>
                    Approve locally
                  </button>
                ) : null}
                {draft.content ? (
                  <>
                    <button className="button button--outline button--small" type="button" data-action="phase2-copy-draft" data-id={draft.id}>
                      Copy draft
                    </button>
                    <button className="button button--outline button--small" type="button" data-action="phase2-export-draft" data-id={draft.id}>
                      Export .txt
                    </button>
                  </>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="phase2-empty">No saved drafts yet. Configure a local model or an owner-approved provider to generate content.</div>
      )}
    </section>
  );
}
