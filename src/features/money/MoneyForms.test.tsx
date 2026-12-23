import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BillForm, DebtForm, TransactionForm } from './MoneyForms';
import type { BankAccount } from '../../types';

const banks: BankAccount[] = [
  {
    id: 'bank-a',
    name: 'Main',
    balance: 1000,
    color: '#111',
    last4: '1234',
    categories: [{ id: 'cat-food', name: 'Food', color: '#222', balance: 300 }],
  },
];

describe('TransactionForm', () => {
  it('records a spend transaction with the selected account and category', () => {
    const onSave = vi.fn();
    render(<TransactionForm banks={banks} onSave={onSave} onClose={vi.fn()} />);

    fireEvent.change(screen.getByPlaceholderText('0'), { target: { value: '125' } });
    fireEvent.change(screen.getByPlaceholderText('e.g. Sephora - toner refill'), {
      target: { value: 'Lunch' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Record spend' }));

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        bank: 'bank-a',
        cat: 'cat-food',
        label: 'Lunch',
        amt: -125,
      }),
    );
  });

  it('marks a new entry without a category as affecting the balance', () => {
    const onSave = vi.fn();
    render(<TransactionForm banks={[{ ...banks[0], categories: [] }]} onSave={onSave} onClose={vi.fn()} />);

    fireEvent.change(screen.getByPlaceholderText('0'), { target: { value: '250' } });
    fireEvent.change(screen.getByPlaceholderText('e.g. Sephora - toner refill'), { target: { value: 'Taxi' } });
    fireEvent.click(screen.getByRole('button', { name: 'Record spend' }));

    expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ cat: '', amt: -250, affects_balance: true }));
  });

  it('keeps bill and debt fields the forms do not show', () => {
    const onSaveBill = vi.fn();
    const bill = { id: 'p', name: 'Fiber', amount: 10, due: 5, status: 'paid' as const, frequency: 'weekly' as const, last_paid_at: 99 };
    const { unmount } = render(<BillForm bill={bill} onSave={onSaveBill} onClose={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSaveBill).toHaveBeenCalledWith(bill);
    unmount();

    const onSaveDebt = vi.fn();
    const debt = { id: 'd', name: 'Phone', total: 10, paid: 5, due: '2026-01-01', months: 2, paidMonths: 1, is_archived: true };
    render(<DebtForm debt={debt} onSave={onSaveDebt} onClose={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSaveDebt).toHaveBeenCalledWith(debt);
  });
});
