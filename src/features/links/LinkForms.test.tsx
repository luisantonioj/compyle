import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { LinkCategoryForm, LinkItemForm } from './LinkForms';

it('keeps the position and archived state when editing a link', () => {
  const onSave = vi.fn();
  const link = { id: 'l', categoryId: 'c', title: 'Portal', url: 'https://example.com', sort_order: 4, archived: true };
  render(<LinkItemForm link={link} categoryId="c" onSave={onSave} onClose={vi.fn()} />);
  fireEvent.click(screen.getByRole('button', { name: 'Save' }));
  expect(onSave).toHaveBeenCalledWith(expect.objectContaining(link));
});

it('keeps the position and archived state when editing a link category', () => {
  const onSave = vi.fn();
  const cat = { id: 'c', name: 'School', color: '#111111', sort_order: 2, archived: true };
  render(<LinkCategoryForm cat={cat} onSave={onSave} onClose={vi.fn()} />);
  fireEvent.click(screen.getByRole('button', { name: 'Save' }));
  expect(onSave).toHaveBeenCalledWith(cat);
});
