import { useDisclosure } from '@mantine/hooks';

import type Expense from "@/features/expenses/api/expense.ts";
import ExpenseViewRow from "@/features/expenses/components/expense-view-row.tsx";
import ExpenseEditRow from "@/features/expenses/components/expense-edit-row.tsx";

interface ExpenseRowProps {
    expense: Expense;
    onDelete: (id: string) => void;
}

const ExpenseRow = ({ expense, onDelete }: ExpenseRowProps) => {
    const [isEditing, { toggle: toggleEdit }] = useDisclosure(false);

    return isEditing ? (
        <ExpenseEditRow expense={expense} onSave={toggleEdit} onCancel={toggleEdit} />
    ) : (
        <ExpenseViewRow expense={expense} onDelete={onDelete} toggleEdit={toggleEdit} />
    );


};

export default ExpenseRow;

