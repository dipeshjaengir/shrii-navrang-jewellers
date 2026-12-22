import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Phone, MessageCircle, Coins } from 'lucide-react';
import { SHOWROOM, getWhatsAppUrl } from '../data/showroom';

const RatesModal = ({ isOpen, onClose, rates }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentRates = rates || SHOWROOM.defaultRates;

  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Indicative Gold and Silver Rates"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-card">
        <button className="modal-close" onClick={onClose} aria-label="Close rates modal">
          <X size={18} />
        </button>

        <img
          src="/logo.png"
          alt={SHOWROOM.name}
          style={{ height: 56, width: 'auto', margin: '0 auto 12px' }}
        />

        <div className="eyebrow" style={{ marginBottom: 10 }}>
          <Coins size={12} /> Indicative Counter Rates
        </div>

        <h3 style={{ fontSize: '1.9rem', marginBottom: 4 }}>{SHOWROOM.name}</h3>
        <p style={{ fontSize: '0.76rem', color: 'var(--ink-soft)', marginBottom: 20 }}>
          {SHOWROOM.shortAddress} • Est. {SHOWROOM.established}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
          {[
            { label: '24K Gold (999)', value: `₹${Number(currentRates.gold24k).toLocaleString('en-IN')}`, bg: 'var(--gold-tint)', border: 'var(--gold-line)' },
            { label: '22K Gold (916)', value: `₹${Number(currentRates.gold22k).toLocaleString('en-IN')}`, bg: 'var(--surface-blush)', border: 'rgba(156,86,107,0.2)' },
            { label: 'Silver (999)', value: `₹${Number(currentRates.silver).toLocaleString('en-IN')}`, bg: 'var(--surface-silver)', border: 'var(--silver-line)' },
          ].map((row) => (
            <div
              key={row.label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '13px 16px',
                background: row.bg,
                border: `1px solid ${row.border}`,
                borderRadius: 12,
              }}
            >
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink)' }}>
                {row.label}
              </span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--ink)' }}>
                {row.value} <small style={{ fontSize: '0.68rem', fontFamily: 'var(--font-body)', color: 'var(--ink-muted)' }}>/g</small>
              </span>
            </div>
          ))}
        </div>

        <p style={{ fontSize: '0.7rem', color: 'var(--ink-soft)', marginBottom: 20 }}>
          Excludes making charges &amp; GST. Confirm live counter rate below.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <a href={`tel:${SHOWROOM.owners[0].phoneRaw}`} className="btn btn-gold btn-sm">
            <Phone size={14} /> Call Now
          </a>
          <a
            href={getWhatsAppUrl('Hello Shri Navrang Jewellers, please share today’s live gold and silver rates.')}
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            <MessageCircle size={14} /> WhatsApp
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default RatesModal;
