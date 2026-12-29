export default interface Expense {
    id: string;
    date: string;
    description: string;
    amount: number;
    category: ExpenseCategory;
    currency: string;
}

const ExpenseCategory = {
    FOOD: 'FOOD',
    CHILD_CARE: 'CHILD_CARE',
} as const;

type ExpenseCategory = (typeof ExpenseCategory)[keyof typeof ExpenseCategory];

export { ExpenseCategory };
