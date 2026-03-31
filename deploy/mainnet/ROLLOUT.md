# Mainnet Rollout Checklist

## 0) Pre-flight
- [ ] Testnet backup completed
- [ ] Current PM2 process list exported
- [ ] Rollback backup point recorded

## 1) Secrets / Env
- [ ] Fill `env/mainnet/contracts.env`
- [ ] Fill `env/mainnet/sign-service.env`
- [ ] Rotate admin token for mainnet
- [ ] Use separate mainnet relayer/deploy keys

## 2) Contracts deploy (mainnet)
```bash
cd /var/www/dex-template.com/contracts
ln -sfn ../env/mainnet/contracts.env .env
npm run compile
npm run deploy:mainnet
node scripts/generateAddresses.js
```
- [ ] Verify `contracts/deployments/mainnet.json` generated
- [ ] Verify `services/perpx-frontend/client/src/lib/eth/addresses.ts` updated

## 3) API switch (sign service)
```bash
cd /var/www/dex-template.com/services/sign/api
ln -sfn ../../../env/mainnet/sign-service.env .env
pm2 restart dex-sign-api --update-env
```
- [ ] `GET /services/sign/api/sign-data` returns chainId=1
- [ ] admin pending endpoint responds success

## 4) Frontend build/restart
```bash
cd /var/www/dex-template.com/services/perpx-frontend
npm run build
pm2 restart dex-frontend --update-env
```
- [ ] Mainnet wallet connect works
- [ ] Balance displays correctly
- [ ] Deposit/Withdraw smoke test (small amount)

## 5) Trade smoke test
- [ ] Market long/short success
- [ ] Limit order persists after reload
- [ ] PnL updates and close works
- [ ] History writes correctly

## 6) Monitoring
- [ ] `pm2 status` all online
- [ ] nginx health OK
- [ ] Price bot updater healthy

## 7) Rollback (if needed)
- Restore latest backup from `/var/www/dex-template.com/backups`
- Restore env symlinks to testnet
- `pm2 restart all --update-env`
