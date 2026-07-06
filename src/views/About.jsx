import React from 'react';
import { Target, Award, Eye, Heart, Shield, Compass, Sparkles, Zap, Users, ShieldAlert, Cpu } from 'lucide-react';
import ceoPhoto from '../assets/ceo-sudhanshu-singh.jpg';

export default function About() {
  const coreValues = [
    { name: 'Quality', desc: 'Adhering to strict grade specifications, material testing, and precision workmanship in concrete, asphalt, and structural foundations.', icon: <Award size={24} /> },
    { name: 'Integrity', desc: 'Conducting commercial contracts, material supply chains, and business transactions with transparent pricing and ethical compliance.', icon: <Compass size={24} /> },
    { name: 'Innovation', desc: 'Integrating modern slipform pavers, advanced structural surveying, drone-assisted monitoring, and green building technologies.', icon: <Cpu size={24} /> },
    { name: 'Safety', desc: 'Enforcing strict safety guidelines (PPE, edge rails, double-hook harnesses, fire protocols) to maintain zero-accident construction sites.', icon: <ShieldAlert size={24} /> },
    { name: 'Commitment', desc: 'Dedication to client specifications, timely project handovers, and long-term structurally stable engineering works.', icon: <Heart size={24} /> },
    { name: 'Sustainability', desc: 'Promoting warm-mix asphalt paving, carbon offsets, local material sourcing, and eco-friendly storm drainage designs.', icon: <Sparkles size={24} /> },
    { name: 'Excellence', desc: 'Achieving industry benchmarks in infrastructural strength, pavement roughness index, and aesthetic building finishes.', icon: <Zap size={24} /> }
  ];

  const whyChooseUs = [
    { title: 'Experienced Engineering Team', desc: 'Led by veteran project managers and structural design engineers with extensive highway and high-rise experience.' },
    { title: 'High Quality Construction', desc: 'Rigorous laboratory quality checks on aggregates, concrete cubes, steel rebar tensile loads, and bitumen mixtures.' },
    { title: 'Modern Equipment Fleet', desc: 'Equipped with slipform concrete pavers, asphalt hot-mix plants, motor graders, transit mixers, and telescopic mobile cranes.' },
    { title: 'Timely Project Delivery', desc: 'Structured scheduling via Primavera/MS Project, resource balancing, and 24/7 site operations to beat handover deadlines.' },
    { title: 'Safety First Approach', desc: 'Zero tolerance for safety violations. Complete compliance with national occupational safety and health standards.' },
    { title: 'Govt & Private Projects', desc: 'Empaneled and active in bidding and delivering for both government departments (NHAI, PWD, Smart City) and corporate clients.' },
    { title: 'Transparent Communication', desc: 'Daily project logs, drone progress videos, and real-time budget tracking reports provided directly to the client.' },
    { title: 'Cost-Effective Solutions', desc: 'Value-engineering layouts to optimize reinforcement designs, excavation volumes, and concrete usage without compromising on safety.' }
  ];

  return (
    <div>
      {/* View Header Banner */}
      <section className="view-header-banner">
        <div className="container">
          <h1 className="view-header-title">About Our Company</h1>
          <p className="view-header-subtitle">DHRUVA BUILDERS — Shaping the Nation's Foundations</p>
        </div>
      </section>

      {/* Main Narrative About */}
      <section className="section-padding">
        <div className="container about-grid">
          <div className="about-img-box">
            <img 
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80" 
              alt="Heavy excavator active on road work" 
              className="about-main-img"
            />
            <div className="about-experience-badge">
              <span className="about-experience-years">15+</span>
              <span className="about-experience-text">Years of Excellence</span>
            </div>
          </div>

          <div className="about-text-content">
            <span className="section-subtitle">Corporate Profile</span>
            <h2 className="section-title">About DHRUVA BUILDERS</h2>
            <p>
              <strong>DHRUVA BUILDERS</strong> is a professionally managed civil construction and infrastructure company committed to delivering high-quality engineering solutions across India. We specialize in Roads, Highways, Bridges, Residential & Commercial Buildings, Industrial Infrastructure, Earthwork and EPC Projects.
            </p>
            <p>
              Driven by innovation, quality and integrity, we execute every project with precision, modern technology and strict safety standards. Our experienced engineers, project managers and skilled workforce ensure timely delivery while maintaining the highest construction quality.
            </p>
            <p>
              With a vision to become one of India's most trusted infrastructure companies, DHRUVA BUILDERS continues to contribute towards the nation's development through sustainable and world-class construction solutions. We build structures that create lasting value for communities.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="section-padding vision-mission-section">
        <div className="container vision-mission-grid">
          <div className="vm-card">
            <div className="vm-icon-box">
              <Eye size={30} />
            </div>
            <h3>Our Vision</h3>
            <p>
              To become India's most trusted infrastructure and construction company by delivering innovative, sustainable and world-class engineering solutions. We aim to define new benchmarks in durability, safety, and workmanship across road networks and structures.
            </p>
          </div>

          <div className="vm-card">
            <div className="vm-icon-box">
              <Target size={30} />
            </div>
            <h3>Our Mission</h3>
            <p>
              To build safe, durable and high-quality infrastructure while ensuring customer satisfaction, timely project completion and continuous innovation. We are committed to fostering growth for our employees, partners, and the communities we serve.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-6">
            <span className="section-subtitle">Our Foundation Principles</span>
            <h2 className="section-title center">Company Core Values</h2>
          </div>

          <div className="core-values-grid">
            {coreValues.map((val) => (
              <div key={val.name} className="value-card">
                <div className="value-icon" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  {val.icon}
                </div>
                <h4>{val.name}</h4>
                <p>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* CEO / Founder Section */}
      <section className="ceo-section">
        <div className="container">
          <div className="ceo-layout">

            {/* Left: CEO Photo */}
            <div className="ceo-photo-col">
              <div className="ceo-photo-wrapper">
                <div className="ceo-photo-frame">
                  <img
                    src={ceoPhoto}
                    alt="Sudhanshu Singh – Founder & CEO, Dhruva Builders"
                    className="ceo-photo"
                  />
                </div>
                <div className="ceo-orange-accent-bar"></div>
                <div className="ceo-experience-badge">
                  <span className="badge-num">15+</span>
                  <span className="badge-label">Years of<br/>Excellence</span>
                </div>
              </div>
            </div>

            {/* Right: Quote & Bio */}
            <div className="ceo-content-col">
              <span className="section-subtitle" style={{ color: 'rgba(242,140,40,0.9)' }}>Leadership Vision</span>
              <h2 className="ceo-heading">A Message from<br/>Our Founder & CEO</h2>

              <div className="ceo-quote-block">
                <div className="ceo-quote-mark">"</div>
                <p className="ceo-quote-text">
                  At DHRUVA BUILDERS, our mission is to build infrastructure that creates lasting value for communities and contributes to India's growth. Every project we undertake reflects our commitment to quality, safety, transparency, and engineering excellence.
                </p>
                <p className="ceo-quote-text" style={{ marginTop: '1rem' }}>
                  We believe strong foundations build stronger futures — and that philosophy drives every decision we make, from project design to final delivery.
                </p>
              </div>

              <div className="ceo-divider"></div>

              <div className="ceo-identity">
                <div className="ceo-name-block">
                  <h3 className="ceo-name">Sudhanshu Singh</h3>
                  <span className="ceo-title">Founder &amp; Chief Executive Officer</span>
                  <span className="ceo-company">Dhruva Builders Pvt. Ltd.</span>
                </div>
              </div>

              <div className="ceo-credentials">
                <div className="ceo-cred-item">
                  <span className="cred-num">₹1,200Cr+</span>
                  <span className="cred-label">Projects Delivered</span>
                </div>
                <div className="ceo-cred-item">
                  <span className="cred-num">47+</span>
                  <span className="cred-label">Major Projects</span>
                </div>
                <div className="ceo-cred-item">
                  <span className="cred-num">500+</span>
                  <span className="cred-label">Team Members</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Why Choose Us Section */}
      <section className="section-padding" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="container">
          <div className="text-center mb-6">
            <span className="section-subtitle">Why Partner With Us</span>
            <h2 className="section-title center">Our Competitive Edge</h2>
          </div>

          <div className="why-choose-grid">
            {whyChooseUs.map((item, idx) => (
              <div key={idx} className="why-card">
                <div className="why-card-icon">
                  <Shield size={24} />
                </div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
