export type TokenInfo = {
  symbol: string
  address: string
  balance: string
}

export type Row = {
  chain: string
  timestamp: string
  wallet: string
  delegation: string
  ethBalance: string
  tokenBalance: string
  tokenCount: number
  totalBalance: string
  tokens: TokenInfo[]
  risk: "LOW" | "HIGH"
}