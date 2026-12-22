import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4200);
    return () => clearTimeout(timer);
  }, [onClose]);

  const isError = type === 'error';

  return (
    <div
      role="status"
      style={{
        position: 'fixed',
        top: 96,
        right: 24,
        zIndex: 1300,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '14px 18px',
        background: 'var(--obsidian)',
        color: '#fff',
        border: `1px solid ${isError ? '#e05252' : 'var(--gold)'}`,
        borderRadius: 3,
        boxShadow: 'var(--shadow-elevated)',
        maxWidth: 360,
        fontSize: '0.82rem',
        animation: 'slideUp 0.25s var(--ease)',
      }}
    >
      {isError ? (
        <AlertCircle size={18} color="#f87171" style={{ flexShrink: 0 }} />
      ) : (
        <CheckCircle2 size={18} color="var(--gold-bright)" style={{ flexShrink: 0 }} />
      )}
      <span style={{ flex: 1, lineHeight: 1.45 }}>{message}</span>
      <button
        onClick={onClose}
        aria-label="Dismiss notification"
        style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', display: 'flex' }}
      >
        <X size={15} />
      </button>
    </div>
  );
};

export default Toast;
