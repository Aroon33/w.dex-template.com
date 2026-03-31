export type StatsConfig = {
  users: number;
  days: number;
  volumeFactor: number;
  activeRatio: number;
  tradeFactor: number;
  referenceSymbol: "BTCUSDT" | "ETHUSDT";
};

const KEY = "perpx:stats-config";

const DEFAULTS: StatsConfig = {
  users: 147278,
  days: 30,
  volumeFactor: 0.35,
  activeRatio: 0.31,
  tradeFactor: 2.8,
  referenceSymbol: "BTCUSDT",
};

export function loadStatsConfig(): StatsConfig {
  if (typeof window === "undefined") return DEFAULTS;
  const raw = localStorage.getItem(KEY);
  if (!raw) return DEFAULTS;
  try {
    return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    return DEFAULTS;
  }
}

export function saveStatsConfig(next: StatsConfig) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(next));
}
