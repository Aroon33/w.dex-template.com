type MonitorLineInput =
  | string
  | { line?: unknown; txt?: unknown }
  | null
  | undefined;

export function parseMonitorLine(input: MonitorLineInput) {
  let line: unknown;

  // string ならそのまま
  if (typeof input === "string") {
    line = input;
  }
  // object なら中を見る
  else if (input && typeof input === "object") {
    const obj = input as any;
    line = obj.line ?? obj.txt;
  }

  // ★ ここが最重要：string 以外は即終了
  if (typeof line !== "string") {
    return null;
  }

  // ★ trim は「string と確定した後」にしか呼ばない
  const parts = line.trim().split(/\s+/);

  if (parts.length < 5) {
    return null;
  }

  return {
    timestamp: parts[0],
    owner: parts[1],
    spender: parts[2],
    token: parts[3],
    txid: parts[4],
  };
}
