import { FormSheet, FormHead } from '../../components/forms/FormPrimitives';
import { Icons } from '../../components/Icons';
import { parseKey } from '../../lib/seed';
import { descriptionLines, formatTime, taskTypeLabel } from './taskDisplay';
import type { TaskInstance } from '../../lib/seed';
import type { Task } from '../../types';

export function TaskViewModal({ task, dateKey, onEdit, onDelete, onCheck, onClose }: {
  task: Task; dateKey: string;
  onEdit: () => void;
  onDelete: () => void;
  onCheck: () => void;
  onClose: () => void;
}) {
  // For a repeat, show the day that was opened, not the day the series began.
  const date = parseKey((task as TaskInstance)._occurrenceKey ?? dateKey);
  const notes = descriptionLines(task.description);

  return (
    <FormSheet onClose={onClose} className="ui">
      <FormHead title={task.title} onClose={onClose} />
      <div className="form-body">
        <dl className="task-facts">
          <dt>Date</dt>
          <dd>{date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</dd>
          {task.time && <><dt>Time</dt><dd>{formatTime(task.time)}</dd></>}
          {task.recurrence && <><dt>Repeats</dt><dd>{task.recurrence.charAt(0).toUpperCase() + task.recurrence.slice(1)}</dd></>}
          {taskTypeLabel(task) && <><dt>Type</dt><dd>{taskTypeLabel(task)}</dd></>}
        </dl>
        {notes.length > 0 && <div className="task-notes">{notes.map((note, i) => <div key={i}>{note}</div>)}</div>}
      </div>
      <div className="form-foot">
        <button className="del" onClick={onDelete} title="Delete" aria-label="Delete task">{Icons.trash({ size: 18 })}</button>
        <button className="cancel" onClick={onEdit}>Edit</button>
        <button className="save" onClick={() => { onCheck(); onClose(); }}>{task.done ? 'Mark as not done' : 'Mark as done'}</button>
      </div>
    </FormSheet>
  );
}
