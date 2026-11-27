import React from 'react';
import { useStore } from '../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts } = useStore();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none px-4"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="bg-[#1A1816] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1A1816] px-6 py-3 text-xs tracking-[0.12em] uppercase font-eyebrow shadow-lg border border-[#C59B27]/30"
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
};
