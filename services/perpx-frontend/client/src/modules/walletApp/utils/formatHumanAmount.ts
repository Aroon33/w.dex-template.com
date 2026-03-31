import { isUnlimitedAllowance } from "./isUnlimitedAllowance";

export function formatHumanAmount(
  value?: string,
  maxDecimals = 4
) {
  if (!value) return "—";

  // unlimited
  if (isUnlimitedAllowance(value)) {
    return "∞";
    // return "UNLIMITED"; ← こっちでもOK
  }

  const num = Number(value);
  if (!Number.isFinite(num)) return value;

  if (num !== 0 && Math.abs(num) < Math.pow(10, -maxDecimals)) {
    return `<${Math.pow(10, -maxDecimals)}`;
  }

  return num.toLocaleString(undefined, {
    maximumFractionDigits: maxDecimals,
  });
}
