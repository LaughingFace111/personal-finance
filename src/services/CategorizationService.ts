import { MERCHANT_RULES } from './rules';

import type { StagingTransaction } from '../types/finance';

export class CategorizationService {
  static inferCategory(rawMerchant: string): Pick<StagingTransaction, 'inferredCategoryId' | 'confidence'> {
    const source = rawMerchant.trim().toLowerCase();

    for (const rule of MERCHANT_RULES) {
      const hitByKeyword = rule.keywords.some((keyword) => source.includes(keyword.toLowerCase()));
      const hitByRegex = rule.regex?.test(source) ?? false;
      if (hitByKeyword || hitByRegex) {
        return { inferredCategoryId: rule.categoryId, confidence: hitByRegex ? 'high' : 'medium' };
      }
    }

    return { inferredCategoryId: undefined, confidence: 'unknown' };
  }
}
