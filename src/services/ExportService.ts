import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

import { getDb } from '../db/client';
import { centsToYuan } from '../utils/money';

export const exportTransactionsAsCsv = async (): Promise<void> => {
  const db = await getDb();
  const rows = await db.getAllAsync<{
    merchant_name: string | null;
    amount_cents: number;
    transacted_at: string;
    category_id: string | null;
  }>(`SELECT merchant_name, amount_cents, transacted_at, category_id FROM transactions ORDER BY transacted_at DESC`);

  const header = 'merchant,amount,transactedAt,categoryId';
  const lines = rows.map(
    (row) => `${row.merchant_name ?? ''},${centsToYuan(row.amount_cents)},${row.transacted_at},${row.category_id ?? ''}`
  );

  const fileUri = `${FileSystem.cacheDirectory}finance-export-${Date.now()}.csv`;
  await FileSystem.writeAsStringAsync(fileUri, [header, ...lines].join('\n'), {
    encoding: FileSystem.EncodingType.UTF8
  });

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(fileUri, { mimeType: 'text/csv', dialogTitle: '导出账本备份' });
  }
};
