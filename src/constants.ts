import { Category } from "./types";

export const CURRENCIES = [
  { code: 'USD', symbol: '$' },
  { code: 'EUR', symbol: '€' },
  { code: 'GBP', symbol: '£' },
  { code: 'JPY', symbol: '¥' },
  { code: 'IDR', symbol: 'Rp' },
];

export const INCOME_CATEGORIES: Category[] = [
  'Pocket Money',
  'Gift',
  'Side Hustle',
];

export const EXPENSE_CATEGORIES: Category[] = [
  'Food',
  'Games',
  'Shopping',
  'School',
  'Transport',
];

export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];
