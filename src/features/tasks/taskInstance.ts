import type { TaskInstance } from '../../lib/seed';
import type { Task } from '../../types';

/** Drops the display-only fields that a repeated occurrence carries, so they are never saved. */
export function toStoredTask(task: Task | TaskInstance): Task {
  const { _virtual, _originKey, _occurrenceKey, ...stored } = task as TaskInstance;
  return stored;
}
