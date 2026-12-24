import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Save, Clock, ExternalLink, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';
import { SHOWROOM } from '../data/showroom';

function formatTimestamp(isoString) {
  if (!isoString) return 'Not updated yet';
  try {
    return new Date(isoString).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return isoString;
  }
}

const RATE_FIELDS = [
  {
    key: 'gold22k',
    label: '22KT Gold',
    bg: 'var(--gold-tint)',
    border: 'var(--gold-line)',
    accent: 'var(--gold-deep)',
  },
  {
    key: 'gold18k',
    label: '18KT Gold',
    bg: 'var(--surface-blush)',
    border: 'rgba(156, 86, 107, 0.24)',
    accent: 'var(--blush-ink)',
  },
  {
    key: 'silver',
    label: 'Silver',
    bg: 'var(--surface-silver)',
    border: 'var(--silver-line)',
    accent: 'var(--silver-deep)',
  },
];

const AdminDashboard = ({ onShowToast, onRatesUpdated }) => {
  const navigate = useNavigate();
  const [adminEmail, setAdminEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedRates, setSavedRates] = useState(null);
  const [formValues, setFormValues] = useState({ gold22k: '', gold18k: '', silver: '' });
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const loadSessionAndRates = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const meRes = await fetch('/api/admin/me', { credentials: 'include', cache: 'no-store' });
      const meContentType = meRes.headers.get('content-type') || '';
      if (meRes.status === 401 || !meContentType.includes('application/json')) {
        navigate('/admin', { replace: true });
        return;
      }
      if (!meRes.ok) {
        throw new Error('Could not verify admin session.');
      }
      const meData = await meRes.json();
      if (!meData?.authenticated) {
        navigate('/admin', { replace: true });
        return;
      }
      setAdminEmail(meData.email || '');

      const ratesRes = await fetch('/api/admin/rates', { credentials: 'include' });
      if (ratesRes.status === 401) {
        navigate('/admin', { replace: true });
        return;
      }
      if (!ratesRes.ok) {
        const errData = await ratesRes.json().catch(() => ({}));
        throw new Error(errData.error || 'Could not load current rates.');
      }
      const data = await ratesRes.json();
      setSavedRates(data);
      setFormValues({
        gold22k: String(data.gold22k),
        gold18k: String(data.gold18k),
        silver: String(data.silver),
      });
    } catch (err) {
      setError(err.message || 'Unable to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    loadSessionAndRates();
  }, [loadSessionAndRates]);

  const handleInputChange = (key, value) => {
    setSuccessMsg('');
    setError('');
    // Allow digits and up to one decimal point
    const cleaned = value.replace(/[^0-9.]/g, '');
    setFormValues((prev) => ({ ...prev, [key]: cleaned }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const parsed = {
      gold22k: Number(formValues.gold22k),
      gold18k: Number(formValues.gold18k),
      silver: Number(formValues.silver),
    };

    for (const field of RATE_FIELDS) {
      const val = parsed[field.key];
      if (!Number.isFinite(val) || val <= 0 || val > 99999999) {
        const msg = `Please enter a valid positive number for ${field.label}.`;
        setError(msg);
        onShowToast?.(msg, 'error');
        return;
      }
    }

    setSaving(true);
    try {
      const res = await fetch('/api/admin/rates', {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed),
      });

      if (res.status === 401) {
        onShowToast?.('Your session expired. Please sign in again.', 'error');
        navigate('/admin', { replace: true });
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg = data.error || 'Failed to save rates.';
        setError(msg);
        onShowToast?.(msg, 'error');
        return;
      }

      const updated = {
        gold22k: data.gold22k,
        gold18k: data.gold18k,
        silver: data.silver,
        updatedAt: data.updatedAt,
      };
      setSavedRates(updated);
      setFormValues({
        gold22k: String(updated.gold22k),
        gold18k: String(updated.gold18k),
        silver: String(updated.silver),
      });
      onRatesUpdated?.(updated);
      setSuccessMsg('Rates updated and published live.');
      onShowToast?.('Today’s rates updated successfully.', 'success');
    } catch {
      const msg = 'Network error while saving rates. Please try again.';
      setError(msg);
      onShowToast?.(msg, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' });
    } catch {
      // Proceed to login screen regardless
    }
    onShowToast?.('Signed out.', 'success');
    navigate('/admin', { replace: true });
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface-ivory)' }}>
      {/* Admin Header */}
      <header
        style={{
          background: 'rgba(255, 253, 249, 0.96)',
          borderBottom: '1px solid var(--gold-line)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="nav-accent-strip" aria-hidden="true" />
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: 74,
            gap: 14,
            flexWrap: 'wrap',
            paddingTop: 10,
            paddingBottom: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src="/logo-opt.webp" alt={SHOWROOM.name} width="42" height="42" style={{ height: 42, width: 'auto' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.32rem', fontWeight: 700, lineHeight: 1.05 }}>
                {SHOWROOM.name}
              </div>
              <div style={{ fontSize: '0.62rem', color: 'var(--gold-deep)', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                Admin Dashboard{adminEmail ? ` • ${adminEmail}` : ''}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link to="/" className="btn btn-silver btn-sm">
              <ExternalLink size={13} /> View Site
            </Link>
            <button type="button" onClick={handleLogout} className="btn btn-dark btn-sm">
              <LogOut size={13} /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container" style={{ paddingTop: 40, paddingBottom: 64, maxWidth: 960 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 14,
            marginBottom: 28,
          }}
        >
          <div>
            <h1 style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.7rem)', marginBottom: 6 }}>
              Today&apos;s Rate Management
            </h1>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Clock size={14} color="var(--gold-deep)" />
              Last updated: <strong>{savedRates ? formatTimestamp(savedRates.updatedAt) : '—'}</strong>
            </p>
          </div>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={loadSessionAndRates}
            disabled={loading}
          >
            <RefreshCw size={13} /> Refresh
          </button>
        </div>

        {error && (
          <div
            role="alert"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#991b1b',
              padding: '12px 16px',
              borderRadius: 12,
              fontSize: '0.84rem',
              marginBottom: 20,
            }}
          >
            <AlertCircle size={17} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div
            role="status"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: 'var(--surface-sage)',
              border: '1px solid rgba(70,101,75,0.28)',
              color: 'var(--sage-ink)',
              padding: '12px 16px',
              borderRadius: 12,
              fontSize: '0.84rem',
              fontWeight: 600,
              marginBottom: 20,
            }}
          >
            <CheckCircle2 size={17} style={{ flexShrink: 0 }} />
            <span>{successMsg}</span>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '72px 20px', color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
            Loading current rates...
          </div>
        ) : (
          <form onSubmit={handleSave} noValidate>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: 20,
                marginBottom: 28,
              }}
            >
              {RATE_FIELDS.map((field) => (
                <div
                  key={field.key}
                  style={{
                    background: field.bg,
                    border: `1px solid ${field.border}`,
                    borderRadius: 18,
                    padding: '24px 22px',
                    boxShadow: 'var(--shadow-xs)',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: field.accent,
                      marginBottom: 8,
                    }}
                  >
                    {field.label}
                  </div>

                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2.1rem',
                      fontWeight: 700,
                      color: 'var(--ink)',
                      marginBottom: 16,
                    }}
                  >
                    {savedRates ? `₹${Number(savedRates[field.key]).toLocaleString('en-IN')}` : '—'}
                  </div>

                  <div className="form-field" style={{ marginBottom: 0 }}>
                    <label htmlFor={`rate-${field.key}`}>Update {field.label} (₹)</label>
                    <input
                      id={`rate-${field.key}`}
                      type="text"
                      inputMode="decimal"
                      className="form-input"
                      value={formValues[field.key]}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      disabled={saving}
                      required
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 14,
                background: '#fff',
                border: '1px solid var(--border-subtle)',
                borderRadius: 16,
                padding: '18px 22px',
                boxShadow: 'var(--shadow-xs)',
              }}
            >
              <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                Changes reflect immediately on the homepage and Today&apos;s Rate modal.
              </span>

              <button
                type="submit"
                className="btn btn-gold"
                disabled={saving}
                style={{ opacity: saving ? 0.75 : 1, minWidth: 170 }}
              >
                <Save size={15} /> {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
