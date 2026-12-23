import { useEffect } from 'react';

export function Toast({ message, action, onAction, onDismiss }: {
  message: string; action?: string; onAction?: () => void; onDismiss: () => void;
}) {
  useEffect(() => {
    // Leave enough time to read the message and reach the button.
    const t = setTimeout(onDismiss, action ? 7000 : 3200);
    return () => clearTimeout(t);
  }, [message, action, onDismiss]);
  return (
    <div className="notification-pill toast" role="status" aria-live="polite">
      <span>{message}</span>
      {action && onAction && <button onClick={onAction}>{action}</button>}
    </div>
  );
}

// Confirm dialog
