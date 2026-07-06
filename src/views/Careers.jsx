import React, { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import { Briefcase, Calendar, MapPin, User, FileText, Send } from 'lucide-react';

export default function Careers() {
  const { addCareerApplication } = useContext(DataContext);
  const [selectedJob, setSelectedJob] = useState('Senior Civil Engineer (Highways)');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '3-5 Years',
    resumeUrl: '',
    coverLetter: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const jobs = [
    {
      title: 'Senior Civil Engineer (Highways)',
      location: 'Patna Site Office',
      type: 'Full Time',
      experience: '8+ Years',
      description: 'Responsible for site preparation, alignment markings, dense bituminous macadam (DBM) compaction controls, subcontractor oversight, and client billing audits for highway projects.',
      requirements: [
        'B.Tech / BE in Civil Engineering from a recognized institute.',
        'Prior experience running NHAI/MoRTH highway projects.',
        'Expertise in total station layout surveys and road grader calibrations.'
      ]
    },
    {
      title: 'Project Manager (Bridges & ROBs)',
      location: 'Delhi NCR Sites',
      type: 'Full Time',
      experience: '12+ Years',
      description: 'Managing end-to-end launching gantry execution, prestressed girders, foundation well checks, scheduling in MS Project, and regulatory safety compliance.',
      requirements: [
        'M.Tech / B.Tech in Structural/Civil Engineering.',
        'Proven track record delivering at least 2 flyover or ROB segment castings.',
        'Excellent resource balancing and billing reconciliation skills.'
      ]
    },
    {
      title: 'HSE Safety Officer',
      location: 'Various Project Sites',
      type: 'Full Time',
      experience: '5+ Years',
      description: 'Supervising worker safety briefings, scaffold structural inspects, safety harness audits, fire extinguisher positions, and maintaining zero-accident records on active sites.',
      requirements: [
        'Diploma in Industrial Safety (Govt Recognized) / NEBOSH certificate.',
        'Experience on large road/bridge construction sites.',
        'Strong commanding and training capabilities.'
      ]
    }
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleApplyNow = (jobTitle) => {
    setSelectedJob(jobTitle);
    const formElement = document.getElementById('apply-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addCareerApplication({
      ...formData,
      jobTitle: selectedJob
    });
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', experience: '3-5 Years', resumeUrl: '', coverLetter: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div>
      {/* View Header Banner */}
      <section className="view-header-banner">
        <div className="container">
          <h1 className="view-header-title">Join Our Engineering Team</h1>
          <p className="view-header-subtitle">Build a Strong Career with DHRUVA BUILDERS</p>
        </div>
      </section>

      {/* Careers Section */}
      <section className="section-padding">
        <div className="container careers-grid">
          
          {/* Active Openings */}
          <div>
            <span className="section-subtitle">Active Openings</span>
            <h2 className="section-title">Current Job Openings</h2>
            
            <div className="careers-list">
              {jobs.map((job) => (
                <div key={job.title} className="job-card">
                  <div className="job-header">
                    <div>
                      <h3 className="job-title">{job.title}</h3>
                      <div className="job-tags">
                        <span className="job-tag"><MapPin size={12} style={{ display: 'inline', marginRight: '0.2rem' }} /> {job.location}</span>
                        <span className="job-tag"><Briefcase size={12} style={{ display: 'inline', marginRight: '0.2rem' }} /> {job.type}</span>
                        <span className="job-tag job-tag-orange"><Calendar size={12} style={{ display: 'inline', marginRight: '0.2rem' }} /> Exp: {job.experience}</span>
                      </div>
                    </div>
                  </div>
                  <p className="job-desc">{job.description}</p>
                  
                  <span className="job-requirements-title">Core Requirements:</span>
                  <ul className="job-requirements-list">
                    {job.requirements.map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                  
                  <button 
                    className="btn btn-outline apply-button-trigger"
                    onClick={() => handleApplyNow(job.title)}
                  >
                    Apply for this Position &rarr;
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Application Form */}
          <div className="careers-apply-form-box" id="apply-form-section">
            <h3 style={{ fontSize: '1.8rem', color: '#0B1F3A', marginBottom: '1.5rem' }}>Submit Application</h3>
            
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label className="form-label">Position Applying For</label>
                  <select 
                    name="selectedJob" 
                    className="form-input" 
                    value={selectedJob} 
                    onChange={(e) => setSelectedJob(e.target.value)}
                  >
                    {jobs.map(j => <option key={j.title}>{j.title}</option>)}
                  </select>
                </div>

                <div>
                  <label className="form-label">Full Name *</label>
                  <input 
                    type="text" 
                    name="name" 
                    className="form-input" 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    required 
                    placeholder="e.g. Rajesh Mishra"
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
                      placeholder="e.g. email@example.com"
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
                      placeholder="e.g. +91 99887 76655"
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Total Professional Experience *</label>
                  <select 
                    name="experience" 
                    className="form-input" 
                    value={formData.experience} 
                    onChange={handleInputChange}
                  >
                    <option>1-3 Years</option>
                    <option>3-5 Years</option>
                    <option>5-8 Years</option>
                    <option>8-12 Years</option>
                    <option>12+ Years</option>
                  </select>
                </div>

                <div>
                  <label className="form-label">Resume (Link / Filename) *</label>
                  <input 
                    type="text" 
                    name="resumeUrl" 
                    className="form-input" 
                    value={formData.resumeUrl} 
                    onChange={handleInputChange} 
                    required 
                    placeholder="Provide a Google Drive link or file name"
                  />
                </div>

                <div>
                  <label className="form-label">Cover Letter / Executive Summary *</label>
                  <textarea 
                    name="coverLetter" 
                    className="form-input" 
                    value={formData.coverLetter} 
                    onChange={handleInputChange} 
                    required 
                    placeholder="Write a brief cover letter highlighting your experience..."
                  ></textarea>
                </div>

                {submitted && (
                  <div className="form-message success">
                    Application for "{selectedJob}" submitted successfully! Our HR team will reach out after review.
                  </div>
                )}

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={16} style={{ marginRight: '0.5rem' }} /> Submit Application
                </button>
              </div>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}
