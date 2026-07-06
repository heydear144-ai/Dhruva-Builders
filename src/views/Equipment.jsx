import React from 'react';
import { Truck, Cpu, PenTool as Tool, Compass } from 'lucide-react';

export default function Equipment() {
  const machinery = [
    {
      name: 'Crawler Excavators',
      desc: 'High-power hydraulic track excavators utilized for bulk site excavation, trench clearing, earthwork cutting, and handling heavy rocky sub-strata.',
      capacity: '20 - 30 Metric Tons',
      make: 'Tata Hitachi / Hyundai Heavy Industries',
      usage: 'Bulk excavation, foundation digging, rock breaking',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Asphalt Paver Finishers',
      desc: 'Sensor-controlled asphalt pavers capable of laying smooth wearing courses on highways with automated grade control systems for maximum riding quality.',
      capacity: '9.0 Meter Paving Width',
      make: 'Vögele (Wirtgen Group) / Caterpillar',
      usage: 'Bituminous concrete laying, highway paving finish',
      image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Vibratory Soil Compactors',
      desc: 'Heavy vibratory rollers configured for single-drum or double-drum asphalt and soil consolidation. Ensures dense structural sub-base layers.',
      capacity: '10 - 12 Metric Tons (Vibratory Load)',
      make: 'Hamm / Dynapac / CASE India',
      usage: 'Subgrade and bituminous layer compaction',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Transit Mixers & Boom Pumps',
      desc: 'Mobile agitator transit mixers coupled with telescopic boom concrete pumps to deliver ready-mix concrete directly to tall structural floors or bridge decks.',
      capacity: '6 m³ - 8 m³ Drum Capacity / 36m Boom',
      make: 'Schwing Stetter / Putzmeister',
      usage: 'Concrete delivery and vertical pumping',
      image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Motor Graders',
      desc: 'Precision grade blade machines for leveling subgrades, spreading granular sub-base, and trimming shoulders along wide highway corridors.',
      capacity: '150 - 200 Horsepower (HP)',
      make: 'Caterpillar (CAT) / CASE',
      usage: 'Granular sub-base spreading, slope trimming',
      image: 'https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Telescopic Tower & Mobile Cranes',
      desc: 'Mobile rough-terrain cranes and fixed high-altitude tower cranes utilized for structural steel launching and hoisting heavy materials.',
      capacity: '50 - 120 Ton Lifting Capacity',
      make: 'ACE Cranes / SANY / Liebherr',
      usage: 'Structural girder lifting, high-rise material hoisting',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <div>
      {/* View Header Banner */}
      <section className="view-header-banner">
        <div className="container">
          <h1 className="view-header-title">Our Construction Machinery Fleet</h1>
          <p className="view-header-subtitle">Advanced Execution Machinery Powering Project Delivery</p>
        </div>
      </section>

      {/* Machinery Fleet Grid */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-6">
            <span className="section-subtitle">Heavy Equipment Muscle</span>
            <h2 className="section-title center">Engineered Fleet & Capacity</h2>
            <p style={{ maxWidth: '700px', margin: '0 auto', color: '#666' }}>
              Dhruva Builders owns and maintains a robust pool of heavy machinery. Our self-owned fleet reduces dependency on external rentals, assuring continuous project schedules and strict quality compliance on site.
            </p>
          </div>

          <div className="equipment-grid">
            {machinery.map((item, idx) => (
              <div key={idx} className="equip-card">
                <div className="equip-img-box">
                  <img src={item.image} alt={item.name} className="equip-img" />
                </div>
                <div className="equip-card-content">
                  <h3 className="equip-name">{item.name}</h3>
                  <p className="equip-desc">{item.desc}</p>
                  
                  <ul className="equip-specs">
                    <li>
                      <span className="equip-spec-label">Capacity / Spec:</span>
                      <span>{item.capacity}</span>
                    </li>
                    <li>
                      <span className="equip-spec-label">Engine / Make:</span>
                      <span>{item.make}</span>
                    </li>
                    <li>
                      <span className="equip-spec-label">Primary Duty:</span>
                      <span>{item.usage}</span>
                    </li>
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div 
            style={{ 
              marginTop: '4rem', 
              backgroundColor: '#0B1F3A', 
              color: 'white', 
              borderRadius: '10px', 
              padding: '3rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '2rem'
            }}
          >
            <div style={{ maxWidth: '600px' }}>
              <h3 style={{ color: 'white', fontSize: '1.6rem', marginBottom: '0.5rem' }}>Need Specialized Equipment Support?</h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem' }}>
                We maintain active supply lines for heavy static piling rigs, wet-mix concrete batching plants, and mechanical stone crushers to meet project-specific civil demands.
              </p>
            </div>
            <div>
              <a href="mailto:info@dhruvabuilders.in" className="btn btn-primary" style={{ border: 'none' }}>
                Contact Assets Team
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
