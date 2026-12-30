"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent } from "react";
import { AppActionsContext } from "@/components/app-context";
import { IconRail, Sidebar, Toast, WindowChrome, WorkspaceFooter, WorkspaceHeader } from "@/components/Shell";
import { OverviewScreen } from "@/components/screens/OverviewScreen";
import { ModuleScreen } from "@/components/screens/ModuleScreen";
import { approvalRows, modulePages, navigation, workflowRows } from "@/lib/data";
import type {
  AppState,
  ChartPeriod,
  ChartStyle,
  ChatEntry,
  ContentDraft,
  DetailTab,
  Phase2Status,
  ResearchReport
} from "@/lib/types";

const navItems = navigation.flatMap(group => group.items);

function createInitialState(): AppState {
  return {
    epoch: 0,
    page: "overview",
    period: "Today",
    chartStyle: "dots",
    collapsed: false,
    mobileSidebar: false,
    search: "",
    searchOpen: false,
    notificationsOpen: false,
    notificationsRead: false,
    businessOpen: false,
    businessMenuFor: "",
    filterOpen: false,
    activeFilter: "all",
    paused: false,
    business: "MoonZee",
    detailTab: "Overview",
    toast: "",
    approvals: approvalRows.map(item => ({ ...item, done: false, deferred: false })),
    phase2Status: null,
    phase2Loading: false,
    phase2Drafts: [],
    phase2Research: [],
    phase2Conversations: []
  };
}

function resetDraftForm(form: HTMLElement) {
  // The original app re-rendered the whole view when loading started, resetting the brief fields to their defaults.
  const defaults: Record<string, string> = {
    platform: "X",
    language: "English",
    objective: "Community education",
    audience: "Web3 and Solana community members",
    tone: "Clear and educational"
  };
  Object.entries(defaults).forEach(([field, value]) => {
    const control = form.querySelector<HTMLInputElement | HTMLSelectElement>(`[data-draft-field="${field}"]`);
    if (control) control.value = value;
  });
}

