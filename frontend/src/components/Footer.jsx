import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ShieldCheck, MessageCircle, ArrowUpRight } from 'lucide-react';
import { SHOWROOM, getWhatsAppUrl } from '../data/showroom';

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

          {/* Owners */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink)', marginBottom: 16 }}>
              Direct Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {SHOWROOM.owners.map((owner) => (
                <div key={owner.phoneRaw}>
                  <div style={{ color: 'var(--ink)', fontWeight: 600, fontSize: '0.82rem' }}>{owner.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
                    <a href={`tel:${owner.phoneRaw}`} style={{ color: 'var(--gold-deep)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.78rem' }}>
                      <Phone size={13} /> {owner.phoneDisplay}
                    </a>
                    <a
                      href={getWhatsAppUrl(owner.whatsappRaw)}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: 'var(--whatsapp-dark)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.74rem' }}
                    >
                      <MessageCircle size={13} /> WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink)', marginBottom: 16 }}>
              Visit Showroom
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 14 }}>
              {SHOWROOM.branches.map((branch) => (
                <div key={branch.name} style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.8rem' }}>
                  <div style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
                    <MapPin size={16} color="var(--gold-deep)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>
                      <strong style={{ display: 'block', color: 'var(--ink)', fontSize: '0.78rem' }}>{branch.name}</strong>
                      {branch.address}
                    </span>
                  </div>
                  <div style={{ paddingLeft: 25 }}>
                    <a
                      href={branch.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-silver btn-sm"
                    >
                      View on Google Maps
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 9, alignItems: 'flex-start', fontSize: '0.8rem' }}>
              <Clock size={15} color="var(--gold-deep)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                {SHOWROOM.hours.days}: {SHOWROOM.hours.time}
                <br />
                ({SHOWROOM.hours.closedNote})
              </span>
            </div>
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
