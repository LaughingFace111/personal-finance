import Papa from 'papaparse';

import { CategorizationService } from './CategorizationService';
import { yuanToCents } from '../utils/money';

import type { StagingTransaction } from '../types/finance';

type CSVRow = {
  merchant: string;
  amount: string;
  occurredAt: string;
  memo?: string;
};

export const parseBillCsv = async (fileContent: string): Promise<StagingTransaction[]> => {
  const parsed = Papa.parse<CSVRow>(fileContent, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim()
  });

  if (parsed.errors.length) {
    throw new Error(parsed.errors[0]?.message ?? 'CSV 解析失败');
  }

  return parsed.data.map((row, idx) => {
    const match = CategorizationService.inferCategory(row.merchant ?? '');
    return {
      id: `staging-${idx}-${Date.now()}`,
      merchant: row.merchant,
      memo: row.memo,
      amountCents: yuanToCents(row.amount),
      occurredAt: new Date(row.occurredAt).toISOString(),
      inferredCategoryId: match.inferredCategoryId,
      confidence: match.confidence
    };
  });
};
