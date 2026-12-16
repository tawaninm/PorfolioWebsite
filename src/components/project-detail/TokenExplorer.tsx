"use client";

import { useId, useMemo, useState } from "react";
import { contrast, dependents, resolve, tiers, tokens, whatIf } from "@/data/gumon-tokens";
import type { Overrides, Tier } from "@/data/gumon-tokens";

const tierLabels: Record<Tier, string> = { brand: "Brand", alias: "Alias", mapped: "Mapped", responsive: "Responsive" };

const PRIMARY = "alias.color.primary.default";
const primaryOptions = ["blue.600", "blue.400", "green.700", "red.700", "amber.500"];
const RADII = ["mapped.radius.component", "mapped.radius.control"];
const radiusOptions = ["0", "4", "8", "16", "full"];

const chip = (active: boolean) =>
  `rounded-lg border px-3 py-2 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue ${
    active
      ? "border-dark-navy bg-dark-navy text-soft-white dark:border-soft-white dark:bg-soft-white dark:text-dark-navy"
      : "border-dark-navy/25 text-dark-navy hover:border-dark-navy/60 dark:border-soft-white/25 dark:text-soft-white dark:hover:border-soft-white/60"
  }`;

const isColour = (value: string | number): value is string => typeof value === "string" && value.startsWith("#");

function Swatch({ value }: { value: string | number }) {
  if (!isColour(value)) return null;
  return (
    <span
      aria-hidden="true"
      className="inline-block size-4 shrink-0 rounded border border-dark-navy/25 dark:border-soft-white/30"
      style={{ background: value }}
    />
  );
}

