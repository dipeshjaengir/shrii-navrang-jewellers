import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Phone, ShieldCheck, MapPin } from 'lucide-react';
import { SHOWCASE_PIECES } from '../data/collections';
import { SHOWROOM, getWhatsAppUrl } from '../data/showroom';
import PhotoSlot from '../components/PhotoSlot';
import PieceCard, { getPieceTone } from '../components/PieceCard';

const PieceDetails = () => {
  const { id } = useParams();
  const piece = SHOWCASE_PIECES.find((item) => item.id === id) || SHOWCASE_PIECES[0];
  const tone = getPieceTone(piece);
  const related = SHOWCASE_PIECES.filter(
    (item) => item.id !== piece.id && (item.category === piece.category || item.material === piece.material)
  ).slice(0, 4);

  const displayTitle = piece.name || piece.category;
  const enquiryMessage = piece.name
    ? `Hello Shri Navrang Jewellers, I would like to enquire about "${piece.name}".`
    : `Hello Shri Navrang Jewellers, I would like to enquire about your ${piece.category} collection.`;

  const specs = [
    { label: 'Collection', value: piece.category, bg: 'var(--surface-sage)' },
    { label: 'Metal', value: piece.material, bg: 'var(--gold-tint)' },
    piece.weight ? { label: 'Weight', value: piece.weight, bg: 'var(--surface-silver)' } : null,
    piece.purity ? { label: 'Purity', value: piece.purity, bg: 'var(--surface-lavender)' } : null,
  ].filter(Boolean);

  return (
    <div className="bg-ivory section" style={{ paddingTop: 34 }}>
      <div className="container">
        <Link
          to="/collections"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.76rem',
            fontWeight: 600,
            color: 'var(--ink-muted)',
            marginBottom: 24,
          }}
        >
          <ArrowLeft size={15} /> Back to Catalogue
        </Link>

        {/* Main Showcase Card */}
        <div
          style={{
            background: '#fff',
            border: '1px solid var(--border-subtle)',
            borderRadius: 22,
            padding: '28px',
            boxShadow: 'var(--shadow-card)',
            marginBottom: 64,
          }}
        >
          <div className="split-grid" style={{ alignItems: 'center', gap: 40 }}>
            <PhotoSlot
              src={piece.image}
              alt={displayTitle}
              label={displayTitle}
              hint={piece.suggestedPath}
              aspectRatio="4 / 4.2"
              tone={tone}
              icon="camera"
            />

            <div>
              <div className="eyebrow">{piece.material}</div>
              <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)', marginBottom: 14 }}>
                {displayTitle}
              </h1>

              {/* Available Collection Details */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  margin: '22px 0 28px',
                }}
              >
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    style={{
                      background: spec.bg,
                      borderRadius: 12,
                      padding: '12px 14px',
                      border: '1px solid rgba(36,33,30,0.06)',
                    }}
                  >
                    <div style={{ fontSize: '0.62rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--ink-soft)' }}>
                      {spec.label}
                    </div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--ink)', marginTop: 2 }}>
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              {piece.description && (
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginBottom: 22 }}>
                  {piece.description}
                </p>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 22 }}>
                <a
                  href={getWhatsAppUrl(enquiryMessage, SHOWROOM.owners[0].whatsappRaw)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={15} /> Enquire on WhatsApp
                </a>
                <a href={`tel:${SHOWROOM.owners[0].phoneRaw}`} className="btn btn-gold">
                  <Phone size={15} /> Call Owner
                </a>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: '0.76rem', color: 'var(--ink-soft)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <ShieldCheck size={15} color="var(--gold-deep)" /> Available at showroom
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <MapPin size={15} color="var(--gold-deep)" /> {SHOWROOM.shortAddress}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <div className="section-head" style={{ marginBottom: 26 }}>
              <div>
                <div className="eyebrow eyebrow-blush">Explore More</div>
                <h2>More in Showcase</h2>
              </div>
              <Link to="/collections" className="btn btn-silver btn-sm">View All</Link>
            </div>
            <div className="pieces-grid">
              {related.map((item) => (
                <PieceCard key={item.id} piece={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PieceDetails;
