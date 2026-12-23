import type { Task } from '../../types';

const BUILT_IN_LABEL: Record<string, string> = { '📌': 'Reminder', '❗': 'Exam', '🔔': 'Deadline', '⭐': 'Event' };

/** The type's name. Older tasks stored only its emoji. */
export const taskTypeLabel = (task: Pick<Task, 'emoji' | 'taskTypeLabel'>) =>
  (task.emoji ? task.taskTypeLabel ?? BUILT_IN_LABEL[task.emoji] : undefined);

/** "14:00" becomes "2:00 PM". Anything else is shown as stored. */
export function formatTime(time: string): string {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time);
  if (!match) return time;
  return new Date(2000, 0, 1, Number(match[1]), Number(match[2]))
    .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export function descriptionLines(description?: string): string[] {
  return (description ?? '').split(/\r?\n|\||;|•/).map((part) => part.trim()).filter(Boolean);
}

export const repeatLabel = (recurrence: string) => `Repeats ${recurrence}`;
