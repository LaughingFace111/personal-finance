export type UUID = string;

export type AccountType = 'cash' | 'debit' | 'credit' | 'investment';

export interface Account {
  id: UUID;
  name: string;
  type: AccountType;
  currency: string;
  balanceCents: number;
  creditLimitCents?: number;
  availableCreditCents?: number;
  billingDay?: number;
  repaymentDay?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: UUID;
  name: string;
  kind: 'expense' | 'income' | 'transfer';
  color: string;
  icon?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TransactionRecord {
  id: UUID;
  accountId: UUID;
  categoryId?: UUID;
  type: 'expense' | 'income' | 'transfer';
  amountCents: number;
  feeCents: number;
  note?: string;
  merchantName?: string;
  transactedAt: string;
  installmentCount?: number;
  installmentPlanId?: UUID;
  source: 'manual' | 'import';
  createdAt: string;
  updatedAt: string;
}

export interface Installment {
  id: UUID;
  planId: UUID;
  parentTransactionId: UUID;
  installmentNo: number;
  principalCents: number;
  feeCents: number;
  dueAt: string;
  paid: 0 | 1;
  createdAt: string;
  updatedAt: string;
}

export interface StagingTransaction {
  id: UUID;
  merchant: string;
  memo?: string;
  amountCents: number;
  occurredAt: string;
  inferredCategoryId?: UUID;
  confidence: 'high' | 'medium' | 'unknown';
}
