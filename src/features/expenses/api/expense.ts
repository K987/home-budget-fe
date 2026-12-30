export default interface Expense {
    id: string;
    date: string;
    description: string;
    amount: number;
    category: ExpenseCategory;
    currency: string;
}

const ExpenseCategories = ['FOOD', 'CHILD_CARE'] as const;

type ExpenseCategory = (typeof ExpenseCategories)[number];

export { ExpenseCategories, type ExpenseCategory };
