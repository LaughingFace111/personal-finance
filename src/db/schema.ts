export const schemaStatements = [
  `PRAGMA foreign_keys = ON;`,
  `CREATE TABLE IF NOT EXISTS accounts (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      currency TEXT NOT NULL DEFAULT 'CNY',
      balance_cents INTEGER NOT NULL DEFAULT 0,
      credit_limit_cents INTEGER,
      available_credit_cents INTEGER,
      billing_day INTEGER,
      repayment_day INTEGER,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      kind TEXT NOT NULL,
      color TEXT NOT NULL,
      icon TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY NOT NULL,
      account_id TEXT NOT NULL,
      category_id TEXT,
      type TEXT NOT NULL,
      amount_cents INTEGER NOT NULL,
      fee_cents INTEGER NOT NULL DEFAULT 0,
      note TEXT,
      merchant_name TEXT,
      transacted_at TEXT NOT NULL,
      installment_count INTEGER,
      installment_plan_id TEXT,
      source TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY(account_id) REFERENCES accounts(id),
      FOREIGN KEY(category_id) REFERENCES categories(id)
  );`,
  `CREATE TABLE IF NOT EXISTS installments (
      id TEXT PRIMARY KEY NOT NULL,
      plan_id TEXT NOT NULL,
      parent_transaction_id TEXT NOT NULL,
      installment_no INTEGER NOT NULL,
      principal_cents INTEGER NOT NULL,
      fee_cents INTEGER NOT NULL,
      due_at TEXT NOT NULL,
      paid INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY(parent_transaction_id) REFERENCES transactions(id)
  );`,
  `CREATE INDEX IF NOT EXISTS idx_transactions_account_time ON transactions(account_id, transacted_at DESC);`,
  `CREATE INDEX IF NOT EXISTS idx_installments_plan ON installments(plan_id, installment_no);`
] as const;
