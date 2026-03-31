require('dotenv').config();

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { ethers } = require('ethers');

function artifact(p) {
  return JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', p), 'utf8'));
}

async function deploy(art, signer, args = []) {
  const f = new ethers.ContractFactory(art.abi, art.bytecode, signer);
  const c = await f.deploy(...args);
  await c.waitForDeployment();
  return c;
}

async function main() {
  const rpc = process.env.MAINNET_RPC_URL;
  const pk = process.env.DEPLOY_KEY;
  if (!rpc || !pk) throw new Error('Missing MAINNET_RPC_URL or DEPLOY_KEY');

  const provider = new ethers.JsonRpcProvider(rpc);
  const wallet = new ethers.Wallet(pk, provider);

  console.log('====================================');
  console.log('Deploying direct with:', wallet.address);
  console.log('Network:', (await provider.getNetwork()).name);
  console.log('====================================');

  let tokenAddress = process.env.COLLATERAL_TOKEN;
  let token;

  const MockERC20 = artifact('artifacts/contracts/mocks/MockERC20.sol/MockERC20.json');
  const PLPArt = artifact('artifacts/contracts/tokens/PLP.sol/PLP.json');
  const PoolArt = artifact('artifacts/contracts/liquidity/LiquidityPool.sol/LiquidityPool.json');
  const OracleArt = artifact('artifacts/contracts/oracle/PriceOracle.sol/PriceOracle.json');
  const PerpArt = artifact('artifacts/contracts/perpetual/PerpetualTrading.sol/PerpetualTrading.json');
  const LiqArt = artifact('artifacts/contracts/liquidation/LiquidationEngine.sol/LiquidationEngine.json');
  const RouterArt = artifact('artifacts/contracts/core/Router.sol/Router.json');
  const ClArt = artifact('artifacts/contracts/oracle/ChainlinkOracle.sol/ChainlinkOracle.json');

  if (tokenAddress) {
    token = new ethers.Contract(tokenAddress, MockERC20.abi, wallet);
    console.log('Using existing CollateralToken:', tokenAddress);
  } else {
    console.log('Deploying CollateralToken...');
    token = await deploy(MockERC20, wallet, ['Test USD', 'tUSD']);
    tokenAddress = await token.getAddress();
    console.log('CollateralToken:', tokenAddress);
  }

  await (await token.mint(wallet.address, ethers.parseEther('50000'))).wait();
  console.log('Initial token mint completed');

  const plp = await deploy(PLPArt, wallet, ['Perp LP Token', 'PLP']);
  const plpAddress = await plp.getAddress();
  console.log('PLP:', plpAddress);

  const pool = await deploy(PoolArt, wallet, [tokenAddress, plpAddress]);
  const poolAddress = await pool.getAddress();
  console.log('LiquidityPool:', poolAddress);

  await (await plp.setPool(poolAddress)).wait();

  const oracle = await deploy(OracleArt, wallet, []);
  const oracleAddress = await oracle.getAddress();
  console.log('PriceOracle:', oracleAddress);

  await (await oracle.addUpdater(wallet.address)).wait();
  await (await oracle.setPrice(ethers.encodeBytes32String('tUSD'), ethers.parseEther('1'))).wait();

  const perp = await deploy(PerpArt, wallet, [oracleAddress, poolAddress]);
  const perpAddress = await perp.getAddress();
  console.log('PerpetualTrading:', perpAddress);

  const liquidation = await deploy(LiqArt, wallet, [perpAddress]);
  const liquidationAddress = await liquidation.getAddress();
  console.log('LiquidationEngine:', liquidationAddress);

  const router = await deploy(RouterArt, wallet, [perpAddress, poolAddress, oracleAddress]);
  const routerAddress = await router.getAddress();
  console.log('Router:', routerAddress);

  const chainlinkOracle = await deploy(ClArt, wallet, []);
  const chainlinkOracleAddress = await chainlinkOracle.getAddress();
  console.log('ChainlinkOracle:', chainlinkOracleAddress);

  await (await pool.setRouter(routerAddress)).wait();
  await (await pool.setPerp(perpAddress)).wait();
  await (await perp.setRouter(routerAddress)).wait();
  await (await perp.setLiquidationEngine(liquidationAddress)).wait();

  await (await token.approve(poolAddress, ethers.parseEther('10000'))).wait();
  await (await pool.lpDeposit(ethers.parseEther('10000'))).wait();
  console.log('Initial LP liquidity deposited');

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

  console.log('DEPLOY FINISHED');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
