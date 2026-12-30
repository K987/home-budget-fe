import {useLingui} from "@lingui/react/macro";
import {Group, Table} from "@mantine/core";
import {useDisclosure} from "@mantine/hooks";
import {AiFillEdit} from "react-icons/ai";
import {LuSplit} from "react-icons/lu";
import {RiDeleteBack2Fill} from "react-icons/ri";

import RowActionButton from "@/components/buttons/row-action-button.tsx";
import {showNotificationWithUndo} from "@/components/undo-notification/show-notification-with-undo.tsx";
import type Expense from "@/features/expenses/api/expense.ts";
import { EXPENSE_CATEGORY_LABELS } from '@/features/expenses/constants.ts';
import { getLabelForKey } from '@/utils/i18n.ts';

interface ExpenseViewRowProps {
    expense: Expense;
    onDelete: (id: string) => void;
    toggleEdit: () => void;
}

const ExpenseViewRow = ({ expense, onDelete, toggleEdit }: ExpenseViewRowProps) => {

    const { t, i18n } = useLingui();
    const [isDeletePending, { open: startDelete, close: endDelete }] =
        useDisclosure(false);

    const expenseDate = i18n.date(expense.date);
    const expenseAmount = i18n.number(expense.amount, {
        style: 'currency',
        currency: expense.currency,
    });

    const deleteExpense = () => {
        startDelete();
        showNotificationWithUndo({
            onConfirm: () => onDelete(expense.id),
            title: t`Deleting expense`,
            message: `${expenseDate} - ${expense.description}: ${expenseAmount}`,
            onClose: endDelete,
        });
    };

    return (
        <Table.Tr
            style={isDeletePending ? { opacity: 0.5, pointerEvents: 'none' } : {}}
        >
            <Table.Td>
                {expenseDate}
            </Table.Td>
            <Table.Td>
                {expense.description
                }
            </Table.Td>
            <Table.Td>{
                  getLabelForKey(expense.category, EXPENSE_CATEGORY_LABELS, i18n)
                }
            </Table.Td>
            <Table.Td>{ expenseAmount }</Table.Td>
            <Table.Td>
                <Group justify={'center'} wrap={'nowrap'} gap={'xs'}>
                    <RowActionButton onClick={() => {}} label={t`Split`} ><LuSplit /></RowActionButton>
                    <RowActionButton onClick={toggleEdit} label={t`Edit`} ><AiFillEdit /></RowActionButton>
                    <RowActionButton onClick={deleteExpense} label={t`Delete`} loading={isDeletePending} color={'red'} ><RiDeleteBack2Fill /></RowActionButton>
                </Group>
            </Table.Td>
        </Table.Tr>
    )
};

export default ExpenseViewRow;