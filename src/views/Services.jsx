import React, { useState } from 'react';
import { HardHat, Columns, Home, Building2, Factory, Hammer, Layers, ShieldCheck, HelpCircle, Route, Milestone, Wrench } from 'lucide-react';

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const servicesData = [
    {
      id: 'srv-1',
      title: 'Road Construction',
      icon: Route,
      shortDesc: 'Construction of flexible and rigid pavements for urban and rural transportation networks.',
      longDesc: 'Dhruva Builders specializes in subgrade preparation, drainage stabilization, granular sub-base layout, and laying of high-durability bituminous or concrete pavements. We execute rural roads under development programs as well as major municipal multi-lane street corridors.',
      image: 'https://images.unsplash.com/photo-1531266752426-aad472b7bbf4?auto=format&fit=crop&w=800&q=80',
      scope: [
        'Flexible (Bituminous) & Rigid (Cement Concrete) Pavement Design',
        'Subgrade Soil Stabilization and Compaction',
        'Pavement Reconstruction and Overlaying Work',
        'Municipal Corridor Drainage Systems Integration',
        'Traffic Signage and Road Safety Marker Paint Laying'
      ],
      benefits: ['Long life cycles', 'High load compliance', 'Superior riding quality', 'Low maintenance overhead']
    },
    {
      id: 'srv-2',
      title: 'Highway Construction',
      icon: Milestone,
      shortDesc: 'Development of national and state highways with advanced engineering standards.',
      longDesc: 'We construct multi-lane expressways, national highways, and bypasses adhering to NHAI specifications. Our operations utilize automatic hot-mix plants, slipform concrete pavers, sensor-controlled bitumen pavers, and high-performance motor graders.',
      image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80',
      scope: [
        'Earthwork excavation, grading, embankment leveling',
        'Wet Mix Macadam (WMM) and Dense Bituminous Macadam (DBM) layout',
        'Laying of Bituminous Concrete (BC) or Dry Lean Concrete (DLC)',
        'Culverts, underpasses, toll plaza structures',
        'Slope stabilization, turfing, bio-engineering works'
      ],
      benefits: ['Fast mobilization', 'High-capacity machinery execution', 'NHAI guideline compliance', 'GPS-guided grading precision']
    },
    {
      id: 'srv-3',
      title: 'Bridge & Flyover Construction',
      icon: Columns,
      shortDesc: 'Design and execution of durable bridges, ROBs and flyovers.',
      longDesc: 'We design and build robust reinforced concrete and structural steel bridges, overpasses, and railway overbridges (ROBs). Our capability includes deep pile foundations, well foundations, precast prestressed girder casting, and launching gantry actions.',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
      scope: [
        'Bored Cast-in-Situ Piles and Well Foundations',
        'Precast Segmental Viaduct Construction',
        'Prestressed concrete girder casting and post-tensioning works',
        'Launching of heavy RCC and steel girder sections',
        'Bridge expansion joints and seismic bearing installations'
      ],
      benefits: ['High load tolerances', 'Advanced seismic safety design', 'Minimum traffic disruption workflow', 'Corrosion-resistant materials']
    },
    {
      id: 'srv-4',
      title: 'Residential Construction',
      icon: Home,
      shortDesc: 'Luxury villas, apartments, independent houses and residential townships.',
      longDesc: 'From high-density housing blocks to premium residential developments and townships, we execute complete layout services. Our residential projects feature modern structural framing, customized masonry options, premium plastering, and green landscaping.',
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
      scope: [
        'Multi-story RCC framed apartment structures',
        'Plumbing, electrical, fire detection, and MEP systems integration',
        'Township layouts with integrated roads and sewers',
        'Premium interior finishes and exterior cladding',
        'Rainwater harvesting and local solar panel installations'
      ],
      benefits: ['Vastu compliant layouts', 'Earthquake resistant framing', 'Premium visual styling', 'Sustainable materials usage']
    },
    {
      id: 'srv-5',
      title: 'Commercial Buildings',
      icon: Building2,
      shortDesc: 'Corporate offices, malls, hotels and commercial complexes.',
      longDesc: 'We build high-capacity commercial hubs, business towers, and shopping complexes. We deliver custom commercial spaces featuring high-capacity HVAC systems, curtain walls, structural steel roofing, escalators, and backup utilities.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      scope: [
        'Glass facade & structural glazing installations',
        'Large-span columnless office layout designs',
        'Multi-level basement parking systems',
        'HVAC and high-voltage substation integration',
        'Advanced fire sprinkler and evacuation grids'
      ],
      benefits: ['Optimized commercial space utility', 'Modern facade aesthetics', 'Energy efficient designs', 'Strict corporate code safety']
    },
    {
      id: 'srv-6',
      title: 'Industrial Construction',
      icon: Factory,
      shortDesc: 'Factories, warehouses, logistics parks and industrial infrastructure.',
      longDesc: 'We construct heavy industrial facilities, manufacturing plants, pre-engineered buildings (PEB), and massive logistical warehouses. We focus on heavy machinery foundation anchorings and flat, load-bearing concrete flooring.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      scope: [
        'Pre-Engineered Building (PEB) structure erections',
        'Heavy-duty floor layouts (Laser Screed concrete, epoxy coatings)',
        'Machine foundations with anti-vibration systems',
        'Industrial firewater tank and piping systems',
        'Electrical control room setups and trunking layouts'
      ],
      benefits: ['Rapid PEB mobilization', 'Ultra-flat floor precision', 'Heavy loading approvals', 'Vibration-isolated foundations']
    },
    {
      id: 'srv-7',
      title: 'Earthwork & Excavation',
      icon: HardHat,
      shortDesc: 'Bulk earthmoving, grading, leveling and excavation services.',
      longDesc: 'We execute large-scale site development, deep foundation excavation, highway embankments, and earth fill works. Backed by high-capacity crawler excavators, motor graders, dumpers, and double-drum road rollers.',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
      scope: [
        'Bulk excavation in soft soil, hard rock, or gravel',
        'Embankment construction and high-compaction filling',
        'Precision grading and leveling using total station layouts',
        'Soil cutting and slope protection retaining walls',
        'Site clearing, grubbing, and organic topsoil removal'
      ],
      benefits: ['Fast clearing speeds', 'Precision topographic controls', 'High-capacity dumper support', 'Stable earth layouts']
    },
    {
      id: 'srv-8',
      title: 'RCC & Concrete Works',
      icon: Layers,
      shortDesc: 'High-strength reinforced concrete structures for infrastructure projects.',
      longDesc: 'We perform complex mass concrete pours, structural columns, beams, rafts, retaining structures, and water storage reservoirs. We use automated batching plants, transit mixers, boom pumps, and durable system formwork.',
      image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
      scope: [
        'High-grade concrete mix designs (M30 to M60+)',
        'Raft foundation and mass-concrete pour controls',
        'Pre-cast RCC box drain fabrication and installations',
        'System modular formwork and scaffolding setups',
        'Rebar bending, detailing, and ultrasonic weld tests'
      ],
      benefits: ['Superior compressive strengths', 'Honeycombing-free compacting', 'Rapid curing schedules', 'Corrosion-proof reinforcement coating']
    },
    {
      id: 'srv-9',
      title: 'Asphalt Roads',
      icon: Route,
      shortDesc: 'Bituminous road construction using modern paving equipment.',
      longDesc: 'We develop flexible pavements for rural roads and expressways using advanced hot-mix asphalt. Our equipment lays uniform, highly water-resistant surfaces with excellent skid resistance and aggregate bonding.',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
      scope: [
        'Prime coat and tack coat spraying using auto distributors',
        'Dense Bituminous Macadam (DBM) mixing and laying',
        'Bituminous Concrete (BC) finish wear-course paving',
        'Asphalt compaction using tandem rollers and pneumatic rollers',
        'Pavement milling and structural overlays'
      ],
      benefits: ['Smooth riding quality', 'Quick cooling and road opening', 'High moisture resistance', 'Excellent aggregate adhesion']
    },
    {
      id: 'srv-10',
      title: 'Drainage & Sewer Projects',
      icon: Wrench,
      shortDesc: 'Storm water drains, sewer pipelines and urban infrastructure development.',
      longDesc: 'We lay structural underground pipelines, concrete box storm drains, cross drainage structures, and sewer trunk systems. Essential for urban storm prevention and utility setups.',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
      scope: [
        'Excavation and laying of large-diameter RCC pipelines',
        'Construction of cast-in-situ concrete stormwater box drains',
        'Sewer chamber and brick/concrete manhole installations',
        'Trenchless pipeline installation (Micro-tunneling)',
        'Road culverts and cross-drainage layout systems'
      ],
      benefits: ['Flooding-proof layouts', 'High pipe structural safety', 'Gravity alignment precision', 'Erosion-proof discharge zones']
    },
    {
      id: 'srv-11',
      title: 'EPC Contracting',
      icon: Hammer,
      shortDesc: 'Complete Engineering, Procurement and Construction solutions under one roof.',
      longDesc: 'Our primary mode for large ventures. Dhruva Builders handles detail design engineering, procurement of high-grade raw steel, cement, machinery, and final building execution, delivering ready-to-use infrastructure.',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
      scope: [
        'Detailed engineering drawing (CAD, BIM modelling)',
        'Strategic raw material procurement and vendor coordination',
        'Integrated site execution and project scheduling',
        'Pre-commissioning tests and compliance approvals',
        'Post-handover warranty and maintenance logs'
      ],
      benefits: ['Single point responsibility', 'Zero client coordination overhead', 'Optimized project budgeting', 'Strict design integrity']
    },
    {
      id: 'srv-12',
      title: 'Turnkey Infrastructure Projects',
      icon: ShieldCheck,
      shortDesc: 'End-to-end project execution from planning to final handover.',
      longDesc: 'We handle the complete development life cycle—including design, site clearings, civil layouts, interior fittings, mechanical setups, electrical commissions, and PWD/municipal clearance handover.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      scope: [
        'Site feasibility surveys and master planning',
        'Civil works, foundations, structures, envelope layouts',
        'Full utility connection setups (substations, water systems)',
        'Final interior finishes, fittings, and HVAC commissions',
        'Liaison for statutory department approvals'
      ],
      benefits: ['Hassle-free handover', 'Fixed timeline pricing', 'Optimized value engineering', 'Complete regulatory approvals']
    }
  ];

  return (
    <div>
      {/* View Header Banner */}
      <section className="view-header-banner">
        <div className="container">
          <h1 className="view-header-title">Our Services</h1>
          <p className="view-header-subtitle">Engineering Solutions with Strength, Precision & Safety</p>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-6">
            <span className="section-subtitle">What We Excel In</span>
            <h2 className="section-title center">Comprehensive Construction Portfolio</h2>
          </div>

          <div className="services-grid">
            {servicesData.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-card-img-box">
                  <img src={service.image} alt={service.title} className="service-card-img" />
                  <div className="service-card-icon-tag">
                    {React.createElement(service.icon || HardHat, { size: 20 })}
                  </div>
                </div>
                <div className="service-card-content">
                  <div>
                    <h3 className="service-card-title">{service.title}</h3>
                    <p className="service-card-desc">{service.shortDesc}</p>
                  </div>
                  <button 
                    className="service-card-btn" 
                    onClick={() => setSelectedService(service)}
                  >
                    Explore Scope & Benefits &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Modal */}
      {selectedService && (
        <div className="modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="modal-content-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedService(null)}>
              &times;
            </button>
            <img src={selectedService.image} alt={selectedService.title} className="modal-hero-img" />
            
            <div className="modal-body">
              <div className="modal-title-row">
                {React.createElement(selectedService.icon || HardHat, { size: 32 })}
                <h2 className="modal-title">{selectedService.title}</h2>
              </div>
              
              <p className="modal-desc">{selectedService.longDesc}</p>
              
              <h4 className="modal-section-h">Core Scope of Operations</h4>
              <ul className="modal-list">
                {selectedService.scope.map((item, idx) => (
                  <li key={idx} className="modal-list-item">
                    <ShieldCheck size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              <h4 className="modal-section-h">Key Engineering Benefits</h4>
              <div className="modal-benefits-grid">
                {selectedService.benefits.map((benefit, idx) => (
                  <span key={idx} className="modal-benefit-tag">
                    {benefit}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
