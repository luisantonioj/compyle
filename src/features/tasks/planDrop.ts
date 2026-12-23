import { arrayMove } from '@dnd-kit/sortable';
import { getTaskInstances } from '../../lib/seed';
import type { Task } from '../../types';

export interface DragSource { taskId: string; dateKey: string }
/** A day, or a task row within a day. */
export interface DropTarget { dateKey: string; taskId?: string }

export type PlanDrop =
  | { type: 'move'; taskId: string; from: string; to: string; index: number }
  | { type: 'reorder'; dateKey: string; tasks: Task[] };

export function resolvePlanDrop(tasks: Record<string, Task[]>, source: DragSource, target: DropTarget): PlanDrop | null {
  const day = getTaskInstances(tasks, target.dateKey);
  const over = day.findIndex((task) => task.id === target.taskId);
  if (source.dateKey !== target.dateKey) {
    return { type: 'move', taskId: source.taskId, from: source.dateKey, to: target.dateKey, index: over === -1 ? day.length : over };
  }
  const from = day.findIndex((task) => task.id === source.taskId);
  if (from === -1 || over === -1 || from === over) return null;
  return { type: 'reorder', dateKey: target.dateKey, tasks: arrayMove(day, from, over) };
}
