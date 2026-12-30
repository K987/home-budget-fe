import { useLingui } from '@lingui/react/macro';
import { Group, Input, NativeSelect, Table } from '@mantine/core';
import { DateInput } from '@mantine/dates';
import { AiFillSave, AiOutlineClose } from 'react-icons/ai';

import RowActionButton from '@/components/buttons/row-action-button.tsx';
import type Expense from '@/features/expenses/api/expense.ts';
import { ExpenseCategories } from '@/features/expenses/api/expense.ts';
import { EXPENSE_CATEGORY_LABELS } from '@/features/expenses/constants.ts';
import { getLabelForKey } from '@/utils/i18n.ts';

interface ExpenseEditRowProps {
    expense: Expense;
    onSave: () => void;
    onCancel: () => void;
}

const ExpenseEditRow = ({expense, onSave, onCancel}: ExpenseEditRowProps) => {
    const { t, i18n } = useLingui();

    return (
      <Table.Tr>
        <Table.Td>
          <DateInput
            value={expense.date}
            valueFormat="YYYY. MM. DD"
            onChange={() => {}}
            size={'lg'}
          />
        </Table.Td>
        <Table.Td>
          <Input
            placeholder={t`Add description...`}
            defaultValue={expense.description}
            onChange={() => {}}
          />
        </Table.Td>
        <Table.Td>
          {/* TODO: use different component, eg. ComboBox or Select.*/}
          <NativeSelect
            data={ExpenseCategories.map((category) => ({
              label: getLabelForKey(category, EXPENSE_CATEGORY_LABELS, i18n),
              value: category,
            }))}
            defaultValue={expense.category}
            onChange={() => {}}
          />
        </Table.Td>
        <Table.Td>
          <Input
            placeholder={t`Add amount...`}
            defaultValue={expense.amount}
            onChange={() => {}}
          />
        </Table.Td>
        <Table.Td>
          <Group justify={'center'} wrap={'nowrap'} gap={'xs'}>
            <RowActionButton onClick={onSave} label={t`Save`}>
              <AiFillSave />
            </RowActionButton>
            <RowActionButton onClick={onCancel} label={t`Cancel`} color={'red'}>
              <AiOutlineClose />
            </RowActionButton>
          </Group>
        </Table.Td>
      </Table.Tr>
    );
};

export default ExpenseEditRow;