# Blockchain Assignment 2 — Analyze Transactions on DIDLab  

## Goal  
Deploy a minimal ERC-20 token (**CampusCredit**) on Team 10’s DIDLab chain, generate **2 transfers** and **1 approval** with different gas tips, then analyze:  
- Nonce  
- Gas fields  
- Base/priority fees  
- Effective gas price  
- Total fee  
- Events/logs  

---

## Project Setup  
- Node.js v22 LTS  
- Hardhat v3 (ESM mode, Viem integration)  
- Installed dependencies:  
  ```bash
  npm install --save-dev hardhat @openzeppelin/contracts dotenv

Repo Structure

contracts/         # CampusCredit.sol (ERC-20 token)
scripts/           # deploy.ts, interact.ts, analyze.ts
screenshots/       # Terminal outputs (compile, deploy, interact, analyze)
hardhat.config.ts  # DIDLab network configuration
report.md          # Detailed write-up (deployment, tx analysis, fee comparison)
.gitignore         # Ignoring node_modules, env, cache, artifacts

Deployment

Contract: CampusCredit (CAMP)
Decimals: 18
Initial Supply: 1,000,000 CAMP
Compiler: Solidity 0.8.24
Deployment script: scripts/deploy.ts
Deployed contract address:0x0b306bf915c4d645ff596e518faf3f9669b97016

Transactions
Tx1 — Transfer 100 CAMP (low tip)
Priority fee: 1 gwei
Effective gas price: ~1.11 gwei
Event: Transfer(100 CAMP)

Tx2 — Transfer 50 CAMP (higher tip)
Priority fee: 3 gwei
Effective gas price: ~3.09 gwei
Event: Transfer(50 CAMP)

Tx3 — Approval of 25 CAMP
Priority fee: 2 gwei
Effective gas price: ~2.08 gwei
Event: Approval(25 CAMP)

Analysis

Tx1 landed first (block 17), followed by Tx2 (block 18).
Tx2 had the higher priority fee, so it paid more gas per unit.
Effective gas price = base fee + tip (per EIP-1559).
Events confirmed correct transfer/approval values.


Deliverables
contracts/CampusCredit.sol
scripts/deploy.ts
scripts/interact.ts
scripts/analyze.ts
report.md
screenshots/
