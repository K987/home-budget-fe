import {msg} from '@lingui/core/macro';
import {useLingui} from '@lingui/react';
import {Group, Input, NativeSelect, Table} from '@mantine/core';
import {DateInput} from '@mantine/dates';
import { AiFillSave, AiOutlineClose} from 'react-icons/ai';

import RowActionButton from '@/components/buttons/row-action-button.tsx';
import type Expense from '@/features/expenses/api/expense.ts';
import { CATEGORY_LABELS } from '@/features/expenses/constants.ts';

interface ExpenseEditRowProps {
    expense: Expense;
    onSave: () => void;
    onCancel: () => void;
}

const ExpenseEditRow = ({expense, onSave, onCancel}: ExpenseEditRowProps) => {
    const { _ } = useLingui();

    return (
      <Table.Tr>
          <Table.Td>
                  <DateInput
                      value={expense.date}
                      valueFormat='YYYY. MM. DD'
                      onChange={() => {}}
                      size={'lg'}
                  />
          </Table.Td>
          <Table.Td>
                  <Input placeholder={_(msg`Add description...`)} defaultValue={expense.description} onChange={() => {}}/>
          </Table.Td>
          <Table.Td>
              <NativeSelect data={Object.entries(CATEGORY_LABELS).map(([k, v]) => ({label: _(v), value: k}))} defaultValue={expense.category} onChange={() => {}}/>
          </Table.Td>
          <Table.Td><Input placeholder={_(msg`Add amount...`)} defaultValue={expense.amount} onChange={() => {}}/>
          </Table.Td>
          <Table.Td>
              <Group justify={'center'} wrap={'nowrap'} gap={'xs'}>
                  <RowActionButton onClick={onSave} icon={AiFillSave} label={_(msg`Save`)}><AiFillSave/></RowActionButton>
                  <RowActionButton onClick={onCancel} icon={AiOutlineClose} label={_(msg`Cancel`)} color={'red'}><AiOutlineClose/></RowActionButton>
              </Group>
          </Table.Td>
      </Table.Tr>
  );
};

export default ExpenseEditRow;