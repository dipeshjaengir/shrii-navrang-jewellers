import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, HeartHandshake, Gem, ArrowRight } from 'lucide-react';
import { SHOWROOM } from '../data/showroom';
import PhotoSlot from '../components/PhotoSlot';

const PILLARS = [
  { icon: ShieldCheck, title: 'BIS 916 Purity', text: 'Hallmarked gold with verifiable HUID.', bg: 'var(--surface-sage)', color: 'var(--sage-ink)' },
  { icon: Award, title: 'Fine Craftsmanship', text: 'Traditional artistry for every occasion.', bg: 'var(--surface-lavender)', color: 'var(--lavender-ink)' },
  { icon: HeartHandshake, title: 'Honest Value', text: 'Transparent weight & daily showroom rate.', bg: 'var(--gold-tint)', color: 'var(--gold-deep)' },
  { icon: Gem, title: '925 Silver', text: 'Pure sterling silver & festive gifting.', bg: 'var(--surface-silver)', color: 'var(--silver-deep)' },
];

const AboutUs = () => {
  return (
    <div>
      <section className="section bg-ivory" style={{ paddingTop: 36 }}>
        <div className="container split-grid">
          <PhotoSlot
            src={null}
            label="Showroom Heritage Photo"
            hint="public/images/about-heritage.jpg"
            aspectRatio="4 / 4.5"
            tone="sage"
            icon="camera"
          />

          <div>
            <div className="eyebrow eyebrow-sage">{SHOWROOM.managedBy}</div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', marginBottom: 16 }}>
              Over 100 Years of Trust
            </h2>
            <p style={{ fontSize: '0.94rem', color: 'var(--ink-muted)', marginBottom: 16 }}>
              Founded in {SHOWROOM.established} in Jhunjhunu, Rajasthan, {SHOWROOM.name} specializes in
              hallmarked gold, 925 sterling silver, and bridal jewellery.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, margin: '24px 0 28px' }}>
              {[
                { val: '1921', lbl: 'Established', bg: 'var(--gold-tint)' },
                { val: '916', lbl: 'Gold Purity', bg: 'var(--surface-blush)' },
                { val: '925', lbl: 'Silver', bg: 'var(--surface-silver)' },
              ].map((s) => (
                <div key={s.lbl} style={{ background: s.bg, borderRadius: 12, padding: '16px 12px', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 700 }}>{s.val}</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--ink-muted)', fontWeight: 600 }}>{s.lbl}</div>
                </div>
              ))}
            </div>
            <Link to="/collections" className="btn btn-gold">
              Browse Jewellery <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-compact bg-sage">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18 }}>
            {PILLARS.map(({ icon: Icon, title, text, bg, color }) => (
              <div
                key={title}
                style={{
                  background: '#fff',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 16,
                  padding: '26px 20px',
                  textAlign: 'center',
                }}
              >
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: bg, color, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <Icon size={22} />
                </div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: 4 }}>{title}</h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
