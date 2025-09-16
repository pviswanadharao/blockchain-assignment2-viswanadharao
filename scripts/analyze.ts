import { artifacts } from "hardhat";
import { createPublicClient, http, decodeEventLog } from "viem";

const RPC_URL = process.env.RPC_URL!;
const CHAIN_ID = Number(process.env.CHAIN_ID!);

// Paste your tx hashes here
const HASHES = {
  tx1: "0xbf9db2d717c80076fbd5a4cbdf61fc8ac0421d2a7690766493a91eb2e242ca0c",
  tx2: "0xfb149825b2ce77919847224b9f0ef644989328fc75c032e077c6aa73e1d140f4",
  tx3: "0xe14dd13747891539848df2f6ed14210f5140cfa081866275a1f17ef057bf96aa",
};

async function analyze(hash: `0x${string}`, abi: any) {
  const chain = {
    id: CHAIN_ID,
    name: `didlab-${CHAIN_ID}`,
    nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
    rpcUrls: { default: { http: [RPC_URL] } },
  };

  const pc = createPublicClient({ chain, transport: http(RPC_URL) });

  const tx = await pc.getTransaction({ hash });
  const rcpt = await pc.getTransactionReceipt({ hash });
  const block = await pc.getBlock({ blockNumber: rcpt.blockNumber });

  const baseFee = block.baseFeePerGas ?? 0n;
  const gasUsed = rcpt.gasUsed ?? 0n;
  const effective = rcpt.effectiveGasPrice ?? tx.gasPrice ?? 0n;
  const totalFee = gasUsed * effective;

  console.log(`\n=== ${hash} ===`);
  console.log("Status:", rcpt.status === "success" ? "Success" : "Fail");
  console.log("Block:", rcpt.blockNumber.toString());
  console.log("Timestamp (UTC):", new Date(Number(block.timestamp) * 1000).toISOString());
  console.log("From:", tx.from);
  console.log("To:", tx.to);
  console.log("Nonce:", tx.nonce.toString());
  console.log("Gas limit:", tx.gas.toString());
  console.log("Gas used:", gasUsed.toString());
  console.log("Base fee per gas:", baseFee.toString());
  console.log("Max fee per gas:", (tx.maxFeePerGas ?? 0n).toString());
  console.log("Max priority fee per gas:", (tx.maxPriorityFeePerGas ?? 0n).toString());
  console.log("Effective gas price:", effective.toString());
  console.log("Total fee (wei):", totalFee.toString());

  for (const log of rcpt.logs) {
    try {
      const parsed = decodeEventLog({ abi, data: log.data, topics: log.topics });
      console.log("Event:", parsed.eventName, parsed.args);
    } catch {
      // ignore unrelated logs
    }
  }
}

async function main() {
  const { abi } = await artifacts.readArtifact("CampusCredit");

  await analyze(HASHES.tx1 as `0x${string}`, abi);
  await analyze(HASHES.tx2 as `0x${string}`, abi);
  await analyze(HASHES.tx3 as `0x${string}`, abi);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
