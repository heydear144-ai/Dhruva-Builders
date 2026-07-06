import React from 'react';
import { Phone, Mail, MapPin, Globe, ChevronRight, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer({ setActivePage }) {
  const handleLinkClick = (id) => {
    setActivePage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="logo-container" onClick={() => handleLinkClick('home')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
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
            <p className="footer-about-text">
              Building India's Future with Strength & Precision. We are a trusted infrastructure and civil construction company delivering high-quality Roads, Highways, Bridges, Residential, Commercial, and Turnkey EPC projects.
            </p>
            <div className="footer-socials">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon" aria-label="Instagram">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-section-title">Quick Links</h4>
            <ul className="footer-links">
              <li onClick={() => handleLinkClick('home')}>Home</li>
              <li onClick={() => handleLinkClick('about')}>About Us</li>
              <li onClick={() => handleLinkClick('services')}>Services</li>
              <li onClick={() => handleLinkClick('projects')}>Projects</li>
              <li onClick={() => handleLinkClick('equipment')}>Equipment</li>
              <li onClick={() => handleLinkClick('gallery')}>Gallery</li>
              <li onClick={() => handleLinkClick('careers')}>Careers</li>
              <li onClick={() => handleLinkClick('blog')}>Blog</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-section-title">Core Services</h4>
            <ul className="footer-links">
              <li onClick={() => handleLinkClick('services')}>Road Construction</li>
              <li onClick={() => handleLinkClick('services')}>Highway Construction</li>
              <li onClick={() => handleLinkClick('services')}>Bridge & Flyovers</li>
              <li onClick={() => handleLinkClick('services')}>Residential Projects</li>
              <li onClick={() => handleLinkClick('services')}>Commercial Buildings</li>
              <li onClick={() => handleLinkClick('services')}>Industrial Construction</li>
              <li onClick={() => handleLinkClick('services')}>EPC contracting</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-section-title">Contact Info</h4>
            <div className="footer-contact-info">
              <div className="footer-contact-item">
                <MapPin size={18} />
                <span>Patna, Bihar & Delhi NCR, India</span>
              </div>
              <div className="footer-contact-item">
                <Phone size={18} />
                <a href="tel:+917783882855" style={{ color: 'inherit' }}>+91 77838 82855</a>
              </div>
              <div className="footer-contact-item">
                <Mail size={18} />
                <a href="mailto:info@dhruvabuilders.in" style={{ color: 'inherit' }}>info@dhruvabuilders.in</a>
              </div>
              <div className="footer-contact-item">
                <Globe size={18} />
                <a href="https://www.dhruvabuilders.in" target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>www.dhruvabuilders.in</a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-flex">
            <p>&copy; {new Date().getFullYear()} DHRUVA BUILDERS. All Rights Reserved. Designed with engineering precision.</p>
            <span className="admin-login-link" onClick={() => handleLinkClick('admin')}>
              Portal Control (Admin)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
