import { useState } from 'react';
import { TODAY_KEY, buildMonthCells, dateKey, parseKey } from '../../lib/seed';
import type { MonthCell } from '../../lib/seed';

export type PlanView = 'month' | 'week' | 'day';

export const PLAN_VIEWS: { value: PlanView; label: string }[] = [
  { value: 'month', label: 'Month' },
  { value: 'week', label: 'Week' },
  { value: 'day', label: 'Day' },
];

const firstOfMonth = (key: string) => {
  const d = parseKey(key);
  return new Date(d.getFullYear(), d.getMonth(), 1);
};

export function addDays(key: string, days: number): string {
  const d = parseKey(key);
  d.setDate(d.getDate() + days);
  return dateKey(d);
}

function weekCells(selected: string): MonthCell[] {
  const start = addDays(selected, -parseKey(selected).getDay());
  return Array.from({ length: 7 }, (_, i) => {
    const key = addDays(start, i);
    return { d: parseKey(key).getDate(), dateKey: key, key };
  });
}

export function usePlanCalendar(initialView: PlanView = 'month') {
  const [view, setView] = useState<PlanView>(initialView);
  const [selected, setSelected] = useState(TODAY_KEY);
  const [month, setMonth] = useState(() => firstOfMonth(TODAY_KEY));

  const select = (key: string) => {
    setSelected(key);
    setMonth(firstOfMonth(key));
  };
  const step = (direction: -1 | 1) => {
    if (view === 'month') setMonth(new Date(month.getFullYear(), month.getMonth() + direction, 1));
    else select(addDays(selected, direction * (view === 'week' ? 7 : 1)));
  };
  const changeView = (next: PlanView) => {
    setView(next);
    setMonth(firstOfMonth(selected));
  };

  const cells = view === 'week' ? weekCells(selected) : buildMonthCells(month.getFullYear(), month.getMonth());
  const short = (key: string) => parseKey(key).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return {
    view,
    changeView,
    selected,
    select,
    step,
    cells,
    title: view === 'week'
      ? `${short(cells[0].dateKey!)} – ${short(cells[6].dateKey!)}`
      : month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    isToday: selected === TODAY_KEY && month.getTime() === firstOfMonth(TODAY_KEY).getTime(),
  };
}

export type PlanCalendar = ReturnType<typeof usePlanCalendar>;
