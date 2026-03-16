# AuraForge Smart Contracts

This directory contains the Soroban (Rust) smart contracts for the AuraForge platform.

## Planned Contracts

### `commission/`
Manages the commission lifecycle:
- Create, accept, and complete commission requests
- Milestone-based delivery tracking
- Integration with the escrow contract for payment protection

### `subscription/`
Handles creator subscription tiers:
- Create and manage subscription tiers
- Process recurring payments in XLM
- Manage subscriber access and benefits

### `escrow/`
Secure fund holding for commissions:
- Lock client funds at commission creation
- Release funds upon milestone approval
- Handle disputes and refunds

## Getting Started

1. Install Rust and the Stellar CLI
2. Run `stellar scaffold build` to compile all contracts
3. Deploy with `stellar registry publish` and `stellar registry deploy`

See the [Scaffold Stellar docs](https://scaffoldstellar.com/docs) for detailed instructions.
