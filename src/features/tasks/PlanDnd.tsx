import { useState, type ReactNode } from 'react';
import {
  DndContext, DragOverlay, KeyboardSensor, MouseSensor, TouchSensor, closestCenter, pointerWithin, useSensor, useSensors,
  type CollisionDetection, type DragEndEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { resolvePlanDrop, type DragSource, type DropTarget } from './planDrop';
import type { Task } from '../../types';

export interface PlanMoveHandlers {
  onReorderTasks?: (dateKey: string, reorderedTasks: Task[]) => void;
  onMoveTask?: (taskId: string, sourceDate: string, destDate: string, newIndex: number) => void;
}

// With a mouse or finger, only the spot under it counts, so a stray drop does nothing.
const underPointer: CollisionDetection = (args) => (args.pointerCoordinates ? pointerWithin(args) : closestCenter(args));

export function PlanDnd({ tasks, onReorderTasks, onMoveTask, children }: PlanMoveHandlers & {
  tasks: Record<string, Task[]>;
  children: ReactNode;
}) {
  const [active, setActive] = useState<Task | null>(null);
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const onDragEnd = ({ active: dragged, over }: DragEndEvent) => {
    setActive(null);
    if (!over) return;
    const drop = resolvePlanDrop(tasks, dragged.data.current as DragSource, over.data.current as DropTarget);
    if (drop?.type === 'move') onMoveTask?.(drop.taskId, drop.from, drop.to, drop.index);
    if (drop?.type === 'reorder') onReorderTasks?.(drop.dateKey, drop.tasks);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={underPointer}
      onDragStart={({ active: dragged }) => {
        const { taskId, dateKey } = dragged.data.current as DragSource;
        setActive(tasks[dateKey]?.find((task) => task.id === taskId) ?? null);
      }}
      onDragEnd={onDragEnd}
      onDragCancel={() => setActive(null)}
    >
      {children}
      {/* No drop animation: it flies back to the old spot and blocks the next drag. */}
      <DragOverlay dropAnimation={null}>{active && <div className="task-drag">{active.title}</div>}</DragOverlay>
    </DndContext>
  );
}
