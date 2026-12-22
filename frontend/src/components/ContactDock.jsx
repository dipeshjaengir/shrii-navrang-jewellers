import React from 'react';
import { Phone, MessageCircle, MapPin, Instagram } from 'lucide-react';
import { SHOWROOM, getWhatsAppUrl } from '../data/showroom';

const ContactDock = () => {
  return (
    <>
      <div className="contact-dock-desktop" aria-label="Quick contact owner">
        <a
          href={SHOWROOM.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="dock-icon"
          title={`Instagram ${SHOWROOM.instagramHandle}`}
          aria-label="Instagram"
          style={{
            background: 'linear-gradient(135deg, #f58529 0%, #dd2a7b 55%, #8134af 100%)',
            color: '#ffffff',
          }}
        >
          <Instagram size={19} />
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          className="dock-icon dock-pill-wa"
          title="WhatsApp Owner"
          aria-label="WhatsApp Owner"
        >
          <MessageCircle size={20} />
        </a>
        <a
          href={`tel:${SHOWROOM.owners[0].phoneRaw}`}
          className="dock-icon dock-pill-call"
          title={`Call ${SHOWROOM.owners[0].name} (${SHOWROOM.owners[0].phoneDisplay})`}
          aria-label={`Call ${SHOWROOM.owners[0].name}`}
        >
          <Phone size={18} color="var(--gold-deep)" />
        </a>
      </div>

      <div
        className="contact-dock-mobile"
        aria-label="Mobile quick contact bar"
        style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}
      >
        <a
          href={`tel:${SHOWROOM.owners[0].phoneRaw}`}
          className="dock-mobile-btn"
          style={{ background: 'linear-gradient(135deg, #d7b25f, #b98c31)', color: '#fff' }}
        >
          <Phone size={13} /> Call
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          className="dock-mobile-btn"
          style={{ background: 'var(--whatsapp)', color: '#fff' }}
        >
          <MessageCircle size={13} /> WhatsApp
        </a>
        <a
          href={SHOWROOM.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="dock-mobile-btn"
          style={{ background: 'linear-gradient(135deg, #f58529 0%, #dd2a7b 55%, #8134af 100%)', color: '#fff' }}
        >
          <Instagram size={13} /> Insta
        </a>
        <a
          href={SHOWROOM.mapsDirectionsUrl}
          target="_blank"
          rel="noreferrer"
          className="dock-mobile-btn"
          style={{ background: 'var(--surface-silver)', color: 'var(--ink)', border: '1px solid var(--silver-line)' }}
        >
          <MapPin size={13} /> Map
        </a>
      </div>
    </>
  );
};

export default ContactDock;
