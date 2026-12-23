import { act, renderHook } from '@testing-library/react';
import { beforeEach, expect, it } from 'vitest';
import { selectData, useAppStore } from '../store/appStore';
import { useLinkActions } from './links/useLinkActions';
import { useNoteActions } from './notes/useNoteActions';
import { useTaskActions } from './tasks/useTaskActions';

const initial = useAppStore.getState();
beforeEach(() => useAppStore.setState(initial, true));

const setup = () => renderHook(() => {
  const data = useAppStore(selectData);
  const options = { data, fs: false, activeUid: 'u', setActiveData: useAppStore.getState().setYleData };
  return {
    notes: useNoteActions(options),
    links: useLinkActions(options),
    tasks: useTaskActions({ ...options, onComplete: () => {} }),
  };
}).result;

const data = () => selectData(useAppStore.getState());
const undo = () => act(() => {
  const { toast } = useAppStore.getState();
  expect(toast?.action).toBe('Undo');
  toast!.onAction!();
});

it('undoes deleting a note', () => {
  const before = data().notes;
  const hook = setup();
  act(() => hook.current.notes.deleteNote(before[0].id));
  expect(data().notes).toHaveLength(before.length - 1);
  undo();
  expect(data().notes).toEqual(before);
});

it('undoes deleting a link', () => {
  const before = data().links;
  const hook = setup();
  act(() => hook.current.links.deleteLink(before[0].id));
  expect(data().links).toHaveLength(before.length - 1);
  undo();
  expect(data().links).toEqual(before);
});

it('undoes deleting a link category together with its links', () => {
  const { linkCategories, links } = data();
  const hook = setup();
  act(() => hook.current.links.deleteLinkCategory(linkCategories[0].id));
  expect(data().links.length).toBeLessThan(links.length);
  undo();
  expect(data().linkCategories).toEqual(linkCategories);
  expect([...data().links].map((l) => l.id).sort()).toEqual(links.map((l) => l.id).sort());
});

it('does not copy one occurrence\'s done state onto the repeating task', () => {
  const task = { id: 'r', title: 'Walk', emoji: '', time: null, done: false, recurrence: 'daily' as const, completedDates: ['2026-01-02'] };
  act(() => useAppStore.getState().setYleData((d) => ({ ...d, tasks: { '2026-01-01': [task] } })));
  const hook = setup();
  act(() => hook.current.tasks.saveTask({ ...task, title: 'Long walk', done: true }, '2026-01-01'));
  expect(data().tasks['2026-01-01'][0]).toMatchObject({ title: 'Long walk', done: false, completedDates: ['2026-01-02'] });
});
