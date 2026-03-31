import { getTronWeb } from "../provider";

type Params = {
  token: string;
  owner: string;
  spender: string;
};

export async function readTronAllowance(params: Params) {
  const tron = getTronWeb();

  const contract = await tron.contract().at(params.token);

  const raw = await contract
    .allowance(params.owner, params.spender)
    .call();

  const decimals = await contract.decimals().call();

  return {
    raw: BigInt(raw.toString()),
    decimals: Number(decimals),
  };
}
