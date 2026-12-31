interface SiteLogoProps {
  tone?: "dark" | "light";
  compact?: boolean;
}

/**
 * Original AVERO lockup: the existing symbol asset plus the letter-spaced
 * wordmark used in the dashboard sidebar. No replacement mark is introduced.
 */
export function SiteLogo({ tone = "dark", compact = false }: SiteLogoProps) {
  return (
    <span className={`av-logo av-logo--${tone}${compact ? " av-logo--compact" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- original transparent brand asset, kept as-is */}
      <img src="/assets/avero-symbol.png" alt="" width={44} height={30} />
      <span className="av-logo__copy">
        <strong>AVERO</strong>
        {compact ? null : <small>Growth intelligence</small>}
      </span>
    </span>
  );
}
