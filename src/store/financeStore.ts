import Decimal from 'decimal.js';
import { create } from 'zustand';

import { addCents } from '../utils/money';

type InstallmentItem = {
  installmentNo: number;
  principalCents: number;
  feeCents: number;
};

type FinanceState = {
  totalAssetsCents: number;
  totalLiabilitiesCents: number;
  netWorthCents: number;
  latestInstallmentPlan: InstallmentItem[];
  recomputeNetWorth: (assets: number[], liabilities: number[]) => void;
  buildInstallmentPlan: (
    totalAmountCents: number,
    totalFeeCents: number,
    periods: number
  ) => InstallmentItem[];
};

export const useFinanceStore = create<FinanceState>((set) => ({
  totalAssetsCents: 0,
  totalLiabilitiesCents: 0,
  netWorthCents: 0,
  latestInstallmentPlan: [],
  recomputeNetWorth: (assets, liabilities) => {
    const totalAssetsCents = addCents(...assets);
    const totalLiabilitiesCents = addCents(...liabilities);
    set({
      totalAssetsCents,
      totalLiabilitiesCents,
      netWorthCents: new Decimal(totalAssetsCents).minus(totalLiabilitiesCents).toNumber()
    });
  },
  buildInstallmentPlan: (totalAmountCents, totalFeeCents, periods) => {
    const basePrincipal = new Decimal(totalAmountCents).div(periods).floor();
    const baseFee = new Decimal(totalFeeCents).div(periods).floor();

    const rows: InstallmentItem[] = [];
    let principalAllocated = new Decimal(0);
    let feeAllocated = new Decimal(0);

    for (let i = 1; i <= periods; i += 1) {
      const isLast = i === periods;
      const principalCents = isLast
        ? new Decimal(totalAmountCents).minus(principalAllocated).toNumber()
        : basePrincipal.toNumber();
      const feeCents = isLast
        ? new Decimal(totalFeeCents).minus(feeAllocated).toNumber()
        : baseFee.toNumber();

      rows.push({ installmentNo: i, principalCents, feeCents });
      principalAllocated = principalAllocated.plus(principalCents);
      feeAllocated = feeAllocated.plus(feeCents);
    }

    set({ latestInstallmentPlan: rows });
    return rows;
  }
}));
