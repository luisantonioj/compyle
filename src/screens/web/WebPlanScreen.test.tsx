import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EMPTY_DATA, TODAY_KEY, parseKey } from '../../lib/seed';
import { WebPlanScreen } from './WebPlanScreen';
import type { Task } from '../../types';

const task = (id: string, extra: Partial<Task> = {}): Task => ({ id, title: `Task ${id}`, emoji: '', time: null, done: false, ...extra });

function setup(tasks: Record<string, Task[]>) {
  const props = { onEdit: vi.fn(), onCheckTask: vi.fn(), onSaveTask: vi.fn() };
  render(<WebPlanScreen data={{ ...EMPTY_DATA, tasks }} {...props} />);
  return props;
}
const dayName = (day: number) => {
  const today = parseKey(TODAY_KEY);
  return new Date(today.getFullYear(), today.getMonth(), day)
    .toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
};

describe('WebPlanScreen', () => {
  it('always shows the whole month', () => {
    setup({});
    expect(screen.getByRole('button', { name: `${dayName(1)}, 0 tasks` })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: `${dayName(28)}, 0 tasks` })).toBeInTheDocument();
  });

  it('adds a task to the selected day without opening the form', () => {
    const { onSaveTask, onEdit } = setup({});
    fireEvent.click(screen.getByRole('button', { name: `${dayName(15)}, 0 tasks` }));
    fireEvent.change(screen.getByLabelText('Add a task'), { target: { value: '  Buy milk ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add' }));

    expect(onSaveTask).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Buy milk', done: false }),
      `${TODAY_KEY.slice(0, 8)}15`,
    );
    expect(onEdit).not.toHaveBeenCalled();
    expect(screen.getByLabelText('Add a task')).toHaveValue('');
  });

  it('says how many tasks a full day is hiding, and lists all of them beside it', () => {
    setup({ [TODAY_KEY]: ['1', '2', '3', '4', '5'].map((id) => task(id)) });
    expect(screen.getByText('3 more')).toBeInTheDocument();
    const day = screen.getByRole('region');
    expect(within(day).getAllByRole('checkbox')).toHaveLength(5);
    expect(within(day).getByText('0 of 5 done')).toBeInTheDocument();
  });

  it('ticks off one day of a repeating task', () => {
    const yesterday = parseKey(TODAY_KEY);
    yesterday.setDate(yesterday.getDate() - 1);
    const origin = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
    const { onCheckTask } = setup({ [origin]: [task('r', { recurrence: 'daily' })] });
    fireEvent.click(within(screen.getByRole('region')).getByRole('checkbox'));
    expect(onCheckTask).toHaveBeenCalledWith('r', origin, TODAY_KEY);
  });
});
