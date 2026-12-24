import React from 'react';
import { Link } from 'react-router-dom';
import {
  Coins,
  Phone,
  MessageCircle,
  MapPin,
  ArrowRight,
  Clock,
  ShieldCheck,
  Award,
  HeartHandshake,
  Gem,
} from 'lucide-react';
import { SHOWROOM, getWhatsAppUrl } from '../data/showroom';
import HeroShowcase from '../components/HeroShowcase';
import PhotoSlot from '../components/PhotoSlot';

const FEATURED_COLLECTIONS = [
  {
    id: 'gold',
    title: 'Gold Jewellery',
    image: '/images/opt/banner-gold-necklace-1100.webp',
    srcSet: '/images/opt/banner-gold-necklace-640.webp 640w, /images/opt/banner-gold-necklace-1100.webp 1100w',
    sizes: '(max-width: 860px) 94vw, 48vw',
    objectPosition: '68% center',
    tone: 'gold',
    to: '/collections?material=Gold',
    isMain: true,
  },
  {
    id: 'bridal',
    title: 'Bridal Jewellery',
    image: '/images/opt/featured-bridal-1100.webp',
    srcSet: '/images/opt/featured-bridal-640.webp 640w, /images/opt/featured-bridal-1100.webp 1100w',
    sizes: '(max-width: 860px) 94vw, 46vw',
    objectPosition: 'center center',
    tone: 'blush',
    to: '/collections?category=Bridal%20Collection',
  },
  {
    id: 'silver',
    title: 'Silver Jewellery',
    image: '/images/opt/banner-silver-1100.webp',
    srcSet: '/images/opt/banner-silver-640.webp 640w, /images/opt/banner-silver-1100.webp 1100w',
    sizes: '(max-width: 860px) 94vw, 46vw',
    objectPosition: '68% center',
    tone: 'silver',
    to: '/collections?material=Silver',
  },
];

const CAT_SIZES = '(max-width: 600px) 46vw, (max-width: 860px) 46vw, 24vw';

const CATEGORY_TILES = [
  { name: 'Gold Jewellery', image: '/images/opt/banner-gold-necklace-640.webp', srcSet: '/images/opt/banner-gold-necklace-640.webp 640w, /images/opt/banner-gold-necklace-1100.webp 1100w', sizes: CAT_SIZES, objectPosition: '70% center', tone: 'gold', to: '/collections?material=Gold' },
  { name: 'Silver Jewellery', image: '/images/opt/banner-silver-640.webp', srcSet: '/images/opt/banner-silver-640.webp 640w, /images/opt/banner-silver-1100.webp 1100w', sizes: CAT_SIZES, objectPosition: '68% center', tone: 'silver', to: '/collections?material=Silver' },
  { name: 'Bridal Jewellery', image: '/images/opt/cat-bridal-480.webp', srcSet: '/images/opt/cat-bridal-480.webp 480w, /images/opt/cat-bridal-760.webp 760w', sizes: CAT_SIZES, objectPosition: 'center center', tone: 'blush', to: '/collections?category=Bridal%20Collection' },
  { name: 'Earrings', image: '/images/opt/cat-earrings-480.webp', srcSet: '/images/opt/cat-earrings-480.webp 480w, /images/opt/cat-earrings-760.webp 760w', sizes: CAT_SIZES, objectPosition: 'center center', tone: 'sage', to: '/collections?category=Earrings' },
  { name: 'Necklaces', image: '/images/opt/cat-necklaces-480.webp', srcSet: '/images/opt/cat-necklaces-480.webp 480w, /images/opt/cat-necklaces-760.webp 760w', sizes: CAT_SIZES, objectPosition: 'center center', tone: 'lavender', to: '/collections?category=Necklaces' },
  { name: 'Finger Rings', image: '/images/opt/cat-rings-480.webp', srcSet: '/images/opt/cat-rings-480.webp 480w, /images/opt/cat-rings-760.webp 760w', sizes: CAT_SIZES, objectPosition: 'center center', tone: 'gold', to: '/collections?category=Finger%20Rings' },
  { name: 'Bangles', image: '/images/opt/banner-traditional-gold-640.webp', srcSet: '/images/opt/banner-traditional-gold-640.webp 640w, /images/opt/banner-traditional-gold-1100.webp 1100w', sizes: CAT_SIZES, objectPosition: '68% center', tone: 'sage', to: '/collections?category=Bangles' },
  { name: 'Pendants', image: '/images/opt/cat-pendants-480.webp', srcSet: '/images/opt/cat-pendants-480.webp 480w, /images/opt/cat-pendants-760.webp 760w', sizes: CAT_SIZES, objectPosition: 'center center', tone: 'lavender', to: '/collections?category=Pendants' },
];

