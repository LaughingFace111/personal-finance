import Decimal from 'decimal.js';

Decimal.set({ precision: 28, rounding: Decimal.ROUND_HALF_UP });

export const yuanToCents = (value: string | number): number =>
  new Decimal(value).mul(100).toDecimalPlaces(0, Decimal.ROUND_HALF_UP).toNumber();

export const centsToYuan = (cents: number): string =>
  new Decimal(cents).div(100).toFixed(2);

export const addCents = (...values: number[]): number =>
  values.reduce((acc, v) => new Decimal(acc).plus(v).toNumber(), 0);

export const subCents = (left: number, right: number): number =>
  new Decimal(left).minus(right).toNumber();
