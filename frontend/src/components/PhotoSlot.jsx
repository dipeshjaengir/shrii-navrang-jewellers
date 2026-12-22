import React from 'react';
import { Camera, Gem } from 'lucide-react';

const PhotoSlot = ({
  src,
  alt,
  label = 'Jewellery Photo',
  hint = '',
  aspectRatio = '4 / 5',
  tone = 'gold',
  className = '',
  style = {},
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
        <img src={src} alt={alt || label} loading="lazy" />
      ) : (
        <>
          <span className="photo-slot-frame" aria-hidden="true" />
          <div className="photo-slot-inner">
            <div className="photo-slot-icon">
              <Icon size={22} strokeWidth={1.6} />
            </div>
            <div className="photo-slot-label">{label}</div>
            {hint && <div className="photo-slot-hint">{hint}</div>}
          </div>
        </>
      )}
    </div>
  );
};

export default PhotoSlot;
