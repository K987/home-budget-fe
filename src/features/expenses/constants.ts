import { type MessageDescriptor } from '@lingui/core';
import { msg } from '@lingui/core/macro';

import { type ExpenseCategory } from '@/features/expenses/api/expense.ts';

export const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, MessageDescriptor> = {
  FOOD: msg`Food`,
  CHILD_CARE: msg`Child Care`,
};