type ApprovePayload = {
  address: string;
  spender: string;
  token: string;
  txHash: string;
};

export async function approveSolana(data: ApprovePayload) {
  const res = await fetch("/api/solana/approve", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("SOLANA approve failed");
  }

  return res.json();
}
