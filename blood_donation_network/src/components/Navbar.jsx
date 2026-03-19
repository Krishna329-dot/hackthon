import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Menu, X, HeartPulse, Globe } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopDropdownOpen, setIsDesktopDropdownOpen] = useState(false);
  const [language, setLanguage] = useState('en');
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    const checkAuth = () => {
      const stored = localStorage.getItem('user');
      setUser(stored ? JSON.parse(stored) : null);
    };
    checkAuth();
    window.addEventListener('authChange', checkAuth);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('authChange', checkAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    window.dispatchEvent(new Event('authChange'));
  };

  const translations = {
    en: {
      home: 'Home',
      about: 'About Us',
      map: 'Map',
      donate: 'Donate Blood',
      eligibility: 'Check Eligibility',
      camps: 'Blood Camps',
      find: 'Find Blood',
      request: 'Post Request',
      board: 'Emergency Board',
      admin: 'Admin Portal',
      registerBtn: 'Register Now'
    },
    hi: {
      home: 'होम',
      about: 'हमारे बारे में',
      map: 'नक्शा',
      donate: 'रक्तदान करें',
      eligibility: 'योग्यता जांचें',
      camps: 'रक्त शिविर',
      find: 'रक्त खोजें',
      request: 'अनुरोध करें',
      board: 'आपातकालीन',
      admin: 'एडमिन',
      registerBtn: 'पंजीकरण करें'
    },
    bn: {
      home: 'হোম',
      about: 'আমাদের সম্পর্কে',
      map: 'মানচিত্র',
      donate: 'রক্তদান করুন',
      eligibility: 'যোগ্যতা',
      camps: 'রক্ত শিবির',
      find: 'রক্ত খুঁজুন',
      request: 'অনুরোধ করুন',
      board: 'জরুরি বোর্ড',
      admin: 'অ্যাডমিন',
      registerBtn: 'নিবন্ধন করুন'
    }
  };

  const t = translations[language] || translations.en;

  const navLinks = [
    { name: t.home, path: '/' },
    { name: t.about, path: '/about' },
    { name: t.map, path: '/map' },
    { name: t.donate, path: '/donate' },
    { name: t.eligibility, path: '/eligibility' },
    { name: t.camps, path: '/camps' },
    { name: t.find, path: '/find' },
    { name: t.request, path: '/request' },
    { name: t.board, path: '/dashboard' },
    { name: t.admin, path: '/admin' }
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        <Link to="/" className="brand">
          <HeartPulse className="brand-icon" size={32} />
          <span className="brand-text">LifeDrop</span>
        </Link>
        
        <div className="desktop-nav">
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                {link.external ? (
                  <a
                    href={link.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    to={link.path}
                    className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          {user ? (
            <div className="user-profile-menu" style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
               <span style={{color: 'var(--text-muted)'}}>Hi, <strong style={{color: 'white'}}>{user.name}</strong></span>
               <button onClick={handleLogout} className="btn btn-outline" style={{padding: '0.4rem 1rem', borderRadius: '9999px'}}>
                 Logout
               </button>
            </div>
          ) : (
            <Link to="/auth" className="btn btn-primary nav-btn" style={{borderRadius: '9999px'}}>
              {t.registerBtn}
            </Link>
          )}
        </div>

        <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="language-selector" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.1)', padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem' }}>
            <Globe size={16} />
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              style={{ background: 'transparent', color: 'white', border: 'none', outline: 'none', cursor: 'pointer' }}
            >
              <option value="en" style={{color: 'black'}}>English</option>
              <option value="hi" style={{color: 'black'}}>हिन्दी</option>
              <option value="bn" style={{color: 'black'}}>বাংলা</option>
            </select>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu animate-fade-in">
          <ul className="mobile-nav-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                {link.external ? (
                  <a
                    href={link.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-nav-link"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    to={link.path}
                    className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          {user ? (
             <div style={{display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem'}}>
               <span style={{color: 'var(--text-muted)'}}>Logged in as <strong style={{color: 'white'}}>{user.name}</strong></span>
               <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="btn btn-outline mobile-nav-btn">
                 Logout
               </button>
             </div>
          ) : (
            <Link to="/auth" className="btn btn-primary mobile-nav-btn" onClick={() => setIsMobileMenuOpen(false)}>
              {t.registerBtn}
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
