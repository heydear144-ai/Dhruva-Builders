import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export default function Navbar({ activePage, setActivePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'equipment', label: 'Equipment' },
    { id: 'clients', label: 'Clients' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'careers', label: 'Careers' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (id) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-content-container">
          <div className="logo-container" onClick={() => handleLinkClick('home')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div className="logo-icon" style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                <path d="M3 21h18" />
                <path d="M5 21V9l4-3v15" />
                <path d="M10 21V4l4-2v17" />
                <path d="M15 21V12l4-3v12" />
              </svg>
            </div>
            <div className="logo-text" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
              <h2 className="logo-title" style={{ margin: 0, fontSize: '1.25rem', color: '#FFFFFF', fontWeight: '800', letterSpacing: '0.5px' }}>DHRUVA</h2>
              <span className="logo-subtitle" style={{ margin: 0, fontSize: '0.72rem', color: '#F28C28', fontWeight: '800', display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <span>B</span><span>U</span><span>I</span><span>L</span><span>D</span><span>E</span><span>R</span><span>S</span>
              </span>
            </div>
          </div>

          <nav className="navbar-menu">
            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.id}>
                  <span
                    className={`nav-link ${activePage === item.id ? 'active' : ''}`}
                    onClick={() => handleLinkClick(item.id)}
                  >
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar-phone-wrapper">
            <a href="tel:+917783882855" className="nav-phone-orange">
              <Phone size={14} style={{ color: '#FFFFFF' }} />
              <span>+91 77838 82855</span>
            </a>
          </div>

          <button className="menu-toggle" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="drawer-overlay" onClick={() => setMobileMenuOpen(false)}></div>
      )}

      {/* Mobile Drawer Menu */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <div className="logo-container" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div className="logo-icon" style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                <path d="M3 21h18" />
                <path d="M5 21V9l4-3v15" />
                <path d="M10 21V4l4-2v17" />
                <path d="M15 21V12l4-3v12" />
              </svg>
            </div>
            <div className="logo-text" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
              <h2 className="logo-title" style={{ fontSize: '1.1rem', margin: 0, color: '#FFFFFF', fontWeight: '800', letterSpacing: '0.5px' }}>DHRUVA</h2>
              <span className="logo-subtitle" style={{ fontSize: '0.65rem', margin: 0, color: '#F28C28', fontWeight: '800', display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <span>B</span><span>U</span><span>I</span><span>L</span><span>D</span><span>E</span><span>R</span><span>S</span>
              </span>
            </div>
          </div>
          <button className="drawer-close-btn" onClick={() => setMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <ul className="mobile-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <span
                className={`mobile-link ${activePage === item.id ? 'active' : ''}`}
                onClick={() => handleLinkClick(item.id)}
              >
                {item.label}
              </span>
            </li>
          ))}
          <li style={{ marginTop: '1rem' }}>
            <a
              href="tel:+917783882855"
              className="btn btn-primary"
              style={{ display: 'flex', gap: '0.5rem', width: '100%', borderRadius: '10px' }}
            >
              <Phone size={16} />
              +91 77838 82855
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
