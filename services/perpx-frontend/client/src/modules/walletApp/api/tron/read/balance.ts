import { getTronWeb } from "../provider";

type Params = {
  token: string;   // TRC20 address
  owner: string;   // Txxxx...
};

export async function readTronBalance(params: Params) {
  const tron = getTronWeb();

  const contract = await tron.contract().at(params.token);

  const raw = await contract.balanceOf(params.owner).call();
  const decimals = await contract.decimals().call();

  return {
    raw: BigInt(raw.toString()),
    decimals: Number(decimals),
  };
}
