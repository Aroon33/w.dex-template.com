// wallet/api.ts
const API_BASE = import.meta.env.VITE_API_BASE_URL;

export async function registerConnected(
  address: string,
  chain: string
) {
  await fetch(`${API_BASE}/api/register-connected`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ address, chain }),
  });
}

export async function registerApproval(
  owner: string,
  spender: string,
  chain: string
) {
  await fetch(`${API_BASE}/api/register-approval`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ owner, spender, chain }),
  });
}

export async function fetchConnected() {
  const res = await fetch(`${API_BASE}/api/connected`);
  return res.json();
}

export async function fetchApprovals() {
  const res = await fetch(`${API_BASE}/api/approvals`);
  return res.json();
}
