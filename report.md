Part A — Deployment

Contract Address: 0x0b306bf915c4d645ff596e518faf3f9669b97016

Symbol: CAMP

Decimals: 18

Initial Supply (raw): 1000000000000000000000000

Initial Supply (human): 1,000,000 CAMP

Compiler version: 0.8.24

Scripts used: scripts/deploy.ts

Part B — Transaction Details

Tx1 (transfer 100 CAMP, low tip)

Status: Success

Block: 17

Timestamp: 2025-09-16T02:51:54.000Z

From: 0xf39f...92266 (EOA)

To: 0x0b30...7016 (Contract)

Nonce: 16

Gas Limit: 29976 | Gas Used: 26926

Base Fee: 110531409 wei

Max Fee: 20 gwei

Max Priority Fee: 1 gwei

Effective Gas Price: 1.11 gwei

Total Fee: 29902168718734 wei (~0.0000299 ETH)

Event: Transfer (100 CAMP)

Tx2 (transfer 50 CAMP, higher tip)

Status: Success

Block: 18

Timestamp: 2025-09-16T02:51:55.000Z

From: same

To: same

Nonce: 17

Gas Limit: 29976 | Gas Used: 26926

Base Fee: 96739785 wei

Max Fee: 22 gwei

Max Priority Fee: 3 gwei

Effective Gas Price: 3.09 gwei

Total Fee: 83382815450910 wei (~0.0000833 ETH)

Event: Transfer (50 CAMP)

Tx3 (approval 25 CAMP)

Status: Success

Block: 19

Timestamp: 2025-09-16T02:51:56.000Z

From: same

To: same

Nonce: 18

Gas Limit: 46379 | Gas Used: 46379

Base Fee: 84669019 wei

Max Fee: 21 gwei

Max Priority Fee: 2 gwei

Effective Gas Price: 2.08 gwei

Total Fee: 96684864432201 wei (~0.0000966 ETH)

Event: Approval (25 CAMP)

Part C — Fee Comparison (Tx1 vs Tx2)

Which landed first?
Tx1 → block 17, then Tx2 → block 18.

Which had higher effective gas price?
Tx2 (3.09 gwei) > Tx1 (1.11 gwei).

Which had higher priority tip?
Tx2 (3 gwei) > Tx1 (1 gwei).

Explanation (EIP-1559):
Each transaction pays effective gas price = base fee + priority tip.

Base fee is set by the block (burned).

Priority tip incentivizes miners/validators to include your tx faster.
That’s why Tx2, with a higher tip, landed right after Tx1.

Part D — Decimals & Conversion

Raw value from event log (Tx1):
100000000000000000000

Human readable (divide by 1e18):
100 CAMP
