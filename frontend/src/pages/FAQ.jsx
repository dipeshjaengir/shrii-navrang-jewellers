import React, { useState } from 'react';
import { ChevronDown, Phone, MessageCircle } from 'lucide-react';
import { FAQ_CATEGORIES, SHOWROOM, getWhatsAppUrl } from '../data/showroom';

const FAQ = () => {
  const [openKey, setOpenKey] = useState('0-0');

  return (
    <div>
      <section
        style={{
          padding: '58px 0 46px',
          textAlign: 'center',
          background: 'linear-gradient(125deg, var(--surface-blush) 0%, var(--surface-ivory) 50%, var(--surface-lavender) 100%)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div className="eyebrow eyebrow-blush">Quick Answers</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)' }}>FAQ</h1>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container" style={{ maxWidth: 820 }}>
          {FAQ_CATEGORIES.map((category, catIdx) => (
            <div key={category.title} style={{ marginBottom: 38 }}>
              <h2 style={{ fontSize: '1.75rem', marginBottom: 14 }}>{category.title}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {category.items.map((item, idx) => {
                  const key = `${catIdx}-${idx}`;
                  const isOpen = openKey === key;
                  return (
                    <div
                      key={item.q}
                      style={{
                        background: isOpen ? 'var(--surface-sage)' : '#fff',
                        border: `1px solid ${isOpen ? 'rgba(70,101,75,0.28)' : 'var(--border-subtle)'}`,
                        borderRadius: 14,
                        overflow: 'hidden',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        style={{
                          width: '100%',
                          padding: '16px 20px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          textAlign: 'left',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          color: 'var(--ink)',
                        }}
                      >
                        <span>{item.q}</span>
                        <ChevronDown size={17} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
                      </button>
                      {isOpen && (
                        <div style={{ padding: '0 20px 18px', fontSize: '0.84rem', color: 'var(--ink-muted)', lineHeight: 1.65 }}>
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div
            style={{
              background: 'var(--gold-tint)',
              border: '1px solid var(--gold-line)',
              borderRadius: 18,
              padding: '28px',
              textAlign: 'center',
            }}
          >
            <h3 style={{ fontSize: '1.7rem', marginBottom: 12 }}>Need Quick Help?</h3>
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10 }}>
              <a href={`tel:${SHOWROOM.owners[0].phoneRaw}`} className="btn btn-gold btn-sm">
                <Phone size={14} /> {SHOWROOM.owners[0].phoneDisplay}
              </a>
              <a href={getWhatsAppUrl('Hello Shri Navrang Jewellers, I have a quick question.')} target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-sm">
                <MessageCircle size={14} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
