import type Expense from "@/features/expenses/api/expense.ts";
import ExpenseTable from "@/features/expenses/components/expense-table.tsx";

export const ExpenseLayout = () => {
    return (
      <span title='Expenses'>
        <ExpenseTable expenses = {[{
          id: '1',
          date: '2024-06-01',
          description: 'Lunch',
          amount: 10,
          category: 'FOOD',
          currency: 'USD',
        } as Expense ]}/>
      </span>);

}