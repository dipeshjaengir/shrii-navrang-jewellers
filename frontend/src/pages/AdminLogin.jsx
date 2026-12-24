import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Eye, EyeOff, ArrowLeft, ShieldCheck } from 'lucide-react';
import { SHOWROOM } from '../data/showroom';

const AdminLogin = ({ onShowToast }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Redirect immediately only if a valid JSON authenticated session exists
  useEffect(() => {
    let active = true;
    fetch('/api/admin/me', { credentials: 'include', cache: 'no-store' })
      .then(async (res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!active || !res.ok || !contentType.includes('application/json')) return;
        const data = await res.json().catch(() => null);
        if (active && data?.authenticated === true) {
          navigate('/admin/dashboard', { replace: true });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both admin email and password.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Unable to sign in. Please check your credentials.');
        return;
      }

      onShowToast?.('Signed in successfully.', 'success');
      navigate('/admin/dashboard', { replace: true });
    } catch {
      setError('Unable to reach the authentication server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
        background:
          'radial-gradient(circle at 15% 18%, var(--surface-blush) 0%, transparent 45%), radial-gradient(circle at 85% 22%, var(--surface-lavender) 0%, transparent 45%), var(--surface-ivory)',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 420,
          background: '#ffffff',
          border: '1px solid var(--gold-line)',
          borderRadius: 22,
          padding: '38px 30px 30px',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 26 }}>
          <img
            src="/logo-opt.webp"
            alt={SHOWROOM.name}
            width="58"
            height="58"
            style={{ height: 58, width: 'auto', margin: '0 auto 12px' }}
          />
          <h1 style={{ fontSize: '1.9rem', marginBottom: 4 }}>Admin Sign In</h1>
          <p style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
            {SHOWROOM.name} • Authorised Access Only
          </p>
        </div>

        {error && (
          <div
            role="alert"
            style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#991b1b',
              fontSize: '0.8rem',
              padding: '10px 14px',
              borderRadius: 10,
              marginBottom: 18,
              lineHeight: 1.45,
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="admin-email">Admin ID</label>
            <input
              id="admin-email"
              type="email"
              className="form-input"
              placeholder="Enter admin email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting}
              required
            />
          </div>

          <div className="form-field" style={{ marginBottom: 22 }}>
            <label htmlFor="admin-password">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Enter password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={submitting}
                required
                style={{ paddingRight: 44 }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  right: 10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--ink-soft)',
                  display: 'flex',
                  padding: 4,
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-gold"
            disabled={submitting}
            style={{ width: '100%', opacity: submitting ? 0.75 : 1 }}
          >
            <Lock size={14} /> {submitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div
          style={{
            marginTop: 22,
            paddingTop: 18,
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.74rem',
            color: 'var(--ink-soft)',
          }}
        >
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 600 }}>
            <ArrowLeft size={13} /> Back to Website
          </Link>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <ShieldCheck size={14} color="var(--sage-ink)" /> Protected
          </span>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
