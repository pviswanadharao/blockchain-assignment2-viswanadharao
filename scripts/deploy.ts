// scripts/deploy.ts
import { artifacts } from "hardhat";
import {
  createWalletClient,
  createPublicClient,
  http,
  parseUnits,
} from "viem";
import { privateKeyToAccount } from "viem/accounts";

// Load environment variables
const RPC_URL = process.env.RPC_URL!;
const CHAIN_ID = Number(process.env.CHAIN_ID!);
const PRIVATE_KEY = process.env.PRIVATE_KEY!;

async function main() {
  if (!RPC_URL || !CHAIN_ID || !PRIVATE_KEY) {
    throw new Error("Missing env RPC_URL / CHAIN_ID / PRIVATE_KEY");
  }

  // Load ABI + bytecode compiled by Hardhat
  const { abi, bytecode } = await artifacts.readArtifact("CampusCredit");

  // Define chain
  const chain = {
    id: CHAIN_ID,
    name: `didlab-${CHAIN_ID}`,
    nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
    rpcUrls: { default: { http: [RPC_URL] } },
  };

  // Create account + clients
  const account = privateKeyToAccount(PRIVATE_KEY);
  const wallet = createWalletClient({ account, chain, transport: http(RPC_URL) });
  const publicClient = createPublicClient({ chain, transport: http(RPC_URL) });

  // Initial supply: 1,000,000 CAMP with 18 decimals
  const initialSupply = parseUnits("1000000", 18);

  // Deploy contract
  const hash = await wallet.deployContract({
    abi,
    bytecode,
    args: [initialSupply],
  });
  console.log("Deploy transaction hash:", hash);

  // Wait for deployment
  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  const address = receipt.contractAddress!;
  console.log("✅ CampusCredit deployed at:", address);
  console.log("👤 Deployer:", account.address);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
