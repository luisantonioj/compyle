import { useState, type FormEvent } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { createId } from '../../lib/ids';
import { TODAY_KEY, getTaskInstances, parseKey } from '../../lib/seed';
import { TaskRow, type CheckTask } from './TaskRow';
import type { EditingState, Task } from '../../types';

function QuickAdd({ dateKey, onSave }: { dateKey: string; onSave: (task: Task, dateKey: string) => void }) {
  const [title, setTitle] = useState('');
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: createId('t'), title: title.trim(), emoji: '', taskTypeId: 'none', taskTypeLabel: 'None', time: null, done: false,
    }, dateKey);
    setTitle('');
  };
  return (
    <form className="quick-add" onSubmit={submit}>
      <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Add a task" aria-label="Add a task" />
      <Button type="submit" disabled={!title.trim()}>Add</Button>
    </form>
  );
}

/** The selected day's date and tasks. */
export function DayPanel({ tasks, dateKey, onEdit, onCheck, onQuickAdd }: {
  tasks: Record<string, Task[]>;
  dateKey: string;
  onEdit: (editing: EditingState) => void;
  onCheck: CheckTask;
  /** Shows the inline add field. Without it, an empty day offers the full form. */
  onQuickAdd?: (task: Task, dateKey: string) => void;
}) {
  const dayTasks = getTaskInstances(tasks, dateKey);
  const { setNodeRef } = useDroppable({ id: `list:${dateKey}`, data: { dateKey } });
  const date = parseKey(dateKey);
  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <section className="plan-day" aria-labelledby="plan-day-title">
      <header className="plan-day-head">
        <div>
          <p>{dateKey === TODAY_KEY ? `Today, ${weekday}` : weekday}</p>
          <h2 id="plan-day-title">{date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</h2>
        </div>
        {dayTasks.length > 0 && (
          <span className="plan-day-count">{dayTasks.filter((task) => task.done).length} of {dayTasks.length} done</span>
        )}
      </header>
      <div ref={setNodeRef}>
        {dayTasks.length === 0 && (
          <EmptyState action={!onQuickAdd && <Button onClick={() => onEdit({ type: 'task', dateKey })}>Add a task</Button>}>
            Nothing planned for this day.
          </EmptyState>
        )}
        <SortableContext items={dayTasks.map((task) => `row:${task.id}`)} strategy={verticalListSortingStrategy}>
          {dayTasks.map((task) => <TaskRow key={task.id} task={task} dateKey={dateKey} onEdit={onEdit} onCheck={onCheck} />)}
        </SortableContext>
      </div>
      {onQuickAdd && <QuickAdd dateKey={dateKey} onSave={onQuickAdd} />}
    </section>
  );
}
