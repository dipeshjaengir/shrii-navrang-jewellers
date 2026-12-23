import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Homepage hero campaign slides (responsive WebP assets in /images/opt/).
// Slide 1 (index 0) is preloaded in index.html for optimal LCP.
export const HERO_BANNERS = [
  {
    id: 'model-04',
    image: '/images/opt/model-04-1280.webp',
    srcSet:
      '/images/opt/model-04-800.webp 800w, /images/opt/model-04-1280.webp 1280w, /images/opt/model-04-1600.webp 1600w',
    objectPosition: '50% 42%',
    tagline: 'Royal bridal grace',
    title: 'Bridal Heritage',
    cta: 'Explore Now',
    to: '/collections?category=Bridal%20Collection',
    scrim: 'linear-gradient(90deg, rgba(58, 18, 36, 0.72) 0%, rgba(58, 18, 36, 0.3) 40%, rgba(58, 18, 36, 0.04) 72%)',
  },
  {
    id: 'model-01',
    image: '/images/opt/model-01-1280.webp',
    srcSet:
      '/images/opt/model-01-800.webp 800w, /images/opt/model-01-1280.webp 1280w, /images/opt/model-01-1600.webp 1600w',
    objectPosition: '50% 24%',
    tagline: 'Shri Navrang Jewellers',
    title: 'Festive Silver',
    cta: 'Explore Now',
    to: '/collections?material=Silver',
    scrim: 'linear-gradient(90deg, rgba(42, 28, 48, 0.72) 0%, rgba(42, 28, 48, 0.32) 40%, rgba(42, 28, 48, 0.04) 72%)',
  },
  {
    id: 'model-02',
    image: '/images/opt/model-02-1280.webp',
    srcSet:
      '/images/opt/model-02-800.webp 800w, /images/opt/model-02-1280.webp 1280w, /images/opt/model-02-1600.webp 1600w',
    objectPosition: '50% 42%',
    tagline: 'Crafted in Rajasthan',
    title: 'Statement Silver',
    cta: 'Explore Now',
    to: '/collections?material=Silver',
    scrim: 'linear-gradient(90deg, rgba(24, 40, 52, 0.7) 0%, rgba(24, 40, 52, 0.28) 40%, rgba(24, 40, 52, 0.04) 72%)',
  },
  {
    id: 'model-03',
    image: '/images/opt/model-03-1280.webp',
    srcSet:
      '/images/opt/model-03-800.webp 800w, /images/opt/model-03-1280.webp 1280w, /images/opt/model-03-1600.webp 1600w',
    objectPosition: '50% 32%',
    tagline: 'Timeless heritage',
    title: 'Signature Collection',
    cta: 'Explore Now',
    to: '/collections',
    scrim: 'linear-gradient(90deg, rgba(44, 34, 24, 0.72) 0%, rgba(44, 34, 24, 0.3) 40%, rgba(44, 34, 24, 0.04) 72%)',
  },
];

const HERO_SIZES = '(max-width: 600px) 96vw, 82vw';

const HeroShowcase = () => {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [loadedSlides, setLoadedSlides] = useState(() => new Set([0, 1, HERO_BANNERS.length - 1]));
  const touchStartX = useRef(null);
  const count = HERO_BANNERS.length;

  const markNeighborsLoaded = useCallback(
    (index) => {
      const prevIdx = (index - 1 + count) % count;
      const nextIdx = (index + 1) % count;
      setLoadedSlides((prev) => {
        if (prev.has(index) && prev.has(prevIdx) && prev.has(nextIdx)) return prev;
        const nextSet = new Set(prev);
        nextSet.add(index);
        nextSet.add(prevIdx);
        nextSet.add(nextIdx);
        return nextSet;
      });
    },
    [count]
  );

  const goTo = useCallback(
    (index) => {
      const normalized = ((index % count) + count) % count;
      setActive(normalized);
      markNeighborsLoaded(normalized);
    },
    [count, markNeighborsLoaded]
  );

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (isPaused) return undefined;
    const id = setInterval(() => {
      setActive((prevIdx) => {
        const nextIdx = (prevIdx + 1) % count;
        markNeighborsLoaded(nextIdx);
        return nextIdx;
      });
    }, 5500);
    return () => clearInterval(id);
  }, [isPaused, count, markNeighborsLoaded]);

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
          const isFirst = idx === 0;
          const shouldRenderImg = isFirst || loadedSlides.has(idx);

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
              {shouldRenderImg && (
                <img
                  src={banner.image}
                  srcSet={banner.srcSet}
                  sizes={HERO_SIZES}
                  alt={banner.title}
                  className="campaign-img"
                  style={{ objectPosition: banner.objectPosition || 'center center' }}
                  width="1280"
                  height="1920"
                  loading={isFirst ? 'eager' : 'lazy'}
                  fetchPriority={isFirst ? 'high' : 'low'}
                  decoding={isFirst ? 'sync' : 'async'}
                  draggable="false"
                />
              )}
              {banner.showOverlay !== false && (
                <>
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
                </>
              )}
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
              aria-label={`Show slide ${idx + 1}`}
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
