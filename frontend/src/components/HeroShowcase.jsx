import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Homepage hero campaign banners (8 total slides).
// All 5 previous campaign banners + 3 actual model photoshoot photographs.
// Replace any image file inside: frontend/public/images/hero/ (or hero/models/)
export const HERO_BANNERS = [
  {
    id: 'model-04',
    image: '/images/hero/models/model-04.jpg',
    objectPosition: '50% 42%',
    tagline: 'Royal bridal grace',
    title: 'Bridal Heritage',
    cta: 'Explore Now',
    to: '/collections?category=Bridal%20Collection',
    scrim: 'linear-gradient(90deg, rgba(58, 18, 36, 0.72) 0%, rgba(58, 18, 36, 0.3) 40%, rgba(58, 18, 36, 0.04) 72%)',
  },
  {
    id: 'model-01',
    image: '/images/hero/models/model-01.jpg',
    objectPosition: '50% 24%',
    tagline: 'Shri Navrang Jewellers',
    title: 'Festive Silver',
    cta: 'Explore Now',
    to: '/collections?material=Silver',
    scrim: 'linear-gradient(90deg, rgba(42, 28, 48, 0.72) 0%, rgba(42, 28, 48, 0.32) 40%, rgba(42, 28, 48, 0.04) 72%)',
  },
  {
    id: 'model-02',
    image: '/images/hero/models/model-02.jpg',
    objectPosition: '50% 42%',
    tagline: 'Crafted in Rajasthan',
    title: 'Statement Silver',
    cta: 'Explore Now',
    to: '/collections?material=Silver',
    scrim: 'linear-gradient(90deg, rgba(24, 40, 52, 0.7) 0%, rgba(24, 40, 52, 0.28) 40%, rgba(24, 40, 52, 0.04) 72%)',
  },
  {
    id: 'model-03',
    image: '/images/hero/models/model-03.jpg',
    objectPosition: '50% 32%',
    tagline: 'Timeless heritage',
    title: 'Signature Collection',
    cta: 'Explore Now',
    to: '/collections',
    scrim: 'linear-gradient(90deg, rgba(44, 34, 24, 0.72) 0%, rgba(44, 34, 24, 0.3) 40%, rgba(44, 34, 24, 0.04) 72%)',
  },
  {
    id: 'gold-necklace',
    image: '/images/hero/banner-gold-necklace.jpg',
    objectPosition: 'center center',
    tagline: 'Pure 22K BIS Hallmarked',
    title: 'Signature Gold Necklaces',
    cta: 'Explore Now',
    to: '/collections?material=Gold',
    scrim: 'linear-gradient(90deg, rgba(54, 38, 12, 0.76) 0%, rgba(54, 38, 12, 0.38) 42%, rgba(54, 38, 12, 0.04) 75%)',
  },
  {
    id: 'traditional-gold',
    image: '/images/hero/banner-traditional-gold.jpg',
    objectPosition: 'center center',
    tagline: 'Timeless Shekhawati artistry',
    title: 'Traditional Gold',
    cta: 'Explore Now',
    to: '/collections?category=Gold%20Jewellery',
    scrim: 'linear-gradient(90deg, rgba(34, 52, 38, 0.76) 0%, rgba(34, 52, 38, 0.38) 42%, rgba(34, 52, 38, 0.04) 75%)',
  },
  {
    id: 'silver',
    image: '/images/hero/banner-silver.jpg',
    objectPosition: 'center center',
    tagline: 'Luminous 925 sterling silver',
    title: 'Silver Elegance',
    cta: 'Explore Now',
    to: '/collections?material=Silver',
    scrim: 'linear-gradient(90deg, rgba(38, 44, 62, 0.78) 0%, rgba(38, 44, 62, 0.4) 42%, rgba(38, 44, 62, 0.04) 75%)',
  },
  {
    id: 'closeup',
    image: '/images/hero/banner-closeup.jpg',
    objectPosition: 'center center',
    tagline: 'Crafted since 1921 • Jhunjhunu',
    title: 'Shri Navrang Jewellers',
    cta: 'View Collections',
    to: '/collections',
    scrim: 'linear-gradient(90deg, rgba(58, 32, 42, 0.76) 0%, rgba(58, 32, 42, 0.38) 42%, rgba(58, 32, 42, 0.04) 75%)',
  },
];

const HeroShowcase = () => {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);
  const count = HERO_BANNERS.length;

  const goTo = useCallback(
    (index) => {
      setActive(((index % count) + count) % count);
    },
    [count]
  );

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (isPaused) return undefined;
    const id = setInterval(() => {
      setActive((prevIdx) => (prevIdx + 1) % count);
    }, 5500);
    return () => clearInterval(id);
  }, [isPaused, count]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(dx) > 45) {
        if (dx < 0) next();
        else prev();
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const getOffset = (idx) => {
    let diff = idx - active;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      className="campaign-hero"
      aria-label="Featured jewellery campaigns"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="campaign-stage">
        {HERO_BANNERS.map((banner, idx) => {
          const offset = getOffset(idx);
          const isActive = offset === 0;
          const isVisible = Math.abs(offset) <= 1;

          return (
            <div
              key={banner.id}
              className={`campaign-slide ${isActive ? 'is-active' : ''}`}
              style={{
                transform: `translateX(calc(-50% + ${offset} * (var(--slide-w) + var(--slide-gap))))`,
                opacity: isVisible ? (isActive ? 1 : 0.92) : 0,
                pointerEvents: isVisible ? 'auto' : 'none',
                zIndex: isActive ? 3 : 2,
              }}
              aria-hidden={!isActive}
              onClick={() => {
                if (!isActive) goTo(idx);
              }}
            >
              <img
                src={banner.image}
                alt={banner.title}
                className="campaign-img"
                style={{ objectPosition: banner.objectPosition || 'center center' }}
                draggable="false"
                decoding="async"
              />
              <div className="campaign-scrim" style={{ background: banner.scrim }} />

              <div className="campaign-copy">
                <p className="campaign-tagline">{banner.tagline}</p>
                <h1 className="campaign-title">{banner.title}</h1>
                <Link
                  to={banner.to}
                  className="campaign-cta"
                  onClick={(e) => e.stopPropagation()}
                  tabIndex={isActive ? 0 : -1}
                >
                  {banner.cta}
                </Link>
              </div>
            </div>
          );
        })}

        {/* Left / Right Navigation Arrows */}
        <button
          type="button"
          className="campaign-arrow campaign-arrow-prev"
          onClick={prev}
          aria-label="Previous banner"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          className="campaign-arrow campaign-arrow-next"
          onClick={next}
          aria-label="Next banner"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Diamond Pagination Dots Below Banner */}
      <div className="campaign-dots" role="tablist" aria-label="Banner slides">
        {HERO_BANNERS.map((banner, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={banner.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show ${banner.title}`}
              className={`campaign-dot ${isActive ? 'is-active' : ''}`}
              onClick={() => goTo(idx)}
            />
          );
        })}
      </div>
    </section>
  );
};

export default HeroShowcase;
