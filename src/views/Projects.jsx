import React, { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import { Briefcase, Calendar, CheckSquare, Layers, User, Award, IndianRupee } from 'lucide-react';

export default function Projects() {
  const { projects } = useContext(DataContext);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'roads', label: 'Roads' },
    { id: 'highways', label: 'Highways' },
    { id: 'bridges', label: 'Bridges' },
    { id: 'residential', label: 'Residential' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'industrial', label: 'Industrial' },
    { id: 'epc', label: 'EPC Contracting' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <div>
      {/* View Header Banner */}
      <section className="view-header-banner">
        <div className="container">
          <h1 className="view-header-title">Our Infrastructure Landmark Projects</h1>
          <p className="view-header-subtitle">Precision Civil Construction Across India</p>
        </div>
      </section>

      {/* Filter Tabs & Grid Section */}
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

          {/* Grid */}
          <div className="projects-grid">
            {filteredProjects.map((project) => (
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
                  <button 
                    className="project-card-btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    View Project Profile &rarr;
                  </button>
                </div>
              </div>
            ))}
            
            {filteredProjects.length === 0 && (
              <div style={{ gridColumn: 'span 3', textAlign: 'center', padding: '3rem', color: '#666' }}>
                No active projects found under this category. Custom projects can be added in the Admin Portal!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProject(null)}>
              &times;
            </button>
            <img src={selectedProject.image} alt={selectedProject.title} className="modal-hero-img" />
            
            <div className="modal-body">
              <div className="modal-title-row">
                <Briefcase size={28} style={{ color: '#F28C28' }} />
                <h2 className="modal-title">{selectedProject.title}</h2>
              </div>
              
              <div 
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1fr 1fr', 
                  gap: '1.5rem', 
                  backgroundColor: '#F5F7FA',
                  padding: '1.5rem',
                  borderRadius: '8px',
                  marginBottom: '2rem',
                  fontSize: '0.95rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <User size={18} style={{ color: '#0B1F3A' }} />
                  <div>
                    <span style={{ color: '#666', fontSize: '0.8rem', display: 'block' }}>Client / Authority</span>
                    <strong>{selectedProject.client}</strong>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <IndianRupee size={18} style={{ color: '#0B1F3A' }} />
                  <div>
                    <span style={{ color: '#666', fontSize: '0.8rem', display: 'block' }}>Contract Value</span>
                    <strong>{selectedProject.budget}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Calendar size={18} style={{ color: '#0B1F3A' }} />
                  <div>
                    <span style={{ color: '#666', fontSize: '0.8rem', display: 'block' }}>Execution Period</span>
                    <strong>{selectedProject.duration}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <CheckSquare size={18} style={{ color: '#0B1F3A' }} />
                  <div>
                    <span style={{ color: '#666', fontSize: '0.8rem', display: 'block' }}>Current Status</span>
                    <strong 
                      style={{ 
                        color: selectedProject.status === 'Completed' ? '#10B981' : '#F28C28',
                        textTransform: 'uppercase',
                        fontSize: '0.9rem'
                      }}
                    >
                      {selectedProject.status}
                    </strong>
                  </div>
                </div>
              </div>

              <h4 className="modal-section-h">Project Scope & Summary</h4>
              <p className="modal-desc" style={{ whiteSpace: 'pre-line' }}>{selectedProject.description}</p>
              
              <h4 className="modal-section-h">Engineering Details</h4>
              <ul className="modal-list">
                <li className="modal-list-item">
                  <Award size={16} style={{ color: '#10B981' }} />
                  <span>ISO 9001:2015 Quality Tested Concrete Elements</span>
                </li>
                <li className="modal-list-item">
                  <Award size={16} style={{ color: '#10B981' }} />
                  <span>Topographic alignment mapped with Total Station & GPS Graders</span>
                </li>
                <li className="modal-list-item">
                  <Award size={16} style={{ color: '#10B981' }} />
                  <span>Pavement Roughness index certified below NHAI threshold limit</span>
                </li>
                <li className="modal-list-item">
                  <Award size={16} style={{ color: '#10B981' }} />
                  <span>Comprehensive safety protocols enforced during overhead girder casting</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
