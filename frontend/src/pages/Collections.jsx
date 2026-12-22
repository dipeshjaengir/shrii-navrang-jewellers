import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageCircle, Search, Camera } from 'lucide-react';
import { SHOWCASE_PIECES, CATEGORIES, MATERIALS } from '../data/collections';
import { getWhatsAppUrl } from '../data/showroom';
import PieceCard from '../components/PieceCard';

const Collections = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [material, setMaterial] = useState(searchParams.get('material') || 'All');
  const [query, setQuery] = useState(searchParams.get('search') || '');

  useEffect(() => {
    setCategory(searchParams.get('category') || 'All');
    setMaterial(searchParams.get('material') || 'All');
    setQuery(searchParams.get('search') || '');
  }, [searchParams]);

  const updateFilter = (nextCat, nextMat, nextQ = query) => {
    setCategory(nextCat);
    setMaterial(nextMat);
    const params = {};
    if (nextCat !== 'All') params.category = nextCat;
    if (nextMat !== 'All') params.material = nextMat;
    if (nextQ.trim()) params.search = nextQ.trim();
    setSearchParams(params);
  };

  const filtered = useMemo(() => {
    return SHOWCASE_PIECES.filter((piece) => {
      const catMatch = category === 'All' || piece.category === category;
      const matMatch = material === 'All' || piece.material === material;
      const q = query.trim().toLowerCase();
      const qMatch =
        !q ||
        (piece.name || '').toLowerCase().includes(q) ||
        piece.category.toLowerCase().includes(q) ||
        piece.material.toLowerCase().includes(q);
      return catMatch && matMatch && qMatch;
    });
  }, [category, material, query]);

  return (
    <div>
      {/* Filter Bar + Spacious Catalogue Grid (starts directly with collections) */}
      <section className="section bg-ivory" style={{ paddingTop: 28 }}>
        <div className="container">
          {/* Search & Metal Filters */}
          <div
            style={{
              background: '#fff',
              border: '1px solid var(--border-subtle)',
              borderRadius: 16,
              padding: '16px 18px',
              boxShadow: 'var(--shadow-xs)',
              marginBottom: 28,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
              <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: 360 }}>
                <Search
                  size={15}
                  color="var(--ink-soft)"
                  style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Search choker, ring, payal, jhumka..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    updateFilter(category, material, e.target.value);
                  }}
                  style={{ paddingLeft: 38, paddingTop: 10, paddingBottom: 10, borderRadius: 999 }}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {MATERIALS.map((mat) => {
                  const active = material === mat;
                  return (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => updateFilter(category, mat)}
                      style={{
                        padding: '7px 15px',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        borderRadius: 999,
                        cursor: 'pointer',
                        border: `1px solid ${active ? 'var(--gold)' : 'var(--silver-line)'}`,
                        background: active ? 'var(--gold-tint)' : 'var(--surface-silver)',
                        color: active ? 'var(--gold-deep)' : 'var(--ink-muted)',
                      }}
                    >
                      {mat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => updateFilter(cat, material)}
                    style={{
                      padding: '6px 14px',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      borderRadius: 999,
                      cursor: 'pointer',
                      border: `1px solid ${active ? 'rgba(70,101,75,0.35)' : 'transparent'}`,
                      background: active ? 'var(--surface-sage)' : 'transparent',
                      color: active ? 'var(--sage-ink)' : 'var(--ink-muted)',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontSize: '0.74rem',
              color: 'var(--ink-soft)',
              marginBottom: 22,
            }}
          >
            <Camera size={14} color="var(--gold-deep)" /> Add your photos in <code>public/images/</code> &amp; update <code>src/data/collections.js</code>
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '64px 20px', background: 'var(--surface-lavender)', borderRadius: 18 }}>
              <h3 style={{ fontSize: '1.8rem', marginBottom: 12 }}>No matching items</h3>
              <button type="button" className="btn btn-gold btn-sm" onClick={() => updateFilter('All', 'All', '')}>
                Show All Pieces
              </button>
            </div>
          ) : (
            <div className="pieces-grid">
              {filtered.map((piece) => (
                <PieceCard key={piece.id} piece={piece} />
              ))}
            </div>
          )}

          {/* Compact Custom Order Strip */}
          <div
            style={{
              marginTop: 56,
              padding: '32px 28px',
              background: 'linear-gradient(135deg, var(--surface-blush) 0%, var(--surface-lavender) 100%)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 18,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 18,
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.85rem', marginBottom: 4 }}>Custom Design Enquiry?</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                Send any design photo on WhatsApp for custom gold or silver crafting.
              </p>
            </div>
            <a
              href={getWhatsAppUrl('Hello Shri Navrang Jewellers, I would like to request a custom jewellery design.')}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={15} /> WhatsApp Owner
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Collections;
