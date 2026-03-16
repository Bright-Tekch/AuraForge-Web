/**
 * AuraForge — Contract Interaction Layer
 * 
 * This module provides client wrappers for interacting with AuraForge's
 * Soroban smart contracts on the Stellar blockchain.
 * 
 * In production, the auto-generated TypeScript clients from `packages/`
 * would be imported here. The contracts below define the interface
 * that the frontend expects.
 * 
 * Smart Contracts:
 * 1. Commission Contract — Manages commission requests, milestones, and escrow
 * 2. Subscription Contract — Handles recurring subscriptions and tier management
 * 3. Escrow Contract — Holds and releases funds based on commission approval
 */

// ============================================================
// Types
// ============================================================

export interface Commission {
  id: string;
  creator: string;
  client: string;
  title: string;
  description: string;
  category: string;
  budget: bigint;       // in stroops (1 XLM = 10^7 stroops)
  deadline: number;     // Unix timestamp
  status: CommissionStatus;
  milestones: Milestone[];
}

export const CommissionStatus = {
  Pending: 'Pending',
  Accepted: 'Accepted',
  InProgress: 'InProgress',
  Review: 'Review',
  Completed: 'Completed',
  Cancelled: 'Cancelled',
  Disputed: 'Disputed',
} as const;

export type CommissionStatus = typeof CommissionStatus[keyof typeof CommissionStatus];

export interface Milestone {
  id: number;
  description: string;
  percentage: number;   // percentage of total budget
  status: 'pending' | 'submitted' | 'approved' | 'revision';
}

export interface Subscription {
  id: string;
  subscriber: string;
  creator: string;
  tierId: string;
  amount: bigint;       // in stroops
  startDate: number;
  nextBillingDate: number;
  active: boolean;
}

export interface SubscriptionTier {
  id: string;
  creator: string;
  name: string;
  price: bigint;        // in stroops per period
  period: number;       // billing period in seconds
  features: string[];
  maxSubscribers: number;
  currentSubscribers: number;
}

// ============================================================
// Commission Contract Client
// ============================================================

/**
 * Client for the AuraForge Commission smart contract.
 * 
 * In production, replace this with the auto-generated client:
 * import { CommissionClient } from '../packages/commission-client';
 */
export class CommissionContractClient {
  private contractId: string;

  constructor(contractId: string) {
    this.contractId = contractId;
  }

  /**
   * Create a new commission request
   */
  async createCommission(params: {
    creator: string;
    title: string;
    description: string;
    category: string;
    budget: bigint;
    deadline: number;
  }): Promise<string> {
    // TODO: Build and submit Soroban transaction
    // const tx = new TransactionBuilder(...)
    //   .addOperation(contract.call('create_commission', ...params))
    //   .build();
    console.log(`[CommissionContract] Creating commission on ${this.contractId}:`, params);
    return 'mock-commission-id';
  }

  /**
   * Accept a commission (creator action)
   */
  async acceptCommission(commissionId: string): Promise<void> {
    console.log(`[CommissionContract] Accepting commission: ${commissionId}`);
  }

  /**
   * Submit milestone for review
   */
  async submitMilestone(commissionId: string, milestoneId: number): Promise<void> {
    console.log(`[CommissionContract] Submitting milestone ${milestoneId} for ${commissionId}`);
  }

  /**
   * Approve milestone and release escrowed funds
   */
  async approveMilestone(commissionId: string, milestoneId: number): Promise<void> {
    console.log(`[CommissionContract] Approving milestone ${milestoneId} for ${commissionId}`);
  }

  /**
   * Get commission details
   */
  async getCommission(commissionId: string): Promise<Commission | null> {
    console.log(`[CommissionContract] Fetching commission: ${commissionId}`);
    return null;
  }
}

// ============================================================
// Subscription Contract Client
// ============================================================

/**
 * Client for the AuraForge Subscription smart contract.
 * 
 * In production, replace this with the auto-generated client:
 * import { SubscriptionClient } from '../packages/subscription-client';
 */
export class SubscriptionContractClient {
  private contractId: string;

  constructor(contractId: string) {
    this.contractId = contractId;
  }

  /**
   * Subscribe to a creator's tier
   */
  async subscribe(creatorAddress: string, tierId: string): Promise<string> {
    console.log(`[SubscriptionContract] Subscribing to ${creatorAddress} tier ${tierId}`);
    return 'mock-subscription-id';
  }

  /**
   * Cancel an active subscription
   */
  async cancelSubscription(subscriptionId: string): Promise<void> {
    console.log(`[SubscriptionContract] Cancelling subscription: ${subscriptionId}`);
  }

  /**
   * Create a subscription tier (creator action)
   */
  async createTier(params: {
    name: string;
    price: bigint;
    period: number;
    features: string[];
    maxSubscribers: number;
  }): Promise<string> {
    console.log(`[SubscriptionContract] Creating tier on ${this.contractId}:`, params);
    return 'mock-tier-id';
  }

  /**
   * Get active subscriptions for a user
   */
  async getSubscriptions(userAddress: string): Promise<Subscription[]> {
    console.log(`[SubscriptionContract] Fetching subscriptions for: ${userAddress}`);
    return [];
  }
}

// ============================================================
// Contract Addresses (configure per environment)
// ============================================================

export const CONTRACT_ADDRESSES = {
  commission: import.meta.env.VITE_COMMISSION_CONTRACT_ID || '',
  subscription: import.meta.env.VITE_SUBSCRIPTION_CONTRACT_ID || '',
  escrow: import.meta.env.VITE_ESCROW_CONTRACT_ID || '',
};

// ============================================================
// Initialized Clients
// ============================================================

export const commissionClient = new CommissionContractClient(CONTRACT_ADDRESSES.commission);
export const subscriptionClient = new SubscriptionContractClient(CONTRACT_ADDRESSES.subscription);