export default function AveroApp() {
  const [state, setRawState] = useState<AppState>(createInitialState);
  const rootRef = useRef<HTMLDivElement>(null);
  // Every state commit bumps `epoch`, which keys the screen subtree. That reproduces the original app's
  // `app.innerHTML = ...` full re-render: the screen DOM is rebuilt (so the screen-in animation replays and
  // browser text rasterisation matches the original), while inputs in the persistent shell keep their focus.
  const commit = useCallback((recipe: (prev: AppState) => Partial<AppState>) => {
    setRawState(prev => ({ ...prev, ...recipe(prev), epoch: prev.epoch + 1 }));
  }, []);
  const epoch = state.epoch;
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const draftTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const draftValues = useRef<Map<string, string>>(new Map());

  // The original app re-rendered by replacing the whole #app DOM on every render, which always reset every
  // scroll container (workspace body, sidebar navigation, chat log, ...) back to its origin. Mirror that.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>("*").forEach(element => {
      if (element.scrollTop || element.scrollLeft) {
        element.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    });
  });

  const update = useCallback((patch: Partial<AppState>) => {
    commit(() => patch);
  }, [commit]);

  const showToast = useCallback((message: string) => {
    commit(() => ({ toast: message }));
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      commit(() => ({ toast: "" }));
    }, 3400);
  }, [commit]);

  useEffect(() => {
    const timers = draftTimers.current;
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
      timers.forEach(timer => clearTimeout(timer));
    };
  }, []);

  const loadPhase2State = useCallback(async () => {
    try {
      const [statusResponse, draftsResponse, researchResponse, chatResponse] = await Promise.all([
        fetch("/api/phase2/status"),
        fetch("/api/phase2/drafts"),
        fetch("/api/phase2/research"),
        fetch("/api/phase2/chat")
      ]);
      if (!statusResponse.ok || !draftsResponse.ok || !researchResponse.ok || !chatResponse.ok) {
        throw new Error("Phase 2 state is unavailable.");
      }
      const [status, drafts, research, chat] = await Promise.all([
        statusResponse.json() as Promise<Phase2Status>,
        draftsResponse.json() as Promise<{ drafts?: ContentDraft[] }>,
        researchResponse.json() as Promise<{ reports?: ResearchReport[] }>,
        chatResponse.json() as Promise<{ conversations?: ChatEntry[] }>
      ]);
      commit(() => ({
        phase2Status: status,
        phase2Drafts: drafts.drafts || [],
        phase2Research: research.reports || [],
        phase2Conversations: chat.conversations || []
      }));
    } catch {
      commit(() => ({
        phase2Status: {
          provider: { status: "not-configured", provider: "none" },
          integrations: {}
        }
      }));
    }
  }, [commit]);

  // Mirrors the original input handler on the global search field. The original code loads Phase 2 state only
  // from this handler; that behaviour is preserved exactly so the migration does not introduce new behaviour.
  const onSearchChange = useCallback(
    (value: string) => {
      commit(() => ({ search: value, searchOpen: true }));
      void loadPhase2State();
    },
    [commit, loadPhase2State]
  );

  // Mirrors the original delegated input handler for editable draft textareas (600 ms debounce, then PATCH).
  // The textarea is uncontrolled like the original DOM: typing mutates only the pending value, and the view is
  // re-rendered only when the save round-trip completes (so typing does not reset layout/scroll like a render would).
  const onDraftChange = useCallback(
    (draftId: string, content: string) => {
      const values = draftValues.current;
      values.set(draftId, content);
      const timers = draftTimers.current;
      const existing = timers.get(draftId);
      if (existing) clearTimeout(existing);
      const timer = setTimeout(async () => {
        try {
          const latest = values.get(draftId) ?? content;
          const response = await fetch(`/api/phase2/drafts/${encodeURIComponent(draftId)}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "edit", content: latest })
          });
          const result = (await response.json()) as ContentDraft & { error?: string };
          if (!response.ok) throw new Error(result.error || "Draft edit could not be saved.");
          if (values.get(draftId) === result.content) {
            values.set(draftId, result.content);
            commit(prev => ({
              phase2Drafts: prev.phase2Drafts.map(draft => (draft.id === draftId ? { ...draft, ...result } : draft))
            }));
          }
          showToast("Draft changes saved locally.");
        } catch {
          showToast("Draft edit could not be saved.");
        }
      }, 600);
      timers.set(draftId, timer);
    },
    [commit, showToast]
  );

  const getDraftValue = useCallback((draftId: string) => draftValues.current.get(draftId), []);

  const actions = useMemo(() => ({ onSearchChange, onDraftChange, getDraftValue }), [onSearchChange, onDraftChange, getDraftValue]);

  function navigate(targetId: string | undefined) {
    if (!targetId || !navItems.some(item => item.id === targetId)) return;
    update({
      page: targetId,
      search: "",
      searchOpen: false,
      notificationsOpen: false,
      businessOpen: false,
      filterOpen: false,
      activeFilter: "all",
      detailTab: "Overview",
      mobileSidebar: false
    });
    rootRef.current?.querySelector(".workspace__body")?.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCreateDraft(button: HTMLElement) {
    const form = button.closest<HTMLElement>("[data-draft-form]");
    if (!form) return;
    const payload = {
      platform: form.querySelector<HTMLSelectElement>('[data-draft-field="platform"]')?.value,
      objective: form.querySelector<HTMLInputElement>('[data-draft-field="objective"]')?.value.trim(),
      audience: form.querySelector<HTMLInputElement>('[data-draft-field="audience"]')?.value.trim(),
      language: form.querySelector<HTMLSelectElement>('[data-draft-field="language"]')?.value,
      tone: form.querySelector<HTMLInputElement>('[data-draft-field="tone"]')?.value.trim()
    };
    if (!payload.objective) {
      showToast("Add a content objective first.");
      form.querySelector<HTMLInputElement>('[data-draft-field="objective"]')?.focus();
      return;
    }
    resetDraftForm(form);
    update({ phase2Loading: true });
    fetch("/api/phase2/drafts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(async response => {
        const result = (await response.json()) as ContentDraft & { error?: string };
        if (!response.ok) throw new Error(result.error || "Draft creation failed.");
        commit(prev => ({ phase2Drafts: [result, ...prev.phase2Drafts], phase2Loading: false }));
        showToast(result.status === "draft" ? "Draft generated and saved locally." : result.error || "Draft was not generated.");
      })
      .catch((error: unknown) => {
        commit(() => ({ phase2Loading: false }));
        showToast(error instanceof Error ? error.message : "Draft creation failed.");
      });
  }

  function handleCreateResearch() {
    const input = rootRef.current?.querySelector<HTMLInputElement>("[data-research-question]");
    const question = input?.value?.trim();
    if (!question) {
      showToast("Enter a research question first.");
      input?.focus();
      return;
    }
    if (input) input.value = "";
    update({ phase2Loading: true });
    fetch("/api/phase2/research", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, sources: ["https://moonzee.xyz"] })
    })
      .then(async response => {
        const result = (await response.json()) as ResearchReport & { error?: string };
        if (!response.ok) throw new Error(result.error || "Research failed.");
        commit(prev => ({ phase2Research: [result, ...prev.phase2Research], phase2Loading: false }));
        showToast(result.status === "generated" ? "Research report generated and saved." : result.error || "Research could not produce an analysis.");
      })
      .catch((error: unknown) => {
        commit(() => ({ phase2Loading: false }));
        showToast(error instanceof Error ? error.message : "Research failed.");
      });
  }

  function handleApproveDraft(draftId: string | undefined) {
    if (!draftId) return;
    fetch(`/api/phase2/drafts/${encodeURIComponent(draftId)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "approve" })
    })
      .then(async response => {
        const result = (await response.json()) as ContentDraft & { error?: string };
        if (!response.ok) throw new Error(result.error || "Approval failed.");
        commit(prev => ({
          phase2Drafts: prev.phase2Drafts.map(draft => (draft.id === draftId ? result : draft))
        }));
        showToast("Draft approved locally. No external publishing action was taken.");
      })
      .catch((error: unknown) => showToast(error instanceof Error ? error.message : "Approval failed."));
  }

  function handleCopyDraft(draftId: string | undefined) {
    const draft = state.phase2Drafts.find(item => item.id === draftId);
    if (!draft?.content) {
      showToast("No draft content to copy.");
      return;
    }
    navigator.clipboard?.writeText(draft.content).then(
      () => showToast("Draft copied locally."),
      () => showToast("Clipboard access was unavailable.")
    );
  }

  function handleExportDraft(draftId: string | undefined) {
    const draft = state.phase2Drafts.find(item => item.id === draftId);
    if (!draft?.content) {
      showToast("No draft content to export.");
      return;
    }
    const link = document.createElement("a");
    const url = URL.createObjectURL(new Blob([draft.content], { type: "text/plain;charset=utf-8" }));
    link.href = url;
    link.download = `moonzee-${draft.platform.toLowerCase()}-${draft.id}.txt`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Draft exported as a text file.");
  }

  function handleSendChat() {
    const input = rootRef.current?.querySelector<HTMLInputElement>("[data-assistant-message]");
    const message = input?.value?.trim();
    const languageSelect = rootRef.current?.querySelector<HTMLSelectElement>("[data-assistant-language]");
    const language = languageSelect?.value || "English";
    if (!message) {
      showToast("Enter a MoonZee question first.");
      input?.focus();
      return;
    }
    // The original full re-render cleared the composer after sending; mirror that DOM reset.
    if (input) input.value = "";
    if (languageSelect) languageSelect.value = "English";
    update({ phase2Loading: true });
    fetch("/api/phase2/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, language })
    })
      .then(async response => {
        const result = (await response.json()) as ChatEntry & { error?: string };
        if (!response.ok) throw new Error(result.error || "Assistant request failed.");
        commit(prev => ({
          phase2Conversations: [...prev.phase2Conversations, result],
          phase2Loading: false
        }));
        showToast(result.answer ? "MoonZee assistant response saved." : result.error || "The assistant returned no response.");
      })
      .catch((error: unknown) => {
        commit(() => ({ phase2Loading: false }));
        showToast(error instanceof Error ? error.message : "Assistant request failed.");
      });
  }

  function handleClick(event: ReactMouseEvent<HTMLDivElement>) {
    const targetEl = event.target as HTMLElement;
    const button = targetEl.closest<HTMLElement>("[data-action]");
    if (!button) {
      if (state.mobileSidebar && targetEl.closest(".app-layout") && !targetEl.closest(".sidebar")) {
        update({ mobileSidebar: false });
        return;
      }
      if (state.searchOpen && !targetEl.closest(".global-search")) update({ searchOpen: false });
      if (state.notificationsOpen && !targetEl.closest(".notification-wrap")) update({ notificationsOpen: false });
      if (state.businessOpen && !targetEl.closest(".business-switcher-wrap, .header-business-wrap")) update({ businessOpen: false });
      if (state.filterOpen && !targetEl.closest(".filter-wrap")) update({ filterOpen: false });
      return;
    }

    const { action, target: targetId, period, style, id, index } = button.dataset;
    const source = button.dataset.source as "sidebar" | "header" | undefined;

    switch (action) {
      case "go":
        navigate(targetId);
        break;
      case "collapse":
        commit(prev => ({ collapsed: !prev.collapsed }));
        break;
      case "mobile-menu":
        commit(prev => ({ mobileSidebar: !prev.mobileSidebar }));
        break;
      case "business-menu":
        update({
          businessOpen: !(state.businessOpen && state.businessMenuFor === source),
          businessMenuFor: source ?? "",
          notificationsOpen: false,
          searchOpen: false
        });
        break;
      case "select-business": {
        const business = button.dataset.business ?? "";
        update({ business, businessOpen: false });
        showToast(`${business} selected · demo workspace only.`);
        break;
      }
      case "notifications":
        commit(prev => ({ notificationsOpen: !prev.notificationsOpen, searchOpen: false }));
        break;
      case "mark-read":
        update({ notificationsOpen: false, notificationsRead: true });
        showToast("Demo notifications marked as read.");
        break;
      case "period":
        if (period) update({ period: period as ChartPeriod });
        break;
      case "chart-style":
        if (style) update({ chartStyle: style as ChartStyle });
        break;
      case "pause": {
        const nextPaused = !state.paused;
        update({ paused: nextPaused });
        showToast(nextPaused ? "Preview activity paused locally." : "Preview activity resumed locally.");
        break;
      }
      case "approve":
      case "defer":
        commit(prev => ({
          approvals: prev.approvals.map(item =>
            item.id === id ? { ...item, done: action === "approve", deferred: action === "defer" } : item
          )
        }));
        showToast(action === "approve" ? "Approved in demo only · no external action was taken." : "Deferred in demo only.");
        break;
      case "workflow": {
        const row = workflowRows[Number(index)];
        showToast(row ? `${row.title} · preview only, no live workflow is running.` : "Workflow preview only.");
        break;
      }
      case "not-ready":
        showToast("Preview only · this action is not connected in Phase 1.");
        break;
      case "metric-info":
        showToast("Illustrative sample metric · no live business data is connected.");
        break;
      case "trace":
        showToast("Trace preview · connect a verified source in a later phase.");
        break;
      case "filter":
        commit(prev => ({ filterOpen: !prev.filterOpen }));
        break;
      case "apply-filter":
        update({ activeFilter: button.dataset.filter ?? "all", filterOpen: false });
        break;
      case "profile":
        showToast("Owner profile preview · team and security settings are not configured.");
        break;
      case "tab":
        if (button.dataset.tab) update({ detailTab: button.dataset.tab as DetailTab });
        break;
      case "dismiss-toast":
        update({ toast: "" });
        break;
      case "phase2-create-draft":
        handleCreateDraft(button);
        break;
      case "phase2-create-research":
        handleCreateResearch();
        break;
      case "phase2-approve-draft":
        handleApproveDraft(id);
        break;
      case "phase2-copy-draft":
        handleCopyDraft(id);
        break;
      case "phase2-export-draft":
        handleExportDraft(id);
        break;
      case "phase2-send-chat":
        handleSendChat();
        break;
      default:
        break;
    }
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const targetEl = event.target as HTMLElement;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      update({ searchOpen: true });
      rootRef.current?.querySelector<HTMLInputElement>("[data-search]")?.focus();
    }
    if (event.key === "Escape") {
      if (state.mobileSidebar || state.notificationsOpen || state.searchOpen) {
        update({ mobileSidebar: false, notificationsOpen: false, searchOpen: false, businessOpen: false });
      }
    }
    if (targetEl.matches("[data-search]") && event.key === "Enter") {
      const first = navItems.find(item => item.label.toLowerCase().includes(state.search.toLowerCase()));
      if (first) navigate(first.id);
    }
    if (targetEl.matches("[data-assistant-message]") && event.key === "Enter") {
      event.preventDefault();
      rootRef.current?.querySelector<HTMLElement>('[data-action="phase2-send-chat"]')?.click();
    }
  }

  const item = navItems.find(navItem => navItem.id === state.page) || navItems[0];
  const description =
    state.page === "overview"
      ? "A measured view of MoonZee's growth workspace."
      : modulePages[state.page]?.description || "";
  const provider = state.phase2Status?.provider;
  const providerReady = provider?.status === "available" || provider?.status === "configured";
  const connectionLabel = providerReady
    ? `${provider?.provider === "ollama" ? "AI local" : "AI external"} · ${provider?.model || provider?.provider}`
    : provider?.status === "approval-required"
      ? "External AI needs approval"
      : "No external accounts connected";

  return (
    <AppActionsContext.Provider value={actions}>
      <div className="desktop-stage" ref={rootRef} onClick={handleClick} onKeyDown={handleKeyDown}>
        <div
          key={`window-${epoch}`}
          className={`app-window ${state.collapsed ? "app-window--collapsed" : ""} ${state.mobileSidebar ? "app-window--mobile-nav" : ""}`}
        >
          <WindowChrome pageLabel={item.label} />
          <div className="app-layout">
            <IconRail state={state} />
            <Sidebar state={state} provider={provider} providerReady={providerReady} connectionLabel={connectionLabel} />
            <section className="workspace" aria-label={`${item.label} workspace`}>
              <WorkspaceHeader state={state} item={item} description={description} navItems={navItems} />
              <main className="workspace__body">
                {state.page === "overview" ? <OverviewScreen key={epoch} state={state} /> : <ModuleScreen key={epoch} id={state.page} state={state} />}
                <WorkspaceFooter />
              </main>
            </section>
          </div>
        </div>
        <Toast key={`toast-${epoch}`} message={state.toast} />
      </div>
    </AppActionsContext.Provider>
  );
}
