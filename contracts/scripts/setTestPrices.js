const hre = require('hardhat');

async function main() {
  const oracle = '0xdD7Cd09EFF2d05b4F11209de0636aD176dd91Aa1';
  const c = await hre.ethers.getContractAt('PriceOracle', oracle);

  const updates = { ETH: '2200', SOL: '91', ADA: '0.29' };

  for (const [s, p] of Object.entries(updates)) {
    const tx = await c.setPrice(
      hre.ethers.encodeBytes32String(s),
      hre.ethers.parseUnits(p, 18)
    );
    await tx.wait();
    console.log('set', s, p, tx.hash);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
