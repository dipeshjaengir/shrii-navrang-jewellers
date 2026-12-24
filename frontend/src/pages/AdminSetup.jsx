import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, ShieldCheck, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';
import { SHOWROOM } from '../data/showroom';

const RULES = [
  { label: 'At least 8 characters', test: (pw) => pw.length >= 8 },
  { label: 'One uppercase letter', test: (pw) => /[A-Z]/.test(pw) },
  { label: 'One lowercase letter', test: (pw) => /[a-z]/.test(pw) },
  { label: 'One number', test: (pw) => /[0-9]/.test(pw) },
  { label: 'One special character', test: (pw) => /[^A-Za-z0-9]/.test(pw) },
];

const AdminSetup = ({ onShowToast }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token') || '';

  const [checking, setChecking] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [error, setError] = useState('');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(null); // null | { mode, passwordHash, message }
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    if (!token) {
      setError('A valid one-time setup token is required to access this page.');
      setChecking(false);
      return undefined;
    }

    fetch(`/api/admin/setup?token=${encodeURIComponent(token)}`, { cache: 'no-store' })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!active) return;
        if (!res.ok) {
          setError(data.error || 'Invalid or expired setup link.');
          setTokenValid(false);
        } else {
          setAdminEmail(data.email || '');
          setTokenValid(true);
        }
      })
      .catch(() => {
        if (active) setError('Unable to verify setup link right now.');
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const allRulesPass = RULES.every((rule) => rule.test(password));
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!allRulesPass) {
      setError('Please meet all password strength requirements.');
      return;
    }
    if (!passwordsMatch) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password, confirmPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Unable to set admin password.');
        return;
      }

      setCompleted({
        mode: data.mode || 'local',
        passwordHash: data.passwordHash || '',
        message: data.message || 'Admin password created successfully.',
      });
      onShowToast?.('Admin password created successfully.', 'success');
    } catch {
      setError('Network error while creating password. Please try again.');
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
          maxWidth: 440,
          boxSizing: 'border-box',
          overflowWrap: 'anywhere',
          background: '#ffffff',
          border: '1px solid var(--gold-line)',
          borderRadius: 22,
          padding: '32px 24px 26px',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <img
            src="/logo-opt.webp"
            alt={SHOWROOM.name}
            width="58"
            height="58"
            style={{ height: 58, width: 'auto', margin: '0 auto 12px' }}
          />
          <h1 style={{ fontSize: '1.85rem', marginBottom: 4 }}>Admin Password Setup</h1>
          <p style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
            {adminEmail || `${SHOWROOM.name} • One-Time Setup`}
          </p>
        </div>

        {checking ? (
          <div style={{ textAlign: 'center', padding: '24px 0', fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
            Verifying setup link...
          </div>
        ) : completed ? (
          <div style={{ textAlign: 'center' }}>
            <CheckCircle2 size={42} color="var(--sage-ink)" style={{ margin: '0 auto 12px' }} />
            <p style={{ fontSize: '0.9rem', color: 'var(--ink)', marginBottom: 8, fontWeight: 600 }}>
              Password Created Successfully
            </p>
            <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginBottom: 18, lineHeight: 1.55 }}>
              {completed.message}
            </p>

            {completed.mode === 'vercel' && completed.passwordHash && (
              <div style={{ textAlign: 'left', marginBottom: 20 }}>
                <div style={{ fontSize: '0.66rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold-deep)', marginBottom: 6 }}>
                  ADMIN_PASSWORD_HASH
                </div>
                <code
                  style={{
                    display: 'block',
                    padding: '10px 12px',
                    background: 'var(--surface-cream)',
                    border: '1px solid var(--gold-line)',
                    borderRadius: 8,
                    fontSize: '0.72rem',
                    wordBreak: 'break-all',
                    color: 'var(--ink)',
                    marginBottom: 10,
                  }}
                >
                  {completed.passwordHash}
                </code>
                <button
                  type="button"
                  className="btn btn-silver btn-sm"
                  style={{ width: '100%' }}
                  onClick={() => {
                    navigator.clipboard?.writeText(completed.passwordHash);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2500);
                  }}
                >
                  {copied ? 'Copied Hash!' : 'Copy ADMIN_PASSWORD_HASH'}
                </button>
              </div>
            )}

            <button
              type="button"
              className="btn btn-gold"
              style={{ width: '100%' }}
              onClick={() => navigate('/admin', { replace: true })}
            >
              Go to Admin Login
            </button>
          </div>
        ) : !tokenValid ? (
          <div>
            <div
              role="alert"
              style={{
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#991b1b',
                padding: '12px 14px',
                borderRadius: 10,
                fontSize: '0.82rem',
                marginBottom: 20,
              }}
            >
              <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{error}</span>
            </div>
            <Link to="/admin" className="btn btn-silver btn-sm" style={{ width: '100%' }}>
              Go to Admin Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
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
                  marginBottom: 16,
                }}
              >
                {error}
              </div>
            )}

            <div className="form-field">
              <label htmlFor="setup-password">New Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="setup-password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Create a strong password"
                  autoComplete="new-password"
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

            <div className="form-field">
              <label htmlFor="setup-confirm">Confirm Password</label>
              <input
                id="setup-confirm"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Re-enter your password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={submitting}
                required
              />
            </div>

            <ul
              style={{
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: 5,
                marginBottom: 20,
                padding: '12px 14px',
                background: 'var(--surface-cream)',
                borderRadius: 10,
                fontSize: '0.74rem',
              }}
            >
              {RULES.map((rule) => {
                const ok = rule.test(password);
                return (
                  <li
                    key={rule.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                      color: ok ? 'var(--sage-ink)' : 'var(--ink-soft)',
                      fontWeight: ok ? 600 : 400,
                    }}
                  >
                    <CheckCircle2 size={13} /> {rule.label}
                  </li>
                );
              })}
              <li
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  color: passwordsMatch ? 'var(--sage-ink)' : 'var(--ink-soft)',
                  fontWeight: passwordsMatch ? 600 : 400,
                }}
              >
                <CheckCircle2 size={13} /> Passwords match
              </li>
            </ul>

            <button
              type="submit"
              className="btn btn-gold"
              disabled={submitting || !allRulesPass || !passwordsMatch}
              style={{ width: '100%', opacity: submitting || !allRulesPass || !passwordsMatch ? 0.65 : 1 }}
            >
              <Lock size={14} /> {submitting ? 'Saving...' : 'Create Admin Password'}
            </button>
          </form>
        )}

        <div
          style={{
            marginTop: 22,
            paddingTop: 16,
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
            <ShieldCheck size={14} color="var(--sage-ink)" /> One-Time Link
          </span>
        </div>
      </div>
    </div>
  );
};

export default AdminSetup;
