import React from 'react';
import { Camera, Gem } from 'lucide-react';

const PhotoSlot = ({
  src,
  srcSet,
  sizes,
  alt,
  label = 'Jewellery Photo',
  hint = '',
  aspectRatio = '4 / 5',
  tone = 'gold',
  className = '',
  style = {},
  objectPosition = 'center center',
  icon = 'gem',
}) => {
  const Icon = icon === 'camera' ? Camera : Gem;
  const toneClass = `photo-slot-${tone}`;

  return (
    <div
      className={`photo-slot ${toneClass} ${className}`}
      style={{ aspectRatio, ...style }}
    >
      {src ? (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt || label}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          style={{ objectPosition }}
        />
      ) : (
        <>
          <span className="photo-slot-frame" aria-hidden="true" />
          <div className="photo-slot-inner">
            <div className="photo-slot-icon">
              <Icon size={22} strokeWidth={1.6} />
            </div>
            <div className="photo-slot-label">{label}</div>
          </div>
        </>
      )}
    </div>
  );
};

export default PhotoSlot;
