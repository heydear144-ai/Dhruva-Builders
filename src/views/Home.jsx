import React, { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import { HardHat, Compass, FileText, CheckCircle2, ChevronRight, PhoneCall } from 'lucide-react';

export default function Home({ setActivePage }) {
  const { projects, addEnquiry } = useContext(DataContext);
  
  // Quick consult form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Highway Construction',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Featured projects: take top 3
  const featuredProjects = projects.slice(0, 3);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addEnquiry({
      ...formData,
      subject: `New Consultation Request: ${formData.service}`,
      type: 'consultation'
    });
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', service: 'Highway Construction', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          {/* Stunning construction background image */}
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80" 
            alt="Dhruva Builders Construction Site" 
            className="hero-video"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container hero-content">
          <span className="hero-badge animate-fade-in-up">Building India's Future</span>
          <h1 className="hero-title animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Building Roads, Highways & Infrastructure That Lasts for Generations.
          </h1>
          <p className="hero-sub animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            DHRUVA BUILDERS is a trusted infrastructure and civil construction company delivering high-quality Roads, Highways, Bridges, Residential, Commercial and Industrial Projects with engineering excellence, safety and timely execution.
          </p>
          <div className="hero-btns animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <button className="btn btn-primary" onClick={() => setActivePage('projects')}>
              Explore Projects
            </button>
            <a href="#consultation-form" className="btn btn-secondary">
              Get Free Consultation
            </a>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-card">
            <span className="stat-number">15+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">250+</span>
            <span className="stat-label">Projects Completed</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">120+</span>
            <span className="stat-label">Satisfied Clients</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">300+</span>
            <span className="stat-label">Professionals</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">98%</span>
            <span className="stat-label">On Time Delivery</span>
          </div>
        </div>
      </section>

      {/* Intro / About Snippet Section */}
      <section className="section-padding">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <span className="section-subtitle">Who We Are</span>
            <h2 className="section-title">Committed to Quality, Integrity & Engineering Excellence</h2>
            <p style={{ fontSize: '1.05rem', color: '#555', marginBottom: '1.5rem' }}>
              DHRUVA BUILDERS is a professionally managed civil construction and infrastructure company committed to delivering high-quality engineering solutions across India. We specialize in Roads, Highways, Bridges, Residential & Commercial Buildings, Industrial Infrastructure, Earthwork and EPC Projects.
            </p>
            <p style={{ color: '#666', marginBottom: '2rem' }}>
              Driven by innovation, quality and integrity, we execute every project with precision, modern technology and strict safety standards. Our experienced engineers, project managers and skilled workforce ensure timely delivery while maintaining the highest construction quality.
            </p>
            <button className="btn btn-outline" onClick={() => setActivePage('about')}>
              Learn More About Us <ChevronRight size={16} />
            </button>
          </div>
          <div style={{ position: 'relative' }}>
            <img 
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80" 
              alt="Engineers discussing layout" 
              style={{ width: '100%', borderRadius: '10px', boxShadow: '0 15px 35px rgba(0,0,0,0.1)' }}
            />
            <div 
              style={{
                position: 'absolute',
                bottom: '-20px',
                left: '-20px',
                backgroundColor: '#0B1F3A',
                color: 'white',
                padding: '1.5rem 2rem',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}
            >
              <HardHat size={32} style={{ color: '#F28C28' }} />
              <div>
                <h4 style={{ color: 'white', margin: 0, fontSize: '1.2rem' }}>ISO Certified</h4>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Quality & Safety Assured</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="section-padding" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="container">
          <div className="text-center mb-6">
            <span className="section-subtitle">What We Do</span>
            <h2 className="section-title center">Our Specialized Construction Offerings</h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
            <div className="service-card" style={{ backgroundColor: 'white' }}>
              <div className="service-card-img-box">
                <img src="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80" alt="Road construction" className="service-card-img" />
              </div>
              <div className="service-card-content">
                <h3 className="service-card-title">Highway Construction</h3>
                <p className="service-card-desc">Development of national and state highways with advanced engineering and asphalt standards.</p>
                <button className="service-card-btn" onClick={() => setActivePage('services')}>
                  Read Details <ChevronRight size={16} />
                </button>
              </div>
            </div>
            <div className="service-card" style={{ backgroundColor: 'white' }}>
              <div className="service-card-img-box">
                <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80" alt="Bridge construction" className="service-card-img" />
              </div>
              <div className="service-card-content">
                <h3 className="service-card-title">Bridge & Flyover</h3>
                <p className="service-card-desc">Design and execution of highly durable overpasses, ROBs, and structural flyovers.</p>
                <button className="service-card-btn" onClick={() => setActivePage('services')}>
                  Read Details <ChevronRight size={16} />
                </button>
              </div>
            </div>
            <div className="service-card" style={{ backgroundColor: 'white' }}>
              <div className="service-card-img-box">
                <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" alt="Commercial complex" className="service-card-img" />
              </div>
              <div className="service-card-content">
                <h3 className="service-card-title">Commercial & Residential</h3>
                <p className="service-card-desc">Luxury residential townships, apartments, commercial offices, and logistics parks.</p>
                <button className="service-card-btn" onClick={() => setActivePage('services')}>
                  Read Details <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <button className="btn btn-primary" onClick={() => setActivePage('services')}>
              View All 12 Services
            </button>
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-6">
            <span className="section-subtitle">Our Portfolios</span>
            <h2 className="section-title center">Recent Infrastructure Landmarks</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem' }}>
            {featuredProjects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="project-card-img-box">
                  <img src={project.image} alt={project.title} className="project-card-img" />
                  <span className="project-card-tag">{project.category}</span>
                </div>
                <div className="project-card-content">
                  <h3 className="project-card-title">{project.title}</h3>
                  <div className="project-meta-row">
                    <span><strong>Client:</strong> {project.client.substring(0, 20)}...</span>
                    <span><strong>Budget:</strong> {project.budget}</span>
                  </div>
                  <button className="project-card-btn" onClick={() => setActivePage('projects')}>
                    View Project Profile
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '3rem' }}>
            <button className="btn btn-outline" onClick={() => setActivePage('projects')}>
              Explore Full Projects Gallery
            </button>
          </div>
        </div>
      </section>

      {/* Client Logo Slider */}
      <section className="client-slider-section">
        <div className="container">
          <span className="section-subtitle text-center mb-2" style={{ display: 'block' }}>Trusted by Industry Leaders</span>
          <div className="slider-container">
            <div className="logo-slider-track">
              {/* Duplicate logos to form a continuous infinite loop */}
              <div className="client-logo-item">National Highways Authority (NHAI)</div>
              <div className="client-logo-item">Public Works Department (PWD)</div>
              <div className="client-logo-item">Smart City Patna Corp</div>
              <div className="client-logo-item">Indian Railways Board</div>
              <div className="client-logo-item">Aura Commercial Properties</div>
              <div className="client-logo-item">Vanguard Logistics Parks</div>
              <div className="client-logo-item">National Highways Authority (NHAI)</div>
              <div className="client-logo-item">Public Works Department (PWD)</div>
              <div className="client-logo-item">Smart City Patna Corp</div>
              <div className="client-logo-item">Indian Railways Board</div>
              <div className="client-logo-item">Aura Commercial Properties</div>
              <div className="client-logo-item">Vanguard Logistics Parks</div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Section */}
      <section className="section-padding quick-consult-section" id="consultation-form">
        <div className="container">
          <div className="quick-consult-card">
            <div className="consult-info">
              <h3>Let's Build Something Great Together</h3>
              <p style={{ marginBottom: '2rem', fontSize: '1rem', opacity: 0.9 }}>
                Whether you are planning a Road, Highway, Bridge, Industrial Facility or Building Project, our team is ready to deliver reliable and innovative construction solutions tailored to your requirements.
              </p>
              <ul className="consult-features">
                <li className="consult-feature-item">
                  <CheckCircle2 size={20} />
                  <div>
                    <strong>Expert Civil Engineers</strong>
                    <p style={{ fontSize: '0.85rem', opacity: 0.8 }}>Qualified professionals driving project planning and calculations.</p>
                  </div>
                </li>
                <li className="consult-feature-item">
                  <CheckCircle2 size={20} />
                  <div>
                    <strong>Quality Assurance System</strong>
                    <p style={{ fontSize: '0.85rem', opacity: 0.8 }}>Strict concrete mix, asphalt testing, and site audits.</p>
                  </div>
                </li>
                <li className="consult-feature-item">
                  <CheckCircle2 size={20} />
                  <div>
                    <strong>On-time Handover</strong>
                    <p style={{ fontSize: '0.85rem', opacity: 0.8 }}>Strong scheduling controls guaranteeing 98% timely completions.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="consult-form-container">
              <h3>Get Free Consultation</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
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
                  <div className="form-group-full">
                    <label className="form-label">Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      className="form-input" 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      placeholder="e.g. client@example.com"
                    />
                  </div>
                  <div className="form-group-full">
                    <label className="form-label">Interested Service *</label>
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
                      <option>Earthwork & Excavation</option>
                    </select>
                  </div>
                  <div className="form-group-full">
                    <label className="form-label">Project Scope & Message *</label>
                    <textarea 
                      name="message" 
                      className="form-input" 
                      value={formData.message} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="Explain your project details, location, and requirements..."
                    ></textarea>
                  </div>
                </div>
                
                {submitted && (
                  <div className="form-message success mb-2">
                    Consultation request submitted successfully! We will contact you at {formData.phone || 'your phone number'} within 24 hours.
                  </div>
                )}

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  <PhoneCall size={16} style={{ marginRight: '0.5rem' }} /> Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
