# AuraForge Contract Packages

This directory is used by Scaffold Stellar to store auto-generated TypeScript
client packages for each deployed smart contract.

After deploying your contracts, run:

```bash
stellar scaffold build
```

This will generate TypeScript clients in this directory that can be imported
in the frontend code at `src/contracts/`.

## Expected Packages

- `commission-client/` — TypeScript client for the Commission contract
- `subscription-client/` — TypeScript client for the Subscription contract
- `escrow-client/` — TypeScript client for the Escrow contract
