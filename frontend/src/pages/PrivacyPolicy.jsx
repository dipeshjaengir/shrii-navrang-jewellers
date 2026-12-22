import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SHOWROOM } from '../data/showroom';

const PrivacyPolicy = () => {
  return (
    <div>
      <section className="section bg-ivory" style={{ paddingTop: 36 }}>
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
