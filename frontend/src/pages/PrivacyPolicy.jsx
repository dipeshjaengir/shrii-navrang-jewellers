import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SHOWROOM } from '../data/showroom';

const PrivacyPolicy = () => {
  return (
    <div>
      <section
        style={{
          padding: '58px 0 46px',
          textAlign: 'center',
          background: 'linear-gradient(125deg, var(--surface-silver) 0%, var(--surface-ivory) 50%, var(--surface-sage) 100%)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div className="eyebrow eyebrow-silver">Transparency</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)' }}>Privacy Notice</h1>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container" style={{ maxWidth: 760, fontSize: '0.9rem', color: 'var(--ink-muted)', lineHeight: 1.75 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--sage-ink)', fontWeight: 700, marginBottom: 20 }}>
            <ShieldCheck size={20} /> Showroom Showcase — No Online Payments or Accounts
          </div>
          <p style={{ marginBottom: 16 }}>
            This website showcases jewellery collections for {SHOWROOM.name}, {SHOWROOM.address}. We do not
            process online orders, carts, deliveries, or payments here.
          </p>
          <p>
            When you use Call or WhatsApp links, you contact our showroom owners directly.
            For questions, please call {SHOWROOM.owners[0].phoneDisplay} or reach us on WhatsApp.
          </p>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
