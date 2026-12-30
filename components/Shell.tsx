"use client";

import { useAppActions } from "@/components/app-context";
import { Icon } from "@/components/ui";
import { activityRows, navigation } from "@/lib/data";
import type { AppState, NavItem, ProviderInfo } from "@/lib/types";

const railItems = [
  { id: "overview", label: "Overview", icon: "overview" },
  { id: "growth", label: "Growth Center", icon: "growth" },
  { id: "assistant", label: "AI Assistant", icon: "assistant" },
  { id: "activity", label: "Activity", icon: "activity" }
];

export function WindowChrome({ pageLabel }: { pageLabel: string }) {
  return (
    <div className="window-chrome">
      <div className="window-chrome__lights">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div className="window-chrome__title">
        AVERO <span>·</span> {pageLabel}
      </div>
      <div className="window-chrome__right">
        <span className="window-status">
          <i></i>Local workspace
        </span>
        <button className="icon-button icon-button--quiet window-more" aria-label="Window options" type="button" data-action="not-ready">
          <Icon name="dots" size={16} />
        </button>
      </div>
    </div>
  );
}

export function IconRail({ state }: { state: AppState }) {
  return (
    <aside className="icon-rail" aria-label="Quick navigation">
      <button className="rail-brand" type="button" data-action="go" data-target="overview" aria-label="AVERO home">
        {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size brand asset kept pixel-identical to the original shell */}
        <img src="/assets/favicon.png" alt="" />
      </button>
      <div className="rail-separator"></div>
      <nav className="rail-nav">
        {railItems.map(item => (
          <button
            key={item.id}
            className={`rail-button ${state.page === item.id ? "is-active" : ""}`}
            type="button"
            data-action="go"
            data-target={item.id}
            aria-label={item.label}
            title={item.label}
          >
            <Icon name={item.icon} size={18} />
            {state.page === item.id ? <span className="rail-button__indicator"></span> : null}
          </button>
        ))}
      </nav>
      <div className="rail-bottom">
        <button className="rail-button" type="button" data-action="go" data-target="settings" aria-label="Settings" title="Settings">
          <Icon name="settings" size={18} />
        </button>
        <button className="rail-avatar" type="button" data-action="profile" aria-label="Open profile">
          A
        </button>
      </div>
    </aside>
  );
}

function BusinessMenu({ state, source }: { state: AppState; source: "sidebar" | "header" }) {
  if (!state.businessOpen || state.businessMenuFor !== source) return null;
  return (
    <div className="business-menu" role="menu" aria-label="Select demo business">
      {["MoonZee", "AVERO workspace"].map((business, index) => (
        <button
          key={business}
          type="button"
          role="menuitem"
          data-action="select-business"
          data-business={business}
          className={state.business === business ? "is-selected" : ""}
        >
          <span className={`business-menu__avatar business-menu__avatar--${index}`}>{index ? "A" : "M"}</span>
          <span>
            <strong>{business}</strong>
            <small>{index ? "Demo workspace" : "Pilot business · demo"}</small>
          </span>
          {state.business === business ? <Icon name="check" size={15} /> : null}
        </button>
      ))}
      <small className="business-menu__note">Business data is illustrative</small>
    </div>
  );
}

export function Sidebar({ state, provider, providerReady, connectionLabel }: { state: AppState; provider?: ProviderInfo; providerReady: boolean; connectionLabel: string }) {
  const groups = navigation.map(group => {
    const items = group.items.filter(item => {
      if (!state.search) return true;
      return item.label.toLowerCase().includes(state.search.toLowerCase());
    });
    if (!items.length) return null;
    return (
      <section key={group.label} className="nav-group">
        <div className="nav-group__label">{group.label}</div>
        {items.map(item => (
          <button
            key={item.id}
            className={`nav-item ${state.page === item.id ? "is-active" : ""} ${item.accent ? "nav-item--accent" : ""}`}
            type="button"
            data-action="go"
            data-target={item.id}
            aria-current={state.page === item.id ? "page" : "false"}
          >
            <span className="nav-item__icon">
              <Icon name={item.icon} size={16} />
            </span>
            <span className="nav-item__label">{item.label}</span>
            {item.count ? <span className="nav-item__count">{item.count}</span> : null}
            {item.id === "presale" ? <span className="nav-item__signal"></span> : null}
          </button>
        ))}
      </section>
    );
  });
  const hasGroups = groups.some(Boolean);

  return (
    <aside
      className={`sidebar ${state.collapsed ? "sidebar--collapsed" : ""} ${state.mobileSidebar ? "sidebar--mobile-open" : ""}`}
      aria-label="Main navigation"
    >
      <div className="sidebar__brand">
        {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size brand asset kept pixel-identical to the original shell */}
        <img src="/assets/avero-symbol.png" alt="" />
        <span>
          <strong>AVERO</strong>
          <small>Growth intelligence</small>
        </span>
        <button
          className="icon-button sidebar__collapse"
          type="button"
          aria-label={`${state.collapsed ? "Expand" : "Collapse"} navigation`}
          data-action="collapse"
        >
          <Icon name="menu" size={16} />
        </button>
      </div>
      <div className="business-switcher-wrap">
        <button
          className="business-switcher"
          type="button"
          data-action="business-menu"
          data-source="sidebar"
          aria-expanded={state.businessOpen && state.businessMenuFor === "sidebar"}
          aria-label={`Current business: ${state.business}; demo selector`}
        >
          <span className="business-avatar">{state.business === "MoonZee" ? "M" : "A"}</span>
          <span className="business-switcher__copy">
            <strong>{state.business}</strong>
            <small>Business workspace</small>
          </span>
          <Icon name="chevron" size={15} />
        </button>
        <BusinessMenu state={state} source="sidebar" />
      </div>
      <nav className="sidebar__nav">{hasGroups ? groups : <div className="nav-empty">No matching modules</div>}</nav>
      <div className="sidebar__bottom">
        <div className="connection-note">
          <span className={`connection-note__dot ${providerReady ? "connection-note__dot--ready" : ""}`}></span>
          <span>
            <strong>{providerReady ? "AI provider ready" : provider?.status === "approval-required" ? "Approval required" : "Local workspace"}</strong>
            <small>{connectionLabel}</small>
          </span>
          <span className="connection-note__more">···</span>
        </div>
        <button className="profile-button" type="button" data-action="profile">
          <span className="profile-avatar">A</span>
          <span className="profile-button__copy">
            <strong>AVERO Owner</strong>
            <small>Workspace admin</small>
          </span>
          <Icon name="dots" size={17} />
        </button>
      </div>
    </aside>
  );
}

