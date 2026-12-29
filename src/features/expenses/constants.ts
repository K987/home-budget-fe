import type { MessageDescriptor } from '@lingui/core';
import { msg } from '@lingui/core/macro';

import { ExpenseCategory } from '@/features/expenses/api/expense.ts';

export const CATEGORY_LABELS: Record<ExpenseCategory, MessageDescriptor> = {
  [ExpenseCategory.FOOD]: msg`Food`,
  [ExpenseCategory.CHILD_CARE]: msg`Child Care`,
};
