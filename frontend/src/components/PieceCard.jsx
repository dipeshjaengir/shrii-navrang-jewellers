import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import PhotoSlot from './PhotoSlot';
import { getWhatsAppUrl } from '../data/showroom';

export const getPieceTone = (piece) => {
  if (piece.category === 'Bridal Collection') return 'blush';
  if (piece.material === 'Silver' || piece.material === 'Platinum') return 'silver';
  if (piece.material === 'Diamond') return 'lavender';
  if (piece.category === 'Earrings' || piece.category === 'Rings') return 'sage';
  return 'gold';
};

const PieceCard = ({ piece }) => {
  const tone = getPieceTone(piece);
  const displayTitle = piece.name || piece.category;
  const enquiryText = piece.name
    ? `Hello Shri Navrang Jewellers, I would like to enquire about "${piece.name}".`
    : `Hello Shri Navrang Jewellers, I would like to enquire about your ${piece.category} collection.`;

  return (
    <article className="piece-card">
      <Link to={`/piece/${piece.id}`} style={{ position: 'relative', display: 'block' }}>
        <div className="piece-badge-row">
          <span className="piece-pill">{piece.material}</span>
          {piece.weight && <span className="piece-pill">{piece.weight}</span>}
        </div>
        <PhotoSlot
          src={piece.image}
          alt={displayTitle}
          label={piece.name || piece.category}
          hint={piece.suggestedPath}
          aspectRatio="4 / 4.2"
          tone={tone}
        />
      </Link>

      <div className="piece-card-body">
        <Link to={`/piece/${piece.id}`}>
          <h3 className="piece-title">{displayTitle}</h3>
        </Link>

        {piece.purity && (
          <div className="piece-sub">{piece.purity}</div>
        )}

        <div className="piece-actions" style={{ marginTop: 'auto', paddingTop: 10 }}>
          <Link to={`/piece/${piece.id}`} className="btn btn-silver btn-sm">
            View <ArrowUpRight size={13} />
          </Link>
          <a
            href={getWhatsAppUrl(enquiryText)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            <MessageCircle size={13} /> Enquire
          </a>
        </div>
      </div>
    </article>
  );
};

export default PieceCard;
