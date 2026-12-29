import { Trans } from '@lingui/react/macro';
import { Table } from '@mantine/core';
import { useState } from 'react';

import type Expense from '@/features/expenses/api/expense.ts';
import ExpenseRow from '@/features/expenses/components/expense-row.tsx';

interface ExpenseTableProps {
    expenses?: Expense[]
}

const ExpenseTable = ({expenses}: ExpenseTableProps) => {
    const [expensesState, setExpensesState] = useState<Expense[]>(expenses ?? []);
    const isEmpty = expensesState.length === 0;

    const deleteExpense = (id: string) => {
        setExpensesState((state) => state.filter((e) => e.id !== id));
    };
    const expenseRows = expensesState.map((e) => (
        <ExpenseRow key={e.id} expense={e} onDelete={deleteExpense} />
    ));
    return (
        <Table.ScrollContainer minWidth={400} maxHeight={600}>
            <Table
                highlightOnHover={!isEmpty}
                style={{ tableLayout: 'fixed', width: '100%' }}
            >
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th>
                            <Trans>Date</Trans>
                        </Table.Th>
                        <Table.Th>
                            <Trans>Description</Trans>
                        </Table.Th>
                        <Table.Th>
                            <Trans>Category</Trans>
                        </Table.Th>
                        <Table.Th>
                            <Trans>Amount</Trans>
                        </Table.Th>
                        <Table.Th >
                            <Trans>Actions</Trans>
                        </Table.Th>
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                    {isEmpty ? (
                        <Table.Tr>
                            <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                                <Trans>No data available</Trans>
                            </Table.Td>
                        </Table.Tr>
                    ) : (
                        expenseRows
                    )}
                </Table.Tbody>
            </Table>
        </Table.ScrollContainer>
    );
};

export default ExpenseTable;
