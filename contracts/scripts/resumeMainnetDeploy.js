require('dotenv').config();

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { ethers } = require('ethers');

function artifact(p) {
  return JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', p), 'utf8'));
}

async function deploy(art, signer, args = [], label = 'contract') {
  const f = new ethers.ContractFactory(art.abi, art.bytecode, signer);
  const c = await f.deploy(...args);
  const tx = c.deploymentTransaction();
  console.log(`${label} deploy tx:`, tx.hash);
  await c.waitForDeployment();
  const addr = await c.getAddress();
  console.log(`${label}:`, addr);
  return c;
}

async function safeTx(label, fn) {
  try {
    const tx = await fn();
    console.log(`${label} tx:`, tx.hash);
    await tx.wait();
    console.log(`${label}: ok`);
  } catch (e) {
    console.log(`${label}: skip/fail ->`, e.shortMessage || e.message);
  }
}

async function main() {
  const rpc = process.env.MAINNET_RPC_URL;
  const pk = process.env.DEPLOY_KEY;
  if (!rpc || !pk) throw new Error('Missing MAINNET_RPC_URL or DEPLOY_KEY');

  const provider = new ethers.JsonRpcProvider(rpc);
  const wallet = new ethers.Wallet(pk, provider);
  console.log('resume with', wallet.address);

  const MockERC20 = artifact('artifacts/contracts/mocks/MockERC20.sol/MockERC20.json');
  const OracleArt = artifact('artifacts/contracts/oracle/PriceOracle.sol/PriceOracle.json');
  const PerpArt = artifact('artifacts/contracts/perpetual/PerpetualTrading.sol/PerpetualTrading.json');
  const LiqArt = artifact('artifacts/contracts/liquidation/LiquidationEngine.sol/LiquidationEngine.json');
  const RouterArt = artifact('artifacts/contracts/core/Router.sol/Router.json');
  const ClArt = artifact('artifacts/contracts/oracle/ChainlinkOracle.sol/ChainlinkOracle.json');
  const PoolAbi = artifact('artifacts/contracts/liquidity/LiquidityPool.sol/LiquidityPool.json').abi;
  const PlpAbi = artifact('artifacts/contracts/tokens/PLP.sol/PLP.json').abi;

  const tokenAddress = '0x6E4301ca777FEa039F8984Ad6f3edb2321c6e6e2';
  const plpAddress = '0xdD7Cd09EFF2d05b4F11209de0636aD176dd91Aa1';
  const poolAddress = '0x7744faC5Db0c112EC3f86F7F88dEc5e9949564cf';
  const oracleAddress = '0x2B6f3A9d1C8DcBE68459FE8ca605E1b3c9e0CA58';

  const token = new ethers.Contract(tokenAddress, MockERC20.abi, wallet);
  const plp = new ethers.Contract(plpAddress, PlpAbi, wallet);
  const pool = new ethers.Contract(poolAddress, PoolAbi, wallet);
  const oracle = new ethers.Contract(oracleAddress, OracleArt.abi, wallet);

  await safeTx('oracle.addUpdater', () => oracle.addUpdater(wallet.address));
  await safeTx('oracle.setPrice(tUSD=1)', () =>
    oracle.setPrice(ethers.encodeBytes32String('tUSD'), ethers.parseEther('1'))
  );

  const perp = await deploy(PerpArt, wallet, [oracleAddress, poolAddress], 'PerpetualTrading');
  const perpAddress = await perp.getAddress();

  const liquidation = await deploy(LiqArt, wallet, [perpAddress], 'LiquidationEngine');
  const liquidationAddress = await liquidation.getAddress();

  const router = await deploy(RouterArt, wallet, [perpAddress, poolAddress, oracleAddress], 'Router');
  const routerAddress = await router.getAddress();

  const chainlinkOracle = await deploy(ClArt, wallet, [], 'ChainlinkOracle');
  const chainlinkOracleAddress = await chainlinkOracle.getAddress();

  await safeTx('plp.setPool', () => plp.setPool(poolAddress));
  await safeTx('pool.setRouter', () => pool.setRouter(routerAddress));
  await safeTx('pool.setPerp', () => pool.setPerp(perpAddress));
  await safeTx('perp.setRouter', () => perp.setRouter(routerAddress));
  await safeTx('perp.setLiquidationEngine', () => perp.setLiquidationEngine(liquidationAddress));

  await safeTx('token.approve(pool,10000)', () => token.approve(poolAddress, ethers.parseEther('10000')));
  await safeTx('pool.lpDeposit(10000)', () => pool.lpDeposit(ethers.parseEther('10000')));

  const deploymentData = {
    CollateralToken: tokenAddress,
    PLP: plpAddress,
    LiquidityPool: poolAddress,
    PriceOracle: oracleAddress,
    ChainlinkOracle: chainlinkOracleAddress,
    PerpetualTrading: perpAddress,
    LiquidationEngine: liquidationAddress,
    Router: routerAddress,
  };

  const deploymentsDir = path.resolve(__dirname, '..', 'deployments');
  if (!fs.existsSync(deploymentsDir)) fs.mkdirSync(deploymentsDir, { recursive: true });
  fs.writeFileSync(path.join(deploymentsDir, 'mainnet.json'), JSON.stringify(deploymentData, null, 2));

  console.log('Running generateAddresses.js...');
  execSync('node scripts/generateAddresses.js', { stdio: 'inherit', cwd: path.resolve(__dirname, '..') });

  console.log('Running initPricesFromBinance.js...');
  execSync('npx hardhat run scripts/initPricesFromBinance.js --network mainnet', {
    stdio: 'inherit',
    cwd: path.resolve(__dirname, '..'),
  });

  console.log('Running mintUsers.js...');
  execSync('npx hardhat run scripts/mintUsers.js --network mainnet', {
    stdio: 'inherit',
    cwd: path.resolve(__dirname, '..'),
  });

  console.log('resume deploy finished');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
