# EIP-7702 authorization memo

EIP-7702 仕様上、authorization tuple は以下:
- chain_id
- address
- nonce
- y_parity
- r
- s

署名対象メッセージ:
`keccak(MAGIC || rlp([chain_id, address, nonce]))`

- MAGIC: `0x05`

概念モデル:

```ts
type AuthorizationUnsigned = {
  chainId: number
  contractAddress: `0x${string}`
  nonce: bigint
}

type AuthorizationSigned = AuthorizationUnsigned & {
  yParity: number
  r: `0x${string}`
  s: `0x${string}`
}
```

通常は viem の API で実装し、手動RLPは不要。
利用可能な関連API例:
- `signAuthorization(...)`
- `prepareAuthorization(...)`
- `hashAuthorization(...)`
- `recoverAuthorizationAddress(...)`
- `verifyAuthorization(...)`
