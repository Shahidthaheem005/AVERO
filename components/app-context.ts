"use client";

import { createContext, useContext } from "react";

export interface AppActions {
  /** Mirrors the original search input handler: updates the query, opens results and refreshes Phase 2 state. */
  onSearchChange: (value: string) => void;
  /** Mirrors the original delegated draft textarea handler: updates the draft and saves it after a 600 ms debounce. */
  onDraftChange: (draftId: string, content: string) => void;
  /** Latest in-memory draft text (including edits not yet saved), matching the original state mutation on input. */
  getDraftValue: (draftId: string) => string | undefined;
}

export const AppActionsContext = createContext<AppActions | null>(null);

export function useAppActions(): AppActions {
  const actions = useContext(AppActionsContext);
  if (!actions) throw new Error("AppActionsContext is missing. Render inside <AveroApp />.");
  return actions;
}
