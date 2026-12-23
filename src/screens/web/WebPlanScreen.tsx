import { useDraggable, useDroppable } from '@dnd-kit/core';
import { Icons } from '../../components/Icons';
import { Button } from '../../components/ui/Button';
import { Segmented } from '../../components/ui/Segmented';
import { DayPanel } from '../../features/tasks/DayPanel';
import { PlanDnd, type PlanMoveHandlers } from '../../features/tasks/PlanDnd';
import { PlanToolbar } from '../../features/tasks/PlanToolbar';
import { TaskTick, type CheckTask } from '../../features/tasks/TaskRow';
import { formatTime } from '../../features/tasks/taskDisplay';
import { PLAN_VIEWS, usePlanCalendar } from '../../features/tasks/usePlanCalendar';
import { TODAY_KEY, getTaskInstances, parseKey } from '../../lib/seed';
import type { MonthCell, TaskInstance } from '../../lib/seed';
import type { EditingState, Task, UserData } from '../../types';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_CELL_TASKS = 3;

interface WebPlanProps extends PlanMoveHandlers {
  data: UserData;
  onEdit: (e: EditingState) => void;
  onCheckTask: CheckTask;
  onSaveTask: (task: Task, dateKey: string) => void;
}

function TaskChip({ task, dateKey, week, onEdit, onCheck }: {
  task: TaskInstance; dateKey: string; week: boolean; onEdit: (e: EditingState) => void; onCheck: CheckTask;
}) {
  const { listeners, setNodeRef, isDragging } = useDraggable({
    id: `chip:${dateKey}:${task.id}`,
    disabled: !!task._virtual,
    data: { taskId: task.id, dateKey },
  });
  // Keyboard moving happens in the day list, which has a labelled handle.
  const { onKeyDown: _onKeyDown, ...pointerListeners } = listeners ?? {};
  return (
    <div ref={setNodeRef} className={`plan-chip${task.done ? ' done' : ''}${isDragging ? ' dragging' : ''}`} {...pointerListeners}>
      <TaskTick task={task} dateKey={dateKey} onCheck={onCheck} small />
      <button
        type="button" className="plan-chip-title" title={task.title}
        onClick={() => onEdit({ type: 'task-view', item: task, dateKey: task._originKey ?? dateKey })}
      >
        {task.title}
        {week && task.time && <small>{formatTime(task.time)}</small>}
      </button>
    </div>
  );
}

function DayCell({ cell, tasks, week, selected, onSelect, onEdit, onCheck }: {
  cell: MonthCell; tasks: TaskInstance[]; week: boolean; selected: boolean;
  onSelect: () => void; onEdit: (e: EditingState) => void; onCheck: CheckTask;
}) {
  const key = cell.dateKey!;
  const { setNodeRef, isOver } = useDroppable({ id: `day:${key}`, data: { dateKey: key } });
  const shown = week || tasks.length <= MONTH_CELL_TASKS ? tasks : tasks.slice(0, MONTH_CELL_TASKS - 1);
  const label = parseKey(key).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const state = [cell.other && 'other', key === TODAY_KEY && 'today', selected && 'selected', isOver && 'over'].filter(Boolean).join(' ');
  return (
    <div ref={setNodeRef} className={`plan-cell ${state}`}>
      <button
        type="button" className="plan-cell-day" onClick={onSelect}
        aria-pressed={selected} aria-current={key === TODAY_KEY ? 'date' : undefined}
        aria-label={`${label}, ${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'}`}
      >
        <span className="plan-num">{cell.d}</span>
      </button>
      {shown.map((task) => <TaskChip key={task.id} task={task} dateKey={key} week={week} onEdit={onEdit} onCheck={onCheck} />)}
      {shown.length < tasks.length && <div className="plan-more">{tasks.length - shown.length} more</div>}
    </div>
  );
}

export function WebPlanScreen({ data, onEdit, onCheckTask, onSaveTask, onReorderTasks, onMoveTask }: WebPlanProps) {
  const calendar = usePlanCalendar();
  const { view, selected } = calendar;

  return (
    <PlanDnd tasks={data.tasks} onReorderTasks={onReorderTasks} onMoveTask={onMoveTask}>
      <div className="ui">
        <div className="plan-head">
          <h1 className="plan-title">Plan</h1>
          <Button variant="primary" onClick={() => onEdit({ type: 'task', dateKey: selected })}>
            {Icons.plus({ size: 16, stroke: 'currentColor' })} New task
          </Button>
        </div>
        <div className="plan-bar">
          <PlanToolbar calendar={calendar} />
          <Segmented label="Calendar view" options={PLAN_VIEWS} value={view} onChange={calendar.changeView} />
        </div>
        <div className={`plan-layout ${view}`}>
          {view !== 'day' && (
            <div className={`plan-cal ${view}`}>
              {WEEKDAYS.map((name) => <div key={name} className="plan-cal-head">{name}</div>)}
              {calendar.cells.map((cell) => (
                <DayCell
                  key={cell.dateKey} cell={cell} week={view === 'week'}
                  tasks={getTaskInstances(data.tasks, cell.dateKey!)}
                  selected={cell.dateKey === selected}
                  onSelect={() => calendar.select(cell.dateKey!)}
                  onEdit={onEdit} onCheck={onCheckTask}
                />
              ))}
            </div>
          )}
          <DayPanel tasks={data.tasks} dateKey={selected} onEdit={onEdit} onCheck={onCheckTask} onQuickAdd={onSaveTask} />
        </div>
      </div>
    </PlanDnd>
  );
}
