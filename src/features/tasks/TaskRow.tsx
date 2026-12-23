import type React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Icons } from '../../components/Icons';
import { TaskTypeIcon } from './TaskTypeIcon';
import { descriptionLines, formatTime, repeatLabel, taskTypeLabel } from './taskDisplay';
import type { TaskInstance } from '../../lib/seed';
import type { EditingState } from '../../types';

export type CheckTask = (id: string, dateKey: string, occurrenceKey?: string) => void;

export function TaskTick({ task, dateKey, onCheck, small }: { task: TaskInstance; dateKey: string; onCheck: CheckTask; small?: boolean }) {
  return (
    <button
      type="button" role="checkbox" aria-checked={task.done} aria-label={`${task.title}: done`}
      className={`tick${small ? ' tick-sm' : ''}`}
      onClick={() => onCheck(task.id, task._originKey ?? dateKey, task._occurrenceKey)}
    >
      {Icons.check({ size: small ? 9 : 13 })}
    </button>
  );
}

export function TaskRow({ task, dateKey, onEdit, onCheck }: {
  task: TaskInstance;
  dateKey: string;
  onEdit: (editing: EditingState) => void;
  onCheck: CheckTask;
}) {
  // A repeat is drawn from its original task, so it has no place of its own to move.
  const fixed = !!task._virtual;
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: `row:${task.id}`,
    disabled: fixed,
    data: { taskId: task.id, dateKey },
  });
  const { onKeyDown, ...pointerListeners } = listeners ?? {};
  const notes = descriptionLines(task.description);

  return (
    <div
      ref={setNodeRef}
      className={`task-row${task.done ? ' done' : ''}${isDragging ? ' dragging' : ''}`}
      style={{ transform: CSS.Translate.toString(transform), transition, touchAction: 'auto' }}
      {...pointerListeners}
    >
      <TaskTick task={task} dateKey={dateKey} onCheck={onCheck} />
      <div className="task-row-main">
        <button
          type="button" className="task-row-title"
          onClick={() => onEdit({ type: 'task-view', item: task, dateKey: task._originKey ?? dateKey })}
        >
          {task.title}
        </button>
        {(task.emoji || task.time || task.recurrence) && (
          <div className="task-row-meta">
            {task.emoji && <span><TaskTypeIcon emoji={task.emoji} size={14} /> {taskTypeLabel(task)}</span>}
            {task.time && <span>{formatTime(task.time)}</span>}
            {task.recurrence && <span>{repeatLabel(task.recurrence)}</span>}
          </div>
        )}
        {notes.map((note, i) => <div key={i} className="task-row-notes">{note}</div>)}
      </div>
      {!fixed && (
        <button
          type="button" ref={setActivatorNodeRef} className="task-row-handle"
          {...attributes} aria-label={`Move ${task.title}`}
          onKeyDown={onKeyDown as React.KeyboardEventHandler | undefined}
        >
          {Icons.dragHandle()}
        </button>
      )}
    </div>
  );
}
