import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { Field, FormHead, FormSheet } from '../components/forms/FormPrimitives';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';

function Demo({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  return (
    <>
      <button onClick={(e) => { e.currentTarget.focus(); setOpen(true); }}>Open</button>
      {open && (
        <FormSheet onClose={() => { onClose(); setOpen(false); }}>
          <FormHead title="Edit" onClose={() => setOpen(false)} />
          <Field label="Name"><input autoFocus /></Field>
          <button onClick={() => setConfirm(true)}>Remove</button>
        </FormSheet>
      )}
      {confirm && <ConfirmDialog title="Sure?" message="" onConfirm={() => {}} onCancel={() => setConfirm(false)} />}
    </>
  );
}

it('names the sheet and its fields, traps focus, and returns it on Escape', () => {
  render(<Demo onClose={vi.fn()} />);
  fireEvent.click(screen.getByText('Open'));
  expect(screen.getByRole('dialog', { name: 'Edit' })).toBeInTheDocument();
  expect(screen.getByLabelText('Name')).toHaveFocus();

  screen.getByText('Remove').focus();
  fireEvent.keyDown(document.activeElement!, { key: 'Tab' });
  expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();

  fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByText('Open')).toHaveFocus();
});

it('closes only the top dialog', () => {
  const onClose = vi.fn();
  render(<Demo onClose={onClose} />);
  fireEvent.click(screen.getByText('Open'));
  fireEvent.click(screen.getByText('Remove'));
  fireEvent.keyDown(document.body, { key: 'Escape' });
  expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  expect(onClose).not.toHaveBeenCalled();
});