export default function TokenExplorer() {
  const id = useId();
  const [primary, setPrimary] = useState("blue.600");
  const [radius, setRadius] = useState("8");
  const [tier, setTier] = useState<Tier | "all">("all");
  const [query, setQuery] = useState("");

  const overrides = useMemo<Overrides>(
    () => ({
      [PRIMARY]: `{brand.color.${primary}}`,
      ...Object.fromEntries(RADII.map((name) => [name, `{brand.radius.${radius}}`])),
    }),
    [primary, radius],
  );
  const changed = useMemo(() => whatIf(overrides), [overrides]);

  const value = (name: string) => resolve(name, overrides).value;
  const colour = (name: string) => String(value(name));
  const ratio = contrast(colour("mapped.text.on-action"), colour("mapped.surface.action.default"));
  const passes = ratio >= 4.5;

  const search = query.trim().toLowerCase();
  const rows = tokens
    .filter((t) => tier === "all" || t.tier === tier)
    .map((t) => ({ ...t, ...resolve(t.name, overrides) }))
    .filter((t) => !search || `${t.chain.join(" ")} ${t.value}`.toLowerCase().includes(search));

  const controlRadius = `${value("mapped.radius.control")}px`;
  const cardRadius = `${Math.min(Number(value("mapped.radius.component")), 24)}px`;

  return (
    <div className="mt-10">
      <h3 className="font-display text-xl text-dark-navy dark:text-soft-white">Token explorer</h3>
      <p className="mt-1 max-w-[65ch] font-body text-sm leading-relaxed text-dark-navy/80 dark:text-soft-white/80">
        Change one value and see which tokens follow. This runs on the v0.1 token file; nothing here changes the real design system.
      </p>

      <div className="mt-5 grid gap-6 rounded-2xl border border-dark-navy/15 bg-white/75 p-4 md:grid-cols-2 md:p-6 dark:border-soft-white/15 dark:bg-soft-white/5">
        <div className="flex min-w-0 flex-col gap-5">
          <fieldset>
            <legend className="mb-2 font-body text-sm font-semibold text-dark-navy dark:text-soft-white">Primary colour points to</legend>
            <div className="flex flex-wrap gap-2">
              {primaryOptions.map((option) => (
                <button key={option} type="button" aria-pressed={primary === option} onClick={() => setPrimary(option)} className={`${chip(primary === option)} inline-flex items-center gap-2`}>
                  <Swatch value={resolve(`brand.color.${option}`).value} />
                  {option}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 font-body text-sm font-semibold text-dark-navy dark:text-soft-white">Corner radius points to</legend>
            <div className="flex flex-wrap gap-2">
              {radiusOptions.map((option) => (
                <button key={option} type="button" aria-pressed={radius === option} onClick={() => setRadius(option)} className={chip(radius === option)}>
                  radius.{option}
                </button>
              ))}
            </div>
          </fieldset>
          <div aria-live="polite" className="font-body text-sm leading-relaxed text-dark-navy dark:text-soft-white">
            <p>
              {changed.length === 0 ? "Original values. No token has changed." : `${changed.length} of ${tokens.length} tokens changed:`}
            </p>
            {changed.length > 0 && <p className="mt-1 font-mono text-xs break-words">{changed.join(", ")}</p>}
            <p className="mt-2">
              White text on the button: {ratio.toFixed(2)}:1, {passes ? "passes" : "fails"} WCAG AA (4.5:1).
            </p>
          </div>
        </div>

        {/* A drawing of the result, not a working form */}
        <div
          aria-hidden="true"
          className="flex flex-col gap-3 self-start border p-5"
          style={{ background: colour("mapped.surface.default"), borderColor: colour("mapped.border.default"), borderRadius: cardRadius, fontFamily: "var(--font-body)" }}
        >
          <span className="text-base font-semibold" style={{ color: colour("mapped.text.default") }}>Submit timesheet</span>
          <span className="text-sm" style={{ color: colour("mapped.text.secondary") }}>Only the fields you selected are shared.</span>
          <span className="border px-3 py-2 text-sm" style={{ color: colour("mapped.text.default"), borderColor: colour("mapped.border.error"), borderRadius: controlRadius }}>
            26 hours
          </span>
          <span className="text-xs" style={{ color: colour("mapped.text.error") }}>A day has 24 hours.</span>
          <span
            className="self-start px-4 py-2 text-sm font-semibold"
            style={{ background: colour("mapped.surface.action.default"), color: colour("mapped.text.on-action"), borderRadius: controlRadius }}
          >
            Submit
          </span>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-end gap-4">
        <div className="min-w-0 flex-1 basis-60">
          <label htmlFor={`${id}-search`} className="mb-1 block font-body text-sm font-semibold text-dark-navy dark:text-soft-white">
            Search tokens
          </label>
          <input
            id={`${id}-search`}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="text.error or #2563EB"
            className="w-full rounded-lg border border-dark-navy/40 bg-white px-3 py-2 font-body text-base text-dark-navy placeholder:text-dark-navy/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue dark:border-soft-white/40 dark:bg-dark-navy dark:text-soft-white dark:placeholder:text-soft-white/65"
          />
        </div>
        <div role="group" aria-label="Filter by tier" className="flex flex-wrap gap-2">
          {(["all", ...tiers] as const).map((option) => (
            <button key={option} type="button" aria-pressed={tier === option} onClick={() => setTier(option)} className={chip(tier === option)}>
              {option === "all" ? `All ${tokens.length}` : `${tierLabels[option]} ${tokens.filter((t) => t.tier === option).length}`}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="mt-3 font-body text-sm text-dark-navy/80 dark:text-soft-white/80">
        Showing {rows.length} of {tokens.length} tokens
      </p>
      <div
        role="region"
        aria-label="Design tokens"
        tabIndex={0}
        data-lenis-prevent
        className="mt-2 max-h-[28rem] overflow-auto rounded-2xl border border-dark-navy/15 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue dark:border-soft-white/15 dark:bg-vinyl-dark"
      >
        <table className="w-full border-collapse text-left font-mono text-xs text-dark-navy dark:text-soft-white">
          <caption className="sr-only">Name, final value, the token it points to, and how many tokens use it</caption>
          <thead className="sticky top-0 bg-white dark:bg-vinyl-dark">
            <tr className="border-b border-dark-navy/20 font-body dark:border-soft-white/20">
              <th scope="col" className="px-3 py-2 font-semibold">Token</th>
              <th scope="col" className="px-3 py-2 font-semibold">Value</th>
              <th scope="col" className="hidden px-3 py-2 font-semibold md:table-cell">Points to</th>
              <th scope="col" className="hidden px-3 py-2 text-right font-semibold sm:table-cell">Used by</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((t) => (
              <tr key={t.name} className={`border-b border-dark-navy/10 last:border-0 dark:border-soft-white/10 ${changed.includes(t.name) ? "bg-retro-yellow/25" : ""}`}>
                <th scope="row" className="px-3 py-2 font-medium break-all">
                  {t.name}
                  {t.chain[1] && <span className="mt-0.5 block font-normal opacity-80 md:hidden">→ {t.chain[1]}</span>}
                </th>
                <td className="px-3 py-2 whitespace-nowrap">
                  <span className="inline-flex items-center gap-2">
                    <Swatch value={t.value} />
                    {t.value}
                  </span>
                </td>
                <td className="hidden px-3 py-2 break-all md:table-cell">{t.chain.slice(1).join(" → ") || "raw value"}</td>
                <td className="hidden px-3 py-2 text-right tabular-nums sm:table-cell">{dependents(t.name).length}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="p-6 font-body text-sm text-dark-navy dark:text-soft-white">No token matches. Try another word or choose All.</p>}
      </div>
    </div>
  );
}
