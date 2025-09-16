import "dotenv/config";

const RPC_URL = process.env.RPC_URL!;
const CHAIN_ID = Number(process.env.CHAIN_ID || "0");

export default {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: { enabled: true, runs: 200 },
    },
  },
  networks: {
    // Your Team 10 DIDLab chain
    didlab: {
      url: RPC_URL,
      chainId: CHAIN_ID,
      type: "http", // required for remote RPC
    },
    // Local Hardhat fallback
    hardhat: {
      type: "edr-simulated", // required in Hardhat v3
      initialBaseFeePerGas: 1_000_000_000, // 1 gwei
    },
  },
};