function SearchResults({ state, navItems }: { state: AppState; navItems: NavItem[] }) {
  if (!state.searchOpen || !state.search.trim()) return null;
  const query = state.search.trim().toLowerCase();
  const matches = navItems.filter(item => item.label.toLowerCase().includes(query)).slice(0, 5);
  return (
    <div className="search-results" role="listbox" aria-label="Search results">
      {matches.length ? (
        matches.map(item => (
          <button key={item.id} type="button" className="search-result" data-action="go" data-target={item.id} role="option" aria-selected="false">
            <Icon name={item.icon} size={16} />
            <span>{item.label}</span>
            <small>Go to module</small>
          </button>
        ))
      ) : (
        <div className="search-results__empty">No modules found for “{state.search}”</div>
      )}
    </div>
  );
}

function NotificationPanel({ state }: { state: AppState }) {
  if (!state.notificationsOpen) return null;
  return (
    <div className="notification-popover">
      <div className="notification-popover__head">
        <div>
          <strong>Notifications</strong>
          <small>Demo activity · no external services</small>
        </div>
        <button className="text-button" type="button" data-action="mark-read">
          Mark read
        </button>
      </div>
      {activityRows.slice(0, 3).map(([title, source, time, tone]) => (
        <button
          key={title}
          className="notification-item"
          type="button"
          data-action="go"
          data-target={source.includes("SEO") ? "seo" : source.includes("Content") ? "content" : "research"}
        >
          <span className={`activity-row__marker activity-row__marker--${tone}`}></span>
          <span>
            <strong>{title}</strong>
            <small>
              {source} · {time}
            </small>
          </span>
        </button>
      ))}
      <div className="notification-popover__foot">Prototype notification preview</div>
    </div>
  );
}

function SearchBox({ state, navItems }: { state: AppState; navItems: NavItem[] }) {
  const { onSearchChange } = useAppActions();
  return (
    <div className="global-search" role="search">
      <Icon name="search" size={16} />
      <input
        type="search"
        value={state.search}
        placeholder="Search anything"
        aria-label="Search modules"
        data-search
        onChange={event => {
          const input = event.currentTarget;
          onSearchChange(input.value);
          // The original app replaced the entire DOM on every search input event, so the field lost focus
          // after each change. Preserve that behaviour (and the collapsed, unfocused search box it produces).
          input.blur();
        }}
      />
      <kbd>⌘ K</kbd>
      <SearchResults state={state} navItems={navItems} />
    </div>
  );
}

export function WorkspaceHeader({ state, item, description, navItems }: { state: AppState; item: NavItem; description: string; navItems: NavItem[] }) {
  return (
    <header className="workspace-header">
      <div className="workspace-header__left">
        <button className="mobile-menu icon-button" type="button" aria-label="Open navigation" data-action="mobile-menu">
          <Icon name="menu" size={19} />
        </button>
        <div className="page-heading">
          <div className="breadcrumbs">
            <span>AVERO</span>
            <span className="breadcrumb-separator">/</span>
            <span>{item.label}</span>
          </div>
          <h1>{item.label}</h1>
          <p>{description}</p>
        </div>
      </div>
      <div className="workspace-header__actions">
        <SearchBox state={state} navItems={navItems} />
        <div className="header-business-wrap">
          <button
            className="header-business"
            type="button"
            data-action="business-menu"
            data-source="header"
            aria-expanded={state.businessOpen && state.businessMenuFor === "header"}
          >
            <span className="header-business__dot"></span>
            <span>{state.business}</span>
            <Icon name="chevron" size={13} />
          </button>
          <BusinessMenu state={state} source="header" />
        </div>
        <div className="notification-wrap">
          <button
            className="icon-button notification-button"
            type="button"
            aria-label="Notifications"
            aria-expanded={state.notificationsOpen}
            data-action="notifications"
          >
            <Icon name="bell" size={17} />
            {state.notificationsRead ? null : <span className="notification-indicator"></span>}
          </button>
          <NotificationPanel state={state} />
        </div>
        <button className="header-avatar" type="button" data-action="profile" aria-label="Open owner profile">
          A
        </button>
      </div>
    </header>
  );
}

export function Toast({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="toast" role="status">
      <Icon name="check" size={16} />
      <span>{message}</span>
      <button type="button" aria-label="Dismiss notification" data-action="dismiss-toast">
        <Icon name="plus" size={14} />
      </button>
    </div>
  );
}

export function WorkspaceFooter() {
  return (
    <footer className="workspace-footer">
      <span>AVERO · MoonZee local workspace</span>
      <span>
        Demo metrics <i></i> No external accounts connected
      </span>
    </footer>
  );
}
