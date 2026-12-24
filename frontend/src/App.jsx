import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactDock from './components/ContactDock';
import Toast from './components/Toast';

// Eagerly import AdminLogin so /admin renders immediately with ZERO flash
import AdminLogin from './pages/AdminLogin';
import Home from './pages/Home';

// Code-split secondary routes so the initial homepage bundle stays minimal
const Collections = lazy(() => import('./pages/Collections'));
const PieceDetails = lazy(() => import('./pages/PieceDetails'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const ContactUs = lazy(() => import('./pages/ContactUs'));
const FAQ = lazy(() => import('./pages/FAQ'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const AdminSetup = lazy(() => import('./pages/AdminSetup'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  const [rates, setRates] = useState(null);
  const [ratesStatus, setRatesStatus] = useState('loading'); // 'loading' | 'live' | 'unavailable'
  const [toast, setToast] = useState(null);

  const loadLiveRates = useCallback(async () => {
    try {
      const res = await fetch('/api/rates', { cache: 'no-store' });
      if (!res.ok) throw new Error('API unavailable');
      const data = await res.json();
      if (
        typeof data?.gold22k === 'number' &&
        typeof data?.gold18k === 'number' &&
        typeof data?.silver === 'number'
      ) {
        setRates(data);
        setRatesStatus('live');
      } else {
        setRatesStatus('unavailable');
      }
    } catch {
      // Preserve last successfully loaded live rates; never substitute fake rates
      setRatesStatus('unavailable');
    }
  }, []);

  useEffect(() => {
    if (!isAdminRoute) {
      loadLiveRates();
    }
  }, [isAdminRoute, loadLiveRates]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  // Dedicated admin shell: never renders public Navbar, Footer, ContactDock, or homepage
  if (isAdminRoute) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--surface-ivory)' }}>
        <Suspense fallback={<div style={{ minHeight: '100vh', background: 'var(--surface-ivory)' }} />}>
          <Routes>
            <Route path="/admin" element={<AdminLogin onShowToast={showToast} />} />
            <Route path="/admin/login" element={<AdminLogin onShowToast={showToast} />} />
            <Route path="/admin/setup" element={<AdminSetup onShowToast={showToast} />} />
            <Route
              path="/admin/dashboard"
              element={
                <AdminDashboard
                  onShowToast={showToast}
                  onRatesUpdated={(updated) => {
                    setRates(updated);
                    setRatesStatus('live');
                  }}
                />
              }
            />
            <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </Suspense>

        {toast && (
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar rates={rates} ratesStatus={ratesStatus} />

      <main style={{ flex: 1 }}>
        <Suspense fallback={<div style={{ minHeight: '60vh', background: 'var(--surface-ivory)' }} />}>
          <Routes>
            <Route path="/" element={<Home rates={rates} ratesStatus={ratesStatus} />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/shop" element={<Collections />} />
            <Route path="/piece/:id" element={<PieceDetails />} />
            <Route path="/product/:id" element={<PieceDetails />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs onShowToast={showToast} />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <ContactDock />

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppShell />
    </Router>
  );
}

export default App;
