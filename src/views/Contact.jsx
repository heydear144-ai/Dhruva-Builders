import React, { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import { Phone, Mail, MapPin, Globe, FileText, Send, Check } from 'lucide-react';

export default function Contact() {
  const { addEnquiry } = useContext(DataContext);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    service: 'Road Construction',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addEnquiry({
      ...formData,
      type: 'contact'
    });
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', subject: '', service: 'Road Construction', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  // Dynamically generate a mock PDF for download
  const handleDownloadProfile = () => {
    const profileText = `
DHRUVA BUILDERS
Building India's Future with Strength & Precision

Founder & CEO: Sudhanshu Singh
Contact Number: +91 77838 82855
Email ID: info@dhruvabuilders.in
Website: www.dhruvabuilders.in

--------------------------------------------------
Corporate Profile & Execution Capabilities:
--------------------------------------------------
DHRUVA BUILDERS is a professionally managed civil construction and infrastructure company committed to delivering high-quality engineering solutions across India. 

We specialize in:
1. Road Construction (Flexible & Rigid Pavement)
2. Highway Construction (NHAI / PWD Standard Expressways)
3. Bridge & Flyover Construction (Piling, segment erection, ROBs)
4. Residential townships and Commercial complexes
5. Turnkey EPC Industrial Structures & Warehouses
6. Heavy Earthmoving, excavation & RCC concrete layouts

Our Fleet Capacity:
- Crawler Excavators
- Asphalt Pavers & finish compactors
- Transit mixers & concrete boom pumps
- CAT Motor Graders & ACE telescopic mobile cranes

Quality Credentials:
- ISO 9001:2015 certified operations
- Raw materials lab-tested for loading benchmarks
- 98% On-Time project delivery record

Headquarters: Patna, Bihar & Delhi NCR, India.
    `;
    
    const blob = new Blob([profileText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Dhruva_Builders_Company_Profile.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      {/* View Header Banner */}
      <section className="view-header-banner">
        <div className="container">
          <h1 className="view-header-title">Let's Connect</h1>
          <p className="view-header-subtitle">Start Planning Your Infrastructure & Civil Ventures Today</p>
        </div>
      </section>

      {/* Grid Layout */}
      <section className="section-padding">
        <div className="container">
          <div className="contact-grid">
            
            {/* Left Panel: Contact Info */}
            <div className="contact-info-panel">
              <span className="section-subtitle">Get In Touch</span>
              <h2 className="section-title">Contact Information</h2>
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>
                We are fully mobilized to bid, design, and execute projects across states. Contact Sudhanshu Singh's executive team to discuss your project layouts.
              </p>

              {/* Cards */}
              <div className="contact-card-box">
                <div className="contact-card-icon">
                  <Phone size={20} />
                </div>
                <div className="contact-card-details">
                  <h4>Call Us Directly</h4>
                  <p><a href="tel:+917783882855" style={{ color: 'inherit', fontWeight: '700' }}>+91 77838 82855</a></p>
                  <p style={{ fontSize: '0.8rem', color: '#888' }}>Mon - Sat: 9:00 AM - 7:00 PM</p>
                </div>
              </div>

              <div className="contact-card-box">
                <div className="contact-card-icon">
                  <Mail size={20} />
                </div>
                <div className="contact-card-details">
                  <h4>Email Queries</h4>
                  <p><a href="mailto:info@dhruvabuilders.in" style={{ color: 'inherit' }}>info@dhruvabuilders.in</a></p>
                  <p style={{ fontSize: '0.8rem', color: '#888' }}>For tenders: bidding@dhruvabuilders.in</p>
                </div>
              </div>

              <div className="contact-card-box">
                <div className="contact-card-icon">
                  <MapPin size={20} />
                </div>
                <div className="contact-card-details">
                  <h4>Registered Offices</h4>
                  <p>Patna, Bihar, India (East Region HQ)</p>
                  <p>Delhi NCR, India (North Region HQ)</p>
                </div>
              </div>

              {/* Download PDF button */}
              <div style={{ marginTop: '1.5rem' }}>
                <button 
                  className="btn btn-outline" 
                  onClick={handleDownloadProfile}
                  style={{ display: 'flex', gap: '0.5rem', width: '100%', justifyContent: 'center' }}
                >
                  <FileText size={18} /> Download Company Profile PDF
                </button>
              </div>
            </div>

            {/* Right Panel: Form */}
            <div className="contact-form-panel">
              <h3 style={{ fontSize: '1.8rem', color: '#0B1F3A', marginBottom: '1.5rem' }}>Send Business Enquiry</h3>
              
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <label className="form-label">Full Name *</label>
                    <input 
                      type="text" 
                      name="name" 
                      className="form-input" 
                      value={formData.name} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="e.g. Sudhanshu Singh"
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label className="form-label">Email Address *</label>
                      <input 
                        type="email" 
                        name="email" 
                        className="form-input" 
                        value={formData.email} 
                        onChange={handleInputChange} 
                        required 
                        placeholder="e.g. client@example.com"
                      />
                    </div>
                    <div>
                      <label className="form-label">Phone Number *</label>
                      <input 
                        type="tel" 
                        name="phone" 
                        className="form-input" 
                        value={formData.phone} 
                        onChange={handleInputChange} 
                        required 
                        placeholder="e.g. +91 77838 82855"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Subject / Purpose *</label>
                    <input 
                      type="text" 
                      name="subject" 
                      className="form-input" 
                      value={formData.subject} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="e.g. Tender Bid Query / Subcontract Opportunity"
                    />
                  </div>

                  <div>
                    <label className="form-label">Target Service</label>
                    <select 
                      name="service" 
                      className="form-input" 
                      value={formData.service} 
                      onChange={handleInputChange}
                    >
                      <option>Road Construction</option>
                      <option>Highway Construction</option>
                      <option>Bridge & Flyover Construction</option>
                      <option>Residential Construction</option>
                      <option>Commercial Buildings</option>
                      <option>Industrial Construction</option>
                      <option>EPC Contracting</option>
                      <option>Others</option>
                    </select>
                  </div>

                  <div>
                    <label className="form-label">Message / Details *</label>
                    <textarea 
                      name="message" 
                      className="form-input" 
                      value={formData.message} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="Detail your land area, structural dimensions, and timeline..."
                    ></textarea>
                  </div>

                  {submitted && (
                    <div className="form-message success">
                      Enquiry submitted successfully! The DHRUVA BUILDERS team will respond shortly.
                    </div>
                  )}

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    <Send size={16} style={{ marginRight: '0.5rem' }} /> Send Message
                  </button>
                </div>
              </form>
            </div>

          </div>

          {/* Map Section */}
          <div className="map-placeholder-box">
            <Globe size={48} />
            <h4>Dhruva Builders Project Coordinates</h4>
            <p>
              We execute works across Bihar, Uttar Pradesh, Jharkhand, Haryana, and Delhi NCR. Our mobilization hubs are located near Patna Bypass and Gurgaon Industrial corridors.
            </p>
            <div 
              style={{ 
                marginTop: '1.5rem', 
                backgroundColor: 'white', 
                padding: '1rem 2rem', 
                borderRadius: '8px', 
                fontWeight: '600', 
                border: '1px solid #E5E7EB',
                boxShadow: '0 4px 10px rgba(0,0,0,0.02)'
              }}
            >
              📍 Patna Region Hub &bull; 📍 NCR Mobilization Yard
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
