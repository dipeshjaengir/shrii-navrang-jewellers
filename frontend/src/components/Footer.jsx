import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowUpRight } from 'lucide-react';
import { SHOWROOM } from '../data/showroom';

const Footer = () => {
  return (
    <footer
      className="site-footer"
      style={{
        background: 'linear-gradient(135deg, var(--surface-cream) 0%, var(--surface-lavender) 52%, var(--surface-silver) 100%)',
        color: 'var(--ink-muted)',
        borderTop: '1px solid var(--gold-line)',
        padding: '64px 0 28px',
        fontSize: '0.84rem',
      }}
    >
      <div className="container">
        <div
          className="footer-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '36px',
            marginBottom: '44px',
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <img src="/logo-opt.webp" alt={SHOWROOM.name} width="46" height="46" loading="lazy" decoding="async" style={{ height: 46, width: 'auto' }} />
              <div>
                <h4 style={{ fontSize: '1.3rem', color: 'var(--ink)', lineHeight: 1.05 }}>
                  {SHOWROOM.name}
                </h4>
                <span style={{ fontSize: '0.56rem', color: 'var(--gold-deep)', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700 }}>
                  {SHOWROOM.tagline}
                </span>
              </div>
            </div>
            <p style={{ fontSize: '0.8rem', marginBottom: 14 }}>
              Since {SHOWROOM.established} • {SHOWROOM.managedBy}
            </p>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: 'rgba(255,255,255,0.75)',
                border: '1px solid var(--gold-line)',
                padding: '6px 12px',
                borderRadius: 999,
                fontSize: '0.68rem',
                fontWeight: 700,
                color: 'var(--gold-deep)',
              }}
            >
              <ShieldCheck size={14} /> BIS 916 Hallmarked
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink)', marginBottom: 16 }}>
              Explore
            </h4>
            <ul className="footer-links" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { to: '/', label: 'Home' },
                { to: '/collections', label: 'Collections' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact Us' },
                { to: '/faq', label: 'FAQ' },
                { to: '/privacy', label: 'Privacy Policy' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--gold-deep)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--ink-muted)'; }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="footer-bottom"
          style={{
            borderTop: '1px solid rgba(36,33,30,0.08)',
            paddingTop: 20,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 10,
            fontSize: '0.74rem',
            color: 'var(--ink-soft)',
          }}
        >
          <span>© {new Date().getFullYear()} {SHOWROOM.name}</span>
          <span>Jhunjhunu, Rajasthan • Since {SHOWROOM.established}</span>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(36,33,30,0.06)',
            marginTop: 16,
            paddingTop: 14,
            textAlign: 'center',
            fontSize: '0.74rem',
            color: 'var(--ink-soft)',
          }}
        >
          Designed &amp; Developed by{' '}
          <a
            href="https://wa.me/917742111581"
            target="_blank"
            rel="noreferrer"
            style={{
              color: 'var(--gold-deep)',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3,
              verticalAlign: 'bottom',
            }}
          >
            Dipesh Jangir <ArrowUpRight size={13} strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
