import React, { useState } from 'react';
import { MapPin, Phone, Clock, MessageCircle, Send } from 'lucide-react';
import { SHOWROOM, getWhatsAppUrl } from '../data/showroom';

const ContactUs = ({ onShowToast }) => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    purpose: 'Showroom Visit',
    message: '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      onShowToast?.('Please enter your name and message.', 'error');
      return;
    }
    const text = `Hello Shri Navrang Jewellers,\nName: ${form.name}\nPhone: ${form.phone || 'Not provided'}\nPurpose: ${form.purpose}\nMessage: ${form.message}`;
    window.open(getWhatsAppUrl(text, SHOWROOM.owners[0].whatsappRaw), '_blank', 'noopener,noreferrer');
    onShowToast?.('Opening WhatsApp with your enquiry.', 'success');
    setForm({ name: '', phone: '', purpose: 'Showroom Visit', message: '' });
  };

  return (
    <div>
      <section className="section bg-ivory" style={{ paddingTop: 36 }}>
        <div className="container split-grid" style={{ alignItems: 'start' }}>
          {/* Form */}
          <div style={{ background: '#fff', border: '1px solid var(--gold-line)', borderRadius: 20, padding: '32px 28px', boxShadow: 'var(--shadow-card)' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: 6 }}>Quick WhatsApp Enquiry</h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--ink-soft)', marginBottom: 22 }}>
              Opens directly in WhatsApp with {SHOWROOM.owners[0].name}.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="name">Name *</label>
                  <input id="name" name="name" type="text" className="form-input" placeholder="Your name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-field">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" type="tel" className="form-input" placeholder="+91 ..." value={form.phone} onChange={handleChange} />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="purpose">Enquiry For</label>
                <select id="purpose" name="purpose" className="form-input" value={form.purpose} onChange={handleChange}>
                  <option value="Showroom Visit">Showroom Visit</option>
                  <option value="Gold Jewellery">Gold Jewellery</option>
                  <option value="Silver Jewellery">Silver Jewellery</option>
                  <option value="Bridal Collection">Bridal Collection</option>
                  <option value="Today's Rate">Today&apos;s Rate</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="message">Message *</label>
                <textarea id="message" name="message" rows="3" className="form-input" placeholder="How can we help you?" value={form.message} onChange={handleChange} required />
              </div>

              <button type="submit" className="btn btn-whatsapp" style={{ width: '100%' }}>
                <Send size={15} /> Send via WhatsApp
              </button>
            </form>
          </div>

          {/* Owners & Hours */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {SHOWROOM.owners.map((owner, idx) => (
              <div
                key={owner.phoneRaw}
                style={{
                  background: idx === 0 ? 'var(--gold-tint)' : 'var(--surface-silver)',
                  border: `1px solid ${idx === 0 ? 'var(--gold-line)' : 'var(--silver-line)'}`,
                  borderRadius: 18,
                  padding: '24px 26px',
                }}
              >
                <div style={{ fontSize: '0.64rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: idx === 0 ? 'var(--gold-deep)' : 'var(--silver-deep)' }}>
                  {owner.role}
                </div>
                <h3 style={{ fontSize: '1.65rem', margin: '4px 0' }}>{owner.name}</h3>
                <div style={{ fontSize: '0.92rem', fontWeight: 600, marginBottom: 14 }}>{owner.phoneDisplay}</div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <a href={`tel:${owner.phoneRaw}`} className="btn btn-dark btn-sm"><Phone size={13} /> Call</a>
                  <a href={getWhatsAppUrl(`Hello ${owner.name}, I would like to connect regarding Shri Navrang Jewellers.`, owner.whatsappRaw)} target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-sm">
                    <MessageCircle size={13} /> WhatsApp
                  </a>
                </div>
              </div>
            ))}

            <div style={{ background: 'var(--surface-lavender)', border: '1px solid rgba(100,81,140,0.18)', borderRadius: 18, padding: '22px 26px', display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.84rem' }}>
              <span style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <MapPin size={17} color="var(--lavender-ink)" style={{ flexShrink: 0, marginTop: 2 }} />
                {SHOWROOM.address}
              </span>
              <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Clock size={16} color="var(--lavender-ink)" />
                {SHOWROOM.hours.days}: {SHOWROOM.hours.time} ({SHOWROOM.hours.closedNote})
              </span>
            </div>
          </div>
        </div>
      </section>

      <section style={{ borderTop: '1px solid var(--border-subtle)', height: 380 }}>
        <iframe
          src={SHOWROOM.mapsEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Shri Navrang Jewellers Jhunjhunu"
        />
      </section>
    </div>
  );
};

export default ContactUs;
