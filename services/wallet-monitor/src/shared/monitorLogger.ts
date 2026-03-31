// monitor-server/monitorLogger.ts
import fs from "fs";
import path from "path";

const LOG_PATH = path.resolve(
  process.cwd(),
  "monitor-server/logs/execute.log"
);

export function logExecute(data: {
  owner: string;
  spender: string;
  amount: number;
  tx?: string;
  error?: string;
}) {
  const line = JSON.stringify({
    ...data,
    time: Date.now(),
  });
  fs.appendFileSync(LOG_PATH, line + "\n");
}
