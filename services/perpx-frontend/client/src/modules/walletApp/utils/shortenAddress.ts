export function shortenAddress(
  address?: string,
  chars = 4
) {
  if (!address) return "—";
  if (address.length < chars * 2 + 2) return address;

  return `${address.slice(0, 2 + chars)}...${address.slice(-chars)}`;
}
