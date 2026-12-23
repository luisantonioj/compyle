// compyle — Plan screen (mobile)
import { useEffect, useRef, type TouchEvent } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { Segmented } from '../components/ui/Segmented';
import { DayPanel } from '../features/tasks/DayPanel';
import { PlanDnd, type PlanMoveHandlers } from '../features/tasks/PlanDnd';
import { PlanToolbar } from '../features/tasks/PlanToolbar';
import type { CheckTask } from '../features/tasks/TaskRow';
import { PLAN_VIEWS, usePlanCalendar, type PlanView } from '../features/tasks/usePlanCalendar';
import { TODAY_KEY, getTaskInstances, parseKey } from '../lib/seed';
import type { MonthCell } from '../lib/seed';
import type { EditingState, UserData, ViewMode } from '../types';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const SWIPE_DISTANCE = 50;

interface CalProps extends PlanMoveHandlers {
  data: UserData;
  viewMode: ViewMode;
  profileInitial: string;
  onProfile: () => void;
  onCheck: CheckTask;
  onEdit: (e: EditingState) => void;
  onSelectedChange?: (dateKey: string) => void;
  defaultView?: PlanView;
}

function DayCell({ cell, count, selected, onSelect }: { cell: MonthCell; count: number; selected: boolean; onSelect: () => void }) {
  const key = cell.dateKey!;
  const { setNodeRef, isOver } = useDroppable({ id: `day:${key}`, data: { dateKey: key } });
  const label = parseKey(key).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const state = [cell.other && 'other', key === TODAY_KEY && 'today', selected && 'selected', isOver && 'over'].filter(Boolean).join(' ');
  return (
    <button
      type="button" ref={setNodeRef} className={`mcal-day ${state}`} onClick={onSelect}
      aria-pressed={selected} aria-current={key === TODAY_KEY ? 'date' : undefined}
      aria-label={`${label}, ${count} ${count === 1 ? 'task' : 'tasks'}`}
    >
      <span className="plan-num">{cell.d}</span>
      <span className="mcal-dots">{Array.from({ length: Math.min(count, 3) }, (_, i) => <i key={i} />)}</span>
    </button>
  );
}

export function CalendarScreen({
  data, viewMode, profileInitial, onProfile, onCheck, onEdit, onSelectedChange, defaultView = 'month', onReorderTasks, onMoveTask,
}: CalProps) {
  const calendar = usePlanCalendar(defaultView);
  const { view, selected } = calendar;

  useEffect(() => { onSelectedChange?.(selected); }, [selected, onSelectedChange]);

  const touchX = useRef<number | null>(null);
  const swipe = {
    onTouchStart: (event: TouchEvent) => { touchX.current = event.touches[0].clientX; },
    onTouchEnd: (event: TouchEvent) => {
      if (touchX.current === null) return;
      const distance = event.changedTouches[0].clientX - touchX.current;
      touchX.current = null;
      if (Math.abs(distance) >= SWIPE_DISTANCE) calendar.step(distance < 0 ? 1 : -1);
    },
  };

  return (
    <PlanDnd tasks={data.tasks} onReorderTasks={onReorderTasks} onMoveTask={onMoveTask}>
      <div className="screen ui">
        <div className="top-bar">
          <h1 className="plan-title">Plan</h1>
          <button className={`profile-pill${viewMode === 'partner' ? ' partner' : ''}`} onClick={onProfile} aria-label="Profile">
            {profileInitial}
            <span className="dot" />
          </button>
        </div>
        <div className="mplan">
          <Segmented label="Calendar view" options={PLAN_VIEWS} value={view} onChange={calendar.changeView} />
          <div {...swipe}>
            <PlanToolbar calendar={calendar} />
            {view !== 'day' && (
              <div className="mcal">
                {WEEKDAYS.map((name, i) => <div key={i} className="mcal-head" aria-hidden="true">{name}</div>)}
                {calendar.cells.map((cell) => (
                  <DayCell
                    key={cell.dateKey} cell={cell}
                    count={getTaskInstances(data.tasks, cell.dateKey!).length}
                    selected={cell.dateKey === selected}
                    onSelect={() => calendar.select(cell.dateKey!)}
                  />
                ))}
              </div>
            )}
          </div>
          <DayPanel tasks={data.tasks} dateKey={selected} onEdit={onEdit} onCheck={onCheck} />
        </div>
      </div>
    </PlanDnd>
  );
}
