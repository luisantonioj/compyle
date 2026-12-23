import { Button } from '../../components/ui/Button';
import { Icons } from '../../components/Icons';
import { TODAY_KEY } from '../../lib/seed';
import type { PlanCalendar } from './usePlanCalendar';

export function PlanToolbar({ calendar }: { calendar: PlanCalendar }) {
  return (
    <div className="plan-toolbar">
      <Button variant="icon" aria-label={`Previous ${calendar.view}`} onClick={() => calendar.step(-1)}>{Icons.chevL()}</Button>
      <Button variant="icon" aria-label={`Next ${calendar.view}`} onClick={() => calendar.step(1)}>{Icons.chevR()}</Button>
      <h2 aria-live="polite">{calendar.title}</h2>
      {!calendar.isToday && <Button onClick={() => calendar.select(TODAY_KEY)}>Today</Button>}
    </div>
  );
}
