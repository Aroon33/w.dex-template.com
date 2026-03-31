# 注意点（よくハマる）

1. `to` は delegation 先コントラクトではなく `eoa.address`
2. `authorization.contractAddress` は既存デプロイ済みコントラクト
3. nonce 不一致は失敗要因（prepareAuthorization/signAuthorization推奨）
4. TX revert でも delegation 処理は巻き戻らない点に注意
