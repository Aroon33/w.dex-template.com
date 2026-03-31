const MAX_UINT_256 =
  "115792089237316195423570985008687907853269984665640564039457584007913129639935";

export function isUnlimitedAllowance(raw?: string) {
  if (!raw) return false;
  return raw === MAX_UINT_256;
}
