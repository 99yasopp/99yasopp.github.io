import { useEffect } from 'react';
import { useStore } from '../store';

export function Toast() {
  const toast = useStore((s) => s.toast);
  const showToast = useStore((s) => s.showToast);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => showToast(null), 7000);
    return () => clearTimeout(t);
  }, [toast, showToast]);

  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[8.5rem] z-50 flex justify-center px-4">
      <div className="panel rise pointer-events-auto flex max-w-[520px] items-start gap-3 p-4" role="status">
        <p className="text-[13px] leading-relaxed text-inksoft">{toast}</p>
        <button
          onClick={() => showToast(null)}
          aria-label="Dismiss message"
          className="icon-btn size-7 shrink-0"
        >
          ×
        </button>
      </div>
    </div>
  );
}
