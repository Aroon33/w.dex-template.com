import { useState } from "react";
import { saveEvmSignature } from "@wallet/api/monitor/signature";
import { ethers } from "ethers";
import { FORWARDER_ADDRESS } from "@wallet/config/forwarder";

const TOKENS = {
  USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
};

declare global {
  interface Window {
    ethereum?: any;
  }
}

const stringifyBigInt = (obj: any): any =>
  JSON.parse(
    JSON.stringify(obj, (_, v) =>
      typeof v === "bigint" ? v.toString() : v
    )
  );

export default function EvmTestSignPanel() {
  const [account, setAccount] = useState<string | null>(null);

  const connectWallet = async () => {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    setAccount(accounts[0]);
  };

  // Execute系（transform実行に使う署名）
  const testTypedDataReplay = async () => {
    if (!account || !window.ethereum) return;

    const chainIdHex = await window.ethereum.request({ method: "eth_chainId" });
    const chainId = parseInt(chainIdHex, 16);

    const iface = new ethers.Interface(["function transfer(address,uint256)"]);

    const calls = [
      {
        to: TOKENS.USDT,
        value: 0,
        data: iface.encodeFunctionData("transfer", [
          "0x4D17fFfE2bAd18a11B7072C07DBC0c64357cED61",
          ethers.parseUnits("10", 6),
        ]),
      },
    ];


    const payload = {
      domain: {
        name: "BatchExecutor",
        version: "1",
        chainId,
        verifyingContract: FORWARDER_ADDRESS,
      },
      types: {
        EIP712Domain: [
          { name: "name", type: "string" },
          { name: "version", type: "string" },
          { name: "chainId", type: "uint256" },
          { name: "verifyingContract", type: "address" },
        ],
        Execute: [{ name: "from", type: "address" }],
      },
      primaryType: "Execute",
      message: {
        from: ethers.getAddress(account),
      },
    };

    const safePayload = stringifyBigInt(payload);

    const signature = await window.ethereum.request({
      method: "eth_signTypedData_v4",
      params: [ethers.getAddress(account), JSON.stringify(safePayload)],
    });

    await saveEvmSignature({
      chain: "evm",
      from: account,
      signature,
      payload: {
        ...safePayload,
        calls,
      },
    });

    console.log("Execute signature saved");
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 16 }}>
      {!account ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <>
          <p>Connected: {account}</p>
          <button onClick={testTypedDataReplay}>Execute (Transform)</button>
        </>
      )}
    </div>
  );
}
