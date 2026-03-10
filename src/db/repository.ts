import { getDb } from './client';
import { useFinanceStore } from '../store/financeStore';

import type { Installment, TransactionRecord } from '../types/finance';

export type CreateInstallmentPurchaseInput = {
  transaction: TransactionRecord;
  installments: Installment[];
  accountId: string;
  decreaseAvailableCreditCents: number;
};

export const createInstallmentPurchase = async (
  input: CreateInstallmentPurchaseInput
): Promise<void> => {
  const db = await getDb();

  await db.withTransactionAsync(async () => {
    await db.runAsync(
      `INSERT INTO transactions (id, account_id, category_id, type, amount_cents, fee_cents, note, merchant_name, transacted_at, installment_count, installment_plan_id, source, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        input.transaction.id,
        input.transaction.accountId,
        input.transaction.categoryId ?? null,
        input.transaction.type,
        input.transaction.amountCents,
        input.transaction.feeCents,
        input.transaction.note ?? null,
        input.transaction.merchantName ?? null,
        input.transaction.transactedAt,
        input.transaction.installmentCount ?? null,
        input.transaction.installmentPlanId ?? null,
        input.transaction.source,
        input.transaction.createdAt,
        input.transaction.updatedAt
      ]
    );

    for (const row of input.installments) {
      await db.runAsync(
        `INSERT INTO installments (id, plan_id, parent_transaction_id, installment_no, principal_cents, fee_cents, due_at, paid, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          row.id,
          row.planId,
          row.parentTransactionId,
          row.installmentNo,
          row.principalCents,
          row.feeCents,
          row.dueAt,
          row.paid,
          row.createdAt,
          row.updatedAt
        ]
      );
    }

    await db.runAsync(
      `UPDATE accounts
       SET available_credit_cents = available_credit_cents - ?, updated_at = ?
       WHERE id = ?`,
      [input.decreaseAvailableCreditCents, new Date().toISOString(), input.accountId]
    );
  });
};

export const batchInsertImportedTransactions = async (rows: TransactionRecord[]): Promise<void> => {
  if (!rows.length) return;

  const db = await getDb();
  await db.withTransactionAsync(async () => {
    for (const row of rows) {
      await db.runAsync(
        `INSERT INTO transactions (id, account_id, category_id, type, amount_cents, fee_cents, note, merchant_name, transacted_at, source, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          row.id,
          row.accountId,
          row.categoryId ?? null,
          row.type,
          row.amountCents,
          row.feeCents,
          row.note ?? null,
          row.merchantName ?? null,
          row.transactedAt,
          row.source,
          row.createdAt,
          row.updatedAt
        ]
      );
    }
  });

  const store = useFinanceStore.getState();
  store.recomputeNetWorth([], []);
};
