import { useDialog } from '../../hooks/useDialog';
import { Button } from './Button';

export function ConfirmDialog({ title, message, onConfirm, onCancel }: {
  title: string; message: string; onConfirm: () => void; onCancel: () => void;
}) {
  const ref = useDialog<HTMLDivElement>(onCancel);
  return (
    <>
      <div className="sheet-backdrop" onClick={onCancel} />
      <div
        ref={ref} className="confirm-dialog ui" tabIndex={-1}
        role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-message"
      >
        <h2 id="confirm-title">{title}</h2>
        <p id="confirm-message">{message}</p>
        <div className="confirm-actions">
          <Button onClick={onCancel}>Keep</Button>
          <Button variant="primary" onClick={onConfirm}>Delete</Button>
        </div>
      </div>
    </>
  );
}
