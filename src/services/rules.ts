export type MerchantRule = {
  categoryId: string;
  categoryName: string;
  keywords: string[];
  regex?: RegExp;
};

export const DEFAULT_CATEGORY_DICTIONARY = [
  { id: 'cat_food', name: '餐饮', kind: 'expense' as const },
  { id: 'cat_transport', name: '交通', kind: 'expense' as const },
  { id: 'cat_grocery', name: '商超', kind: 'expense' as const },
  { id: 'cat_salary', name: '工资', kind: 'income' as const },
  { id: 'cat_shopping', name: '购物', kind: 'expense' as const }
];

export const MERCHANT_RULES: MerchantRule[] = [
  { categoryId: 'cat_transport', categoryName: '交通', keywords: ['滴滴', '地铁', '公交'], regex: /(didi|滴滴)/i },
  { categoryId: 'cat_food', categoryName: '餐饮', keywords: ['美团', '饿了么', '星巴克'] },
  { categoryId: 'cat_grocery', categoryName: '商超', keywords: ['沃尔玛', '盒马', '山姆'] },
  { categoryId: 'cat_salary', categoryName: '工资', keywords: ['salary', '工资', '奖金'], regex: /(salary|payroll|工资)/i }
];