const WHY_CHOOSE_US = [
  { icon: ShieldCheck, title: 'BIS 916 Hallmarked', text: 'Verified purity on gold.', bg: 'var(--surface-sage)', color: 'var(--sage-ink)' },
  { icon: Gem, title: '925 Sterling Silver', text: 'Classic silver craftsmanship.', bg: 'var(--surface-silver)', color: 'var(--silver-deep)' },
  { icon: Award, title: 'Since 1921', text: 'Trusted across generations.', bg: 'var(--gold-tint)', color: 'var(--gold-deep)' },
  { icon: HeartHandshake, title: 'Direct Guidance', text: 'Personal family assistance.', bg: 'var(--surface-lavender)', color: 'var(--lavender-ink)' },
];

const Home = ({ rates, ratesStatus }) => {
  const formatRate = (value) =>
    typeof value === 'number' ? `₹${value.toLocaleString('en-IN')}` : '—';

  return (
    <div>
      {/* 1. Approved Hero Carousel (Untouched) */}
      <HeroShowcase />

      {/* 2. Compact Today's Rates Strip */}
      <section className="bg-silver" style={{ padding: '15px 0', borderBottom: '1px solid var(--silver-line)' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--gold-deep)',
            }}
          >
            <Coins size={15} /> Today&apos;s Rates
          </span>

          {rates ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22, alignItems: 'center' }}>
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                22KT Gold – <strong style={{ color: 'var(--ink)', fontSize: '1.08rem', marginLeft: 2 }}>{formatRate(rates.gold22k)}</strong>
              </span>
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                18KT Gold – <strong style={{ color: 'var(--ink)', fontSize: '1.08rem', marginLeft: 2 }}>{formatRate(rates.gold18k)}</strong>
              </span>
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                Silver – <strong style={{ color: 'var(--silver-deep)', fontSize: '1.08rem', marginLeft: 2 }}>{formatRate(rates.silver)}</strong>
              </span>
              {ratesStatus === 'unavailable' && (
                <span style={{ fontSize: '0.72rem', color: 'var(--ink-soft)' }}>
                  (Showing last saved rates)
                </span>
              )}
            </div>
          ) : (
            <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
              {ratesStatus === 'loading'
                ? 'Loading live showroom rates...'
                : 'Live rates temporarily unavailable — please enquire on WhatsApp.'}
            </span>
          )}
        </div>
      </section>

      {/* 3. Featured Collections — Asymmetrical Editorial Grid */}
      <section className="section bg-ivory">
        <div className="container">
          <div className="section-head-center" style={{ marginBottom: 40 }}>
            <h2>Featured Collections</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginTop: 6 }}>
              Explore our signature gold, silver, and bridal showcase
            </p>
          </div>

          <div className="featured-bento">
            {FEATURED_COLLECTIONS.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className={`featured-tile ${item.isMain ? 'featured-bento-main' : ''}`}
              >
                <PhotoSlot
                  src={item.image}
                  srcSet={item.srcSet}
                  sizes={item.sizes}
                  alt={item.title}
                  label={item.title}
                  tone={item.tone}
                  aspectRatio="auto"
                  objectPosition={item.objectPosition}
                  icon="camera"
                  style={{ width: '100%', height: '100%', borderRadius: 16, border: 'none' }}
                />
                <div className="featured-tile-label">
                  <span className="featured-tile-pill">{item.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Shop by Categories — 4-Column Square Image Grid */}
      <section className="section bg-cream" style={{ borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="section-head-center" style={{ marginBottom: 42 }}>
            <h2>Shop by Categories</h2>
          </div>

          <div className="category-grid-8">
            {CATEGORY_TILES.map((cat) => (
              <Link key={cat.name} to={cat.to} className="category-tile">
                <PhotoSlot
                  src={cat.image}
                  srcSet={cat.srcSet}
                  sizes={cat.sizes}
                  alt={cat.name}
                  label={cat.name}
                  tone={cat.tone}
                  aspectRatio="1 / 1.04"
                  objectPosition={cat.objectPosition}
                  icon="camera"
                  style={{ width: '100%', borderRadius: 14 }}
                />
                <span className="category-tile-name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. About Shri Navrang Jewellers */}
      <section className="section bg-sage">
        <div className="container split-grid">
          <PhotoSlot
            src={null}
            label="Our Showroom"
            hint="public/images/about-showroom.jpg"
            tone="sage"
            aspectRatio="4 / 3.4"
            icon="camera"
          />

          <div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)', marginBottom: 14 }}>
              About {SHOWROOM.name}
            </h2>
            <p style={{ fontSize: '0.94rem', color: 'var(--ink-muted)', marginBottom: 24, maxWidth: 460 }}>
              Serving Jhunjhunu since {SHOWROOM.established}, managed by {SHOWROOM.managedBy}. Dedicated to hallmarked gold, 925 sterling silver, and trusted family service.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 26 }}>
              {[
                { val: '1921', lbl: 'Established' },
                { val: '916', lbl: 'BIS Gold' },
                { val: '925', lbl: 'Silver' },
              ].map((stat) => (
                <div
                  key={stat.lbl}
                  style={{
                    background: 'rgba(255,255,255,0.82)',
                    border: '1px solid rgba(70,101,75,0.18)',
                    borderRadius: 12,
                    padding: '12px 20px',
                    textAlign: 'center',
                    minWidth: 92,
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--ink)' }}>
                    {stat.val}
                  </div>
                  <div style={{ fontSize: '0.66rem', fontWeight: 600, color: 'var(--sage-ink)' }}>{stat.lbl}</div>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn btn-gold btn-sm">
              About Us <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="section-compact bg-lavender">
        <div className="container">
          <div className="section-head-center" style={{ marginBottom: 32 }}>
            <h2>Why Choose Us</h2>
          </div>

          <div className="why-grid">
            {WHY_CHOOSE_US.map(({ icon: Icon, title, text, bg, color }) => (
              <div key={title} className="why-card">
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: '50%',
                    background: bg,
                    color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 14px',
                  }}
                >
                  <Icon size={22} />
                </div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: 4 }}>{title}</h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact Us */}
      <section className="section-compact bg-ivory" style={{ borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="section-head-center" style={{ marginBottom: 28 }}>
            <h2>Contact Us</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {SHOWROOM.owners.map((owner, idx) => (
              <div
                key={owner.phoneRaw}
                style={{
                  background: idx === 0 ? 'var(--gold-tint)' : 'var(--surface-silver)',
                  border: `1px solid ${idx === 0 ? 'var(--gold-line)' : 'var(--silver-line)'}`,
                  borderRadius: 16,
                  padding: '26px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: 6,
                }}
              >
                <h3 style={{ fontSize: '1.7rem' }}>{owner.name}</h3>
                <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--ink-muted)', marginBottom: 10 }}>
                  {owner.phoneDisplay}
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <a href={`tel:${owner.phoneRaw}`} className="btn btn-dark btn-sm">
                    <Phone size={13} /> Call
                  </a>
                  <a
                    href={getWhatsAppUrl(owner.whatsappRaw)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-whatsapp btn-sm"
                  >
                    <MessageCircle size={13} /> WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Visit Our Showroom */}
      <section className="bg-blush" style={{ padding: '40px 0', borderTop: '1px solid rgba(156,86,107,0.16)' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h3 style={{ fontSize: '1.85rem', marginBottom: 2 }}>Visit Our Showroom</h3>
            {SHOWROOM.branches.map((branch) => (
              <div
                key={branch.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  flexWrap: 'wrap',
                  fontSize: '0.84rem',
                  color: 'var(--ink-muted)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={15} color="var(--blush-ink)" />
                  <strong style={{ color: 'var(--ink)' }}>{branch.name}:</strong> {branch.address}
                </span>
                <a
                  href={branch.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-silver btn-sm"
                >
                  <MapPin size={13} /> View on Google Maps
                </a>
              </div>
            ))}
            <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <Clock size={14} color="var(--blush-ink)" /> {SHOWROOM.hours.days}, {SHOWROOM.hours.time} ({SHOWROOM.hours.closedNote})
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-gold btn-sm">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
