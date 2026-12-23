import { describe, expect, it } from 'vitest';
import { resolvePlanDrop } from './planDrop';
import type { Task } from '../../types';

const task = (id: string): Task => ({ id, title: id, emoji: '', time: null, done: false });
const tasks = { '2026-06-01': [task('a'), task('b'), task('c')], '2026-06-02': [task('d')] };

describe('resolvePlanDrop', () => {
  it('adds to the end when dropped on another day', () => {
    expect(resolvePlanDrop(tasks, { taskId: 'a', dateKey: '2026-06-01' }, { dateKey: '2026-06-02' }))
      .toEqual({ type: 'move', taskId: 'a', from: '2026-06-01', to: '2026-06-02', index: 1 });
  });

  it('takes the place of the row it is dropped on', () => {
    expect(resolvePlanDrop(tasks, { taskId: 'a', dateKey: '2026-06-01' }, { dateKey: '2026-06-02', taskId: 'd' }))
      .toMatchObject({ type: 'move', index: 0 });
  });

  it('reorders within a day', () => {
    const drop = resolvePlanDrop(tasks, { taskId: 'a', dateKey: '2026-06-01' }, { dateKey: '2026-06-01', taskId: 'c' });
    expect(drop?.type === 'reorder' && drop.tasks.map((t) => t.id)).toEqual(['b', 'c', 'a']);
  });

  it('does nothing when dropped where it started', () => {
    expect(resolvePlanDrop(tasks, { taskId: 'a', dateKey: '2026-06-01' }, { dateKey: '2026-06-01' })).toBeNull();
    expect(resolvePlanDrop(tasks, { taskId: 'a', dateKey: '2026-06-01' }, { dateKey: '2026-06-01', taskId: 'a' })).toBeNull();
  });
});
