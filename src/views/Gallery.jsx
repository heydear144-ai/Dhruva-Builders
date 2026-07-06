import React, { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import { Eye, Image as ImageIcon } from 'lucide-react';

export default function Gallery() {
  const { gallery } = useContext(DataContext);
  const [activeFilter, setActiveFilter] = useState('all');
  const [zoomedImage, setZoomedImage] = useState(null);

  const filters = [
    { id: 'all', label: 'All Photos' },
    { id: 'roads', label: 'Roads' },
    { id: 'highways', label: 'Highways' },
    { id: 'bridges', label: 'Bridges' },
    { id: 'residential', label: 'Residential' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'industrial', label: 'Industrial' },
    { id: 'infrastructure', label: 'Infrastructure' }
  ];

  const filteredGallery = activeFilter === 'all'
    ? gallery
    : gallery.filter(item => item.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <div>
      {/* View Header Banner */}
      <section className="view-header-banner">
        <div className="container">
          <h1 className="view-header-title">Media & Project Gallery</h1>
          <p className="view-header-subtitle">Visual Insights into Active Construction & Infrastructure Work</p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding">
        <div className="container">
          
          {/* Filters */}
          <div className="filter-tabs-wrapper">
            {filters.map((filter) => (
              <button
                key={filter.id}
                className={`filter-tab-btn ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Masonry-style Grid */}
          <div className="gallery-grid">
            {filteredGallery.map((item) => (
              <div 
                key={item.id} 
                className="gallery-item"
                onClick={() => setZoomedImage(item.image)}
              >
                <img src={item.image} alt={item.title} className="gallery-item-img" />
                <div className="gallery-item-overlay">
                  <Eye size={30} />
                  <span className="gallery-item-title">{item.title}</span>
                  <span className="gallery-item-category">{item.category}</span>
                </div>
              </div>
            ))}
            
            {filteredGallery.length === 0 && (
              <div style={{ gridColumn: 'span 3', textAlign: 'center', padding: '3rem', color: '#666' }}>
                No images available in this category. You can upload or link photos in the Admin Portal!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Lightbox / Zoom Overlay */}
      {zoomedImage && (
        <div className="modal-overlay" onClick={() => setZoomedImage(null)} style={{ cursor: 'pointer' }}>
          <div 
            style={{ 
              maxWidth: '90%', 
              maxHeight: '90%', 
              position: 'relative',
              borderRadius: '8px',
              overflow: 'hidden'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="modal-close-btn" 
              onClick={() => setZoomedImage(null)}
              style={{ position: 'absolute', top: '15px', right: '15px' }}
            >
              &times;
            </button>
            <img 
              src={zoomedImage} 
              alt="Zoomed project view" 
              style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '85vh', objectFit: 'contain' }} 
            />
          </div>
        </div>
      )}
    </div>
  );
}
