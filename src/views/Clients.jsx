import React from 'react';
import { Landmark, ArrowRight, ShieldCheck, CheckCircle2, Shield } from 'lucide-react';

export default function Clients() {
  const governmentPartners = [
    'National Highways Authority of India (NHAI)',
    'Public Works Department (PWD)',
    'Patna Smart City Development Corp',
    'Ministry of Road Transport & Highways (MoRTH)',
    'Indian Railways Board',
    'Delhi Metro Rail Corporation (DMRC)'
  ];

  const privateClients = [
    'Aura Commercial Properties Group',
    'Vanguard Logistics Parks Ltd',
    'Dhruva Realty Developers',
    'Capital Business Complexes',
    'Royal Villas Townships Association',
    'Infinity Industrial Park Infra'
  ];

  const sectors = [
    { title: 'Government Infrastructure', desc: 'Executing national corridors, state expressways, and municipal civil systems under tender contracts.' },
    { title: 'Smart City Ventures', desc: 'Developing underground conduits, water systems, stormwater boxes, and urban concrete pavements.' },
    { title: 'Railways & ROBs', desc: 'Laying concrete spans, columns, flyover segmentations, and railway overbridges.' },
    { title: 'Industrial Logistics', desc: 'PEB steel buildings, factories, loading bays, and heavy duty industrial concrete flooring.' },
    { title: 'Residential Townships', desc: 'Developing high-density apartment blocks, independent luxury villas, and estate pavements.' },
    { title: 'Commercial Real Estate', desc: 'Constructing office towers, multi-basement parkings, and retail complexes.' }
  ];

  return (
    <div>
      {/* View Header Banner */}
      <section className="view-header-banner">
        <div className="container">
          <h1 className="view-header-title">Our Clients & Partners</h1>
          <p className="view-header-subtitle">Trusted by Government Departments & Private Real Estate Leaders</p>
        </div>
      </section>

      {/* Main Layout */}
      <section className="section-padding">
        <div className="container clients-layout">
          
          {/* Intro Box */}
          <div className="client-intro-box text-center">
            <span className="section-subtitle">Collaborative Excellence</span>
            <h2 className="section-title center">Sectors We Serve</h2>
            <p style={{ color: '#666', fontSize: '1.05rem' }}>
              Dhruva Builders works closely with government ministries, public sector entities, municipal developers, and corporate real estate conglomerates to deliver durable structural landmarks.
            </p>
          </div>

          {/* Sectors Grid */}
          <div className="industries-grid">
            {sectors.map((sec, idx) => (
              <div key={idx} className="industry-card">
                <div className="industry-card-icon">
                  <Landmark size={24} />
                </div>
                <h4>{sec.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'inherit', opacity: 0.8 }}>{sec.desc}</p>
              </div>
            ))}
          </div>

          <hr style={{ border: 'none', borderBottom: '1px solid #E5E7EB', margin: '2rem 0' }} />

          {/* Government Segment */}
          <div>
            <span className="section-subtitle">Public Sector</span>
            <h3 className="section-title" style={{ fontSize: '1.8rem' }}>Government Departments & Authorities</h3>
            <p style={{ color: '#666', marginBottom: '2rem' }}>
              We have completed tender works, sub-grade excavation, asphalt paving, and flyover elements under strict state and federal compliance codes.
            </p>
            
            <div className="client-logo-grid">
              {governmentPartners.map((govt, idx) => (
                <div key={idx} className="partner-logo-card">
                  <span style={{ fontSize: '0.95rem' }}>{govt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Private Segment */}
          <div style={{ marginTop: '2rem' }}>
            <span className="section-subtitle">Corporate Clients</span>
            <h3 className="section-title" style={{ fontSize: '1.8rem' }}>Private & Corporate Developers</h3>
            <p style={{ color: '#666', marginBottom: '2rem' }}>
              Building retail shopping malls, modern corporate office parks, luxury villas, and logistics warehouses on turnkey bases.
            </p>
            
            <div className="client-logo-grid">
              {privateClients.map((client, idx) => (
                <div key={idx} className="partner-logo-card" style={{ borderTop: '4px solid #F28C28' }}>
                  <span style={{ fontSize: '0.95rem' }}>{client}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Client Registration Guidelines Box */}
          <div 
            style={{ 
              marginTop: '4rem', 
              backgroundColor: '#F5F7FA', 
              borderRadius: '10px', 
              padding: '3rem',
              border: '1px solid #E5E7EB'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <Shield size={32} style={{ color: '#F28C28' }} />
              <h3 style={{ fontSize: '1.5rem', color: '#0B1F3A', margin: 0 }}>Vendor Registration & Joint Ventures</h3>
            </div>
            <p style={{ color: '#555', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
              DHRUVA BUILDERS is registered with PWD and NHAI classes. We actively participate in joint venture biddings for state road corridors, highway earthworks, and complex bridge viaduct cast layouts.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <span className="btn btn-outline" style={{ pointerEvents: 'none', cursor: 'default' }}>Class I Contractor Status</span>
              <span className="btn btn-outline" style={{ pointerEvents: 'none', cursor: 'default' }}>EPF & ESIC Compliant</span>
              <span className="btn btn-outline" style={{ pointerEvents: 'none', cursor: 'default' }}>GST Registered Organisation</span>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
