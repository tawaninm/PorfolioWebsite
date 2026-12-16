// Copied from gumon-design-system.tokens.json v0.1 (TAWAN-OS, 09_WORK/Internships/Gumon), 2026-12-16.
// Only the four token tiers: 68 brand, 12 alias, 33 mapped, 8 responsive = 121.
type Raw = string | number;
interface Tree {
  [key: string]: Raw | Tree;
}

export type Tier = "brand" | "alias" | "mapped" | "responsive";

export interface Token {
  name: string;
  tier: Tier;
  /** A raw value, or a reference such as "{brand.color.blue.600}". */
  value: Raw;
}

export type Overrides = Record<string, Raw>;

const source: Record<Tier, Tree> = {
  brand: {
    color: {
      blue: {
        50: "#EFF6FF",
        100: "#DBEAFE",
        200: "#BFDBFE",
        300: "#93C5FD",
        400: "#60A5FA",
        500: "#3B82F6",
        600: "#2563EB",
        700: "#1D4ED8",
        800: "#1E40AF",
        900: "#1E3A8A",
      },
      gray: {
        50: "#F9FAFB",
        100: "#F3F4F6",
        200: "#E5E7EB",
        300: "#D1D5DB",
        400: "#9CA3AF",
        500: "#6B7280",
        600: "#4B5563",
        700: "#374151",
        800: "#1F2937",
        900: "#111827",
      },
      green: { 500: "#22C55E", 600: "#16A34A", 700: "#15803D" },
      amber: { 500: "#F59E0B", 600: "#D97706", 700: "#B45309" },
      red: { 500: "#EF4444", 600: "#DC2626", 700: "#B91C1C" },
      white: { 1000: "#FFFFFF" },
      black: { 1000: "#000000" },
    },
    space: { 2: 2, 4: 4, 8: 8, 12: 12, 16: 16, 24: 24, 32: 32, 40: 40, 48: 48, 64: 64 },
    radius: { 0: 0, 4: 4, 8: 8, 12: 12, 16: 16, full: 9999 },
    type: {
      family: { sans: "Inter" },
      size: { 12: 12, 14: 14, 16: 16, 20: 20, 24: 24, 32: 32, 40: 40, 48: 48 },
      lineHeight: { 16: 16, 20: 20, 24: 24, 28: 28, 32: 32, 40: 40, 48: 48, 56: 56 },
      weight: { regular: "Regular", medium: "Medium", semibold: "Semi Bold", bold: "Bold" },
    },
  },
  alias: {
    color: {
      primary: {
        default: "{brand.color.blue.600}",
        hover: "{brand.color.blue.700}",
        subtle: "{brand.color.blue.50}",
      },
      neutral: {
        default: "{brand.color.gray.900}",
        muted: "{brand.color.gray.500}",
        subtle: "{brand.color.gray.100}",
      },
      success: { default: "{brand.color.green.600}", subtle: "{brand.color.green.500}" },
      warning: { default: "{brand.color.amber.600}", subtle: "{brand.color.amber.500}" },
      error: { default: "{brand.color.red.600}", subtle: "{brand.color.red.500}" },
    },
  },
  mapped: {
    surface: {
      page: "{brand.color.gray.50}",
      default: "{brand.color.white.1000}",
      secondary: "{brand.color.gray.100}",
      action: {
        default: "{alias.color.primary.default}",
        hover: "{alias.color.primary.hover}",
        disabled: "{brand.color.gray.200}",
      },
      error: "{brand.color.red.500}",
      success: "{brand.color.green.500}",
      warning: "{brand.color.amber.500}",
    },
    text: {
      default: "{brand.color.gray.900}",
      secondary: "{brand.color.gray.600}",
      muted: "{brand.color.gray.500}",
      disabled: "{brand.color.gray.400}",
      "on-action": "{brand.color.white.1000}",
      error: "{alias.color.error.default}",
      success: "{alias.color.success.default}",
      warning: "{alias.color.warning.default}",
    },
    border: {
      default: "{brand.color.gray.300}",
      strong: "{brand.color.gray.500}",
      focus: "{brand.color.blue.500}",
      error: "{alias.color.error.default}",
      success: "{alias.color.success.default}",
    },
    icon: {
      default: "{brand.color.gray.700}",
      secondary: "{brand.color.gray.500}",
      "on-action": "{brand.color.white.1000}",
    },
    space: {
      "component-gap": "{brand.space.8}",
      "field-gap": "{brand.space.8}",
      "section-gap": "{brand.space.24}",
      "page-padding": "{brand.space.32}",
    },
    radius: {
      component: "{brand.radius.8}",
      control: "{brand.radius.8}",
      overlay: "{brand.radius.12}",
      pill: "{brand.radius.full}",
    },
  },
  responsive: {
    desktop: { "page-padding": 32, "section-gap": 32, "title-size": 40, "body-size": 16 },
    mobile: { "page-padding": 16, "section-gap": 24, "title-size": 32, "body-size": 16 },
  },
};

function flatten(tree: Tree, path: string, tier: Tier): Token[] {
  return Object.entries(tree).flatMap(([key, value]) =>
    typeof value === "object" ? flatten(value, `${path}.${key}`, tier) : [{ name: `${path}.${key}`, tier, value }],
  );
}

export const tiers = Object.keys(source) as Tier[];
export const tokens: Token[] = tiers.flatMap((tier) => flatten(source[tier], tier, tier));

const values = new Map(tokens.map((t) => [t.name, t.value]));

/** The raw value behind a token, and every token passed on the way to it. */
export function resolve(name: string, overrides: Overrides = {}): { value: Raw; chain: string[] } {
  const chain: string[] = [];
  for (let current = name; ; ) {
    if (chain.includes(current)) throw new Error(`Token loop: ${[...chain, current].join(" -> ")}`);
    chain.push(current);
    const value = overrides[current] ?? values.get(current);
    if (value === undefined) throw new Error(`Unknown token: ${current}`);
    const reference = /^\{(.+)\}$/.exec(String(value));
    if (!reference) return { value, chain };
    current = reference[1];
  }
}

/** Tokens that point at `name`, directly or through another token. */
export function dependents(name: string): string[] {
  return tokens.filter((t) => t.name !== name && resolve(t.name).chain.includes(name)).map((t) => t.name);
}

/** Tokens whose final value is different once `overrides` are applied. */
export function whatIf(overrides: Overrides): string[] {
  return tokens.filter((t) => resolve(t.name, overrides).value !== resolve(t.name).value).map((t) => t.name);
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio of two #RRGGBB colours. */
export function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}
