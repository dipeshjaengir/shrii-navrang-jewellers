import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactDock from './components/ContactDock';
import Toast from './components/Toast';
import { SHOWROOM } from './data/showroom';
import { API_URL } from './config';

import Home from './pages/Home';
import Collections from './pages/Collections';
import PieceDetails from './pages/PieceDetails';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import FAQ from './pages/FAQ';
import PrivacyPolicy from './pages/PrivacyPolicy';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function App() {
  const [rates, setRates] = useState(SHOWROOM.defaultRates);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let active = true;
    const loadRates = async () => {
      try {
        const res = await fetch(`${API_URL}/rates`);
        if (res.ok) {
          const data = await res.json();
          if (active && data?.gold24k) {
            setRates({
              gold24k: data.gold24k,
              gold22k: data.gold22k,
              silver: data.silver,
            });
          }
        }
      } catch {
        // Fallback silently to default indicative rates when backend is offline
      }
    };
    loadRates();
    return () => {
      active = false;
    };
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  return (
    <Router>
      <ScrollToTop />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar rates={rates} />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home rates={rates} />} />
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
        </main>

        <Footer />
        <ContactDock />

        {toast && (
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        )}
      </div>
    </Router>
  );
}

export default App;
