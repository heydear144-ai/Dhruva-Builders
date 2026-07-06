import React, { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import { 
  Database, FileText, Layout, Image, Briefcase, Mail, LogOut, Check,
  Edit2, Trash2, Plus, ArrowLeft, RefreshCw, Eye
} from 'lucide-react';

export default function Admin() {
  const {
    projects, gallery, blogs, enquiries, careers,
    addProject, updateProject, deleteProject,
    addGalleryItem, deleteGalleryItem,
    addBlogPost, updateBlogPost, deleteBlogPost,
    updateEnquiryStatus, deleteEnquiry
  } = useContext(DataContext);

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Tab State: 'enquiries', 'careers', 'projects', 'gallery', 'blogs'
  const [activeTab, setActiveTab] = useState('enquiries');

  // Form states
  const [projectForm, setProjectForm] = useState(null); // null or project object { id, title, category, description, client, duration, budget, status, image }
  const [blogForm, setBlogForm] = useState(null); // null or blog object { id, title, excerpt, content, author, readTime, category, image }
  const [galleryForm, setGalleryForm] = useState({ title: '', category: 'Roads', image: '' });
  const [galleryFormOpen, setGalleryFormOpen] = useState(false);

  // Auth Handler
  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === 'admin') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid passcode. Use "admin" to log in.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasswordInput('');
  };

  // Projects CRUD handlers
  const handleSaveProject = (e) => {
    e.preventDefault();
    if (projectForm.id) {
      updateProject(projectForm);
    } else {
      addProject(projectForm);
    }
    setProjectForm(null);
  };

  const handleEditProjectClick = (proj) => {
    setProjectForm(proj);
  };

  const handleAddProjectClick = () => {
    setProjectForm({
      title: '',
      category: 'highways',
      description: '',
      client: '',
      duration: '',
      budget: '',
      status: 'In Progress',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80'
    });
  };

  // Blogs CRUD handlers
  const handleSaveBlog = (e) => {
    e.preventDefault();
    if (blogForm.id) {
      updateBlogPost(blogForm);
    } else {
      addBlogPost(blogForm);
    }
    setBlogForm(null);
  };

  const handleEditBlogClick = (post) => {
    setBlogForm(post);
  };

  const handleAddBlogClick = () => {
    setBlogForm({
      title: '',
      excerpt: '',
      content: '',
      author: 'Sudhanshu Singh',
      readTime: '5 Min Read',
      category: 'Technology',
      image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80'
    });
  };

  // Gallery Handlers
  const handleAddGallerySubmit = (e) => {
    e.preventDefault();
    addGalleryItem(galleryForm);
    setGalleryForm({ title: '', category: 'Roads', image: '' });
    setGalleryFormOpen(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-auth-wrapper">
        <div className="text-center mb-4">
          <Database size={48} style={{ color: '#F28C28', marginBottom: '1rem' }} />
          <h2 style={{ fontSize: '1.8rem', color: '#0B1F3A' }}>Admin Portal Control</h2>
          <p style={{ fontSize: '0.9rem', color: '#666' }}>Enter authorization code to manage company assets.</p>
        </div>
        
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Passcode *</label>
            <input 
              type="password" 
              className="form-input" 
              value={passwordInput} 
              onChange={(e) => setPasswordInput(e.target.value)} 
              placeholder="Enter passcode (hint: admin)"
              required
            />
          </div>
          {authError && <p style={{ color: 'red', fontSize: '0.85rem', marginBottom: '1rem' }}>{authError}</p>}
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Authenticate Portal
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-dashboard section-padding">
      <div className="container">
        
        {/* Header Row */}
        <div className="admin-header-row">
          <div>
            <h1 style={{ color: '#0B1F3A', fontSize: '2.2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Database style={{ color: '#F28C28' }} /> Dhruva Admin Hub
            </h1>
            <p style={{ color: '#666', fontSize: '0.95rem' }}>Synchronized with live client-facing database.</p>
          </div>
          <button className="admin-logout-btn" onClick={handleLogout}>
            <LogOut size={14} style={{ display: 'inline', marginRight: '0.4rem' }} /> Logout Portal
          </button>
        </div>

        {/* Dashboard Panels */}
        <div className="admin-layout-container">
          
          {/* Sidebar Menu */}
          <aside className="admin-sidebar-menu">
            <div 
              className={`admin-menu-item ${activeTab === 'enquiries' ? 'active' : ''}`}
              onClick={() => { setActiveTab('enquiries'); setProjectForm(null); setBlogForm(null); }}
            >
              <Mail size={16} /> Enquiries ({enquiries.length})
            </div>
            <div 
              className={`admin-menu-item ${activeTab === 'careers' ? 'active' : ''}`}
              onClick={() => { setActiveTab('careers'); setProjectForm(null); setBlogForm(null); }}
            >
              <Briefcase size={16} /> Applications ({careers.length})
            </div>
            <div 
              className={`admin-menu-item ${activeTab === 'projects' ? 'active' : ''}`}
              onClick={() => { setActiveTab('projects'); setProjectForm(null); setBlogForm(null); }}
            >
              <Layout size={16} /> Manage Projects ({projects.length})
            </div>
            <div 
              className={`admin-menu-item ${activeTab === 'gallery' ? 'active' : ''}`}
              onClick={() => { setActiveTab('gallery'); setProjectForm(null); setBlogForm(null); }}
            >
              <Image size={16} /> Site Photos ({gallery.length})
            </div>
            <div 
              className={`admin-menu-item ${activeTab === 'blogs' ? 'active' : ''}`}
              onClick={() => { setActiveTab('blogs'); setProjectForm(null); setBlogForm(null); }}
            >
              <FileText size={16} /> Manage Blogs ({blogs.length})
            </div>
          </aside>

          {/* Main Work Area */}
          <main className="admin-main-panel">
            
            {/* TAB: ENQUIRIES */}
            {activeTab === 'enquiries' && (
              <div>
                <h3 style={{ borderBottom: '2px solid #F5F7FA', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Consultation & Contact Enquiries</h3>
                <div className="admin-table-container">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Enquiry Category</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enquiries.map((enq) => (
                        <tr key={enq.id}>
                          <td className="admin-nowrap">{enq.date}</td>
                          <td>
                            <strong>{enq.name}</strong>
                            <span style={{ display: 'block', fontSize: '0.75rem', color: '#666' }}>{enq.email}</span>
                          </td>
                          <td className="admin-nowrap">{enq.phone}</td>
                          <td>
                            <span style={{ fontWeight: 600 }}>{enq.service || enq.subject}</span>
                            <span style={{ display: 'block', fontSize: '0.75rem', color: '#F28C28', textTransform: 'uppercase' }}>{enq.type}</span>
                            <span style={{ display: 'block', fontSize: '0.8rem', color: '#555', fontStyle: 'italic', maxWidth: '280px' }}>"{enq.message}"</span>
                          </td>
                          <td className="admin-nowrap">
                            <span className={`badge-status ${enq.status === 'new' ? 'new' : enq.status === 'in-progress' ? 'in-progress' : 'completed'}`}>
                              {enq.status}
                            </span>
                          </td>
                          <td className="admin-actions admin-nowrap">
                            {enq.status !== 'answered' && (
                              <button 
                                className="btn-action btn-action-edit"
                                onClick={() => updateEnquiryStatus(enq.id, enq.status === 'new' ? 'in-progress' : 'answered')}
                                title="Advance status"
                              >
                                <Check size={14} />
                              </button>
                            )}
                            {enq.status !== 'new' && (
                              <button
                                className="btn-action"
                                onClick={() => updateEnquiryStatus(enq.id, 'new')}
                                title="Reset status"
                              >
                                <RefreshCw size={12} />
                              </button>
                            )}
                            <button 
                              className="btn-action btn-action-delete"
                              onClick={() => deleteEnquiry(enq.id)}
                              title="Delete record"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {enquiries.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>Zero enquiry forms received.</div>
                  )}
                </div>
              </div>
            )}

            {/* TAB: CAREERS APPLICATIONS */}
            {activeTab === 'careers' && (
              <div>
                <h3 style={{ borderBottom: '2px solid #F5F7FA', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Job Applicants</h3>
                <div className="admin-table-container">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Candidate</th>
                        <th>Contact</th>
                        <th>Job details</th>
                        <th>Applicant Letter</th>
                      </tr>
                    </thead>
                    <tbody>
                      {careers.map((car) => (
                        <tr key={car.id}>
                          <td className="admin-nowrap">{car.date}</td>
                          <td>
                            <strong>{car.name}</strong>
                            <span style={{ display: 'block', fontSize: '0.75rem', color: '#666' }}>Exp: {car.experience}</span>
                          </td>
                          <td className="admin-nowrap">
                            {car.phone}
                            <span style={{ display: 'block', fontSize: '0.75rem', color: '#666' }}>{car.email}</span>
                          </td>
                                              <td>
  <strong>{car.jobTitle}</strong>
  <span style={{ display: 'block', fontSize: '0.8rem' }}>
    Resume:{" "}
    <a 
      href={car.resumeUrl} 
      download 
      target="_blank" 
      rel="noopener noreferrer"
      style={{ color: '#25D366', textDecoration: 'none', cursor: 'pointer' }}
    >
      Download File
    </a>
  </span>
</td>
     
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {careers.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>Zero applications received.</div>
                  )}
                </div>
              </div>
            )}

            {/* TAB: PROJECTS CRUD */}
            {activeTab === 'projects' && (
              <div>
                {!projectForm ? (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3 style={{ margin: 0 }}>Project Landmark List</h3>
                      <button className="btn btn-primary" onClick={handleAddProjectClick} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                        <Plus size={14} style={{ marginRight: '0.3rem' }} /> Add New Project
                      </button>
                    </div>

                    <div className="admin-table-container">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Preview</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Client Details</th>
                            <th>Budget / Duration</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {projects.map((proj) => (
                            <tr key={proj.id}>
                              <td>
                                <img src={proj.image} alt="" style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                              </td>
                              <td><strong>{proj.title}</strong></td>
                              <td className="admin-nowrap"><span style={{ textTransform: 'uppercase', fontSize: '0.8rem', color: '#F28C28', fontWeight: 600 }}>{proj.category}</span></td>
                              <td>{proj.client}</td>
                              <td className="admin-nowrap">
                                <span>{proj.budget}</span>
                                <span style={{ display: 'block', fontSize: '0.75rem', color: '#666' }}>{proj.duration}</span>
                              </td>
                              <td className="admin-nowrap">
                                <span className={`badge-status ${proj.status === 'Completed' ? 'completed' : 'in-progress'}`}>{proj.status}</span>
                              </td>
                              <td className="admin-actions admin-nowrap">
                                <button className="btn-action btn-action-edit" onClick={() => handleEditProjectClick(proj)}>
                                  <Edit2 size={14} />
                                </button>
                                <button className="btn-action btn-action-delete" onClick={() => deleteProject(proj.id)}>
                                  <Trash2 size={14} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  /* Project Form (Add/Edit) */
                  <div>
                    <button className="blog-back-btn" onClick={() => setProjectForm(null)}>
                      <ArrowLeft size={14} /> Cancel Editing
                    </button>
                    
                    <form className="admin-form" onSubmit={handleSaveProject}>
                      <h4 className="admin-form-header">{projectForm.id ? 'Edit Project Profile' : 'Register New Project'}</h4>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                          <label className="form-label">Project Title *</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            value={projectForm.title} 
                            onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                            required
                          />
                        </div>
                        <div>
                          <label className="form-label">Project Category *</label>
                          <select 
                            className="form-input"
                            value={projectForm.category}
                            onChange={(e) => setProjectForm({...projectForm, category: e.target.value})}
                          >
                            <option value="roads">Roads</option>
                            <option value="highways">Highways</option>
                            <option value="bridges">Bridges</option>
                            <option value="residential">Residential</option>
                            <option value="commercial">Commercial</option>
                            <option value="industrial">Industrial</option>
                            <option value="epc">EPC contracting</option>
                          </select>
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                          <label className="form-label">Client Authority *</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            value={projectForm.client} 
                            onChange={(e) => setProjectForm({...projectForm, client: e.target.value})}
                            required
                          />
                        </div>
                        <div>
                          <label className="form-label">Contract Value / Budget *</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            value={projectForm.budget} 
                            onChange={(e) => setProjectForm({...projectForm, budget: e.target.value})}
                            required
                            placeholder="e.g. ₹220 Crore"
                          />
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                          <label className="form-label">Duration *</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            value={projectForm.duration} 
                            onChange={(e) => setProjectForm({...projectForm, duration: e.target.value})}
                            required
                            placeholder="e.g. 24 Months"
                          />
                        </div>
                        <div>
                          <label className="form-label">Execution Status</label>
                          <select 
                            className="form-input"
                            value={projectForm.status}
                            onChange={(e) => setProjectForm({...projectForm, status: e.target.value})}
                          >
                            <option value="Completed">Completed</option>
                            <option value="In Progress">In Progress</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="form-label">Project Image URL *</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          value={projectForm.image} 
                          onChange={(e) => setProjectForm({...projectForm, image: e.target.value})}
                          required
                        />
                      </div>

                      <div>
                        <label className="form-label">Technical Scope & Description *</label>
                        <textarea 
                          className="form-input"
                          value={projectForm.description}
                          onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                          required
                          style={{ minHeight: '120px' }}
                        ></textarea>
                      </div>

                      <div className="admin-form-buttons">
                        <button type="submit" className="btn btn-primary">Save Project Profile</button>
                        <button type="button" className="btn btn-outline" onClick={() => setProjectForm(null)}>Cancel</button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            )}

            {/* TAB: GALLERY CONTROL */}
            {activeTab === 'gallery' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ margin: 0 }}>Site Photo Gallery</h3>
                  <button className="btn btn-primary" onClick={() => setGalleryFormOpen(!galleryFormOpen)} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                    <Plus size={14} style={{ marginRight: '0.3rem' }} /> Add Photo
                  </button>
                </div>

                {galleryFormOpen && (
                  <form className="admin-form" onSubmit={handleAddGallerySubmit} style={{ marginBottom: '2rem' }}>
                    <h4 className="admin-form-header">Add Site Photograph</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div>
                        <label className="form-label">Title / Caption *</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          value={galleryForm.title} 
                          onChange={(e) => setGalleryForm({...galleryForm, title: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="form-label">Category *</label>
                        <select 
                          className="form-input"
                          value={galleryForm.category}
                          onChange={(e) => setGalleryForm({...galleryForm, category: e.target.value})}
                        >
                          <option>Roads</option>
                          <option>Highways</option>
                          <option>Bridges</option>
                          <option>Residential</option>
                          <option>Commercial</option>
                          <option>Industrial</option>
                          <option>Infrastructure</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="form-label">Image URL *</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        value={galleryForm.image} 
                        onChange={(e) => setGalleryForm({...galleryForm, image: e.target.value})}
                        required
                        placeholder="Paste image link"
                      />
                    </div>
                    <div className="admin-form-buttons">
                      <button type="submit" className="btn btn-primary">Add Photo</button>
                      <button type="button" className="btn btn-outline" onClick={() => setGalleryFormOpen(false)}>Cancel</button>
                    </div>
                  </form>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                  {gallery.map((item) => (
                    <div key={item.id} style={{ border: '1px solid #E5E7EB', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#F9FAFB', position: 'relative' }}>
                      <img src={item.image} alt="" style={{ width: '100%', height: '110px', objectFit: 'cover' }} />
                      <div style={{ padding: '0.75rem' }}>
                        <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</span>
                        <span style={{ fontSize: '0.7rem', color: '#F28C28', textTransform: 'uppercase', fontWeight: '600' }}>{item.category}</span>
                      </div>
                      <button 
                        onClick={() => deleteGalleryItem(item.id)}
                        style={{ position: 'absolute', top: '5px', right: '5px', backgroundColor: 'rgba(239, 68, 68, 0.9)', color: 'white', border: 'none', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifycontent: 'center', fontSize: '0.9rem' }}
                        title="Delete image"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: BLOG CONTROL */}
            {activeTab === 'blogs' && (
              <div>
                {!blogForm ? (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3 style={{ margin: 0 }}>Technical Publications</h3>
                      <button className="btn btn-primary" onClick={handleAddBlogClick} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                        <Plus size={14} style={{ marginRight: '0.3rem' }} /> Write New Blog
                      </button>
                    </div>

                    <div className="admin-table-container">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Preview</th>
                            <th>Title</th>
                            <th>Author</th>
                            <th>Published Date</th>
                            <th>Read Time / Category</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {blogs.map((post) => (
                            <tr key={post.id}>
                              <td>
                                <img src={post.image} alt="" style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                              </td>
                              <td><strong>{post.title}</strong></td>
                              <td className="admin-nowrap">{post.author}</td>
                              <td className="admin-nowrap">{post.date}</td>
                              <td className="admin-nowrap">
                                <span>{post.readTime}</span>
                                <span style={{ display: 'block', fontSize: '0.75rem', color: '#F28C28', textTransform: 'uppercase', fontWeight: '600' }}>{post.category}</span>
                              </td>
                              <td className="admin-actions admin-nowrap">
                                <button className="btn-action btn-action-edit" onClick={() => handleEditBlogClick(post)}>
                                  <Edit2 size={14} />
                                </button>
                                <button className="btn-action btn-action-delete" onClick={() => deleteBlogPost(post.id)}>
                                  <Trash2 size={14} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  /* Blog Form (Add/Edit) */
                  <div>
                    <button className="blog-back-btn" onClick={() => setBlogForm(null)}>
                      <ArrowLeft size={14} /> Cancel Publishing
                    </button>
                    
                    <form className="admin-form" onSubmit={handleSaveBlog}>
                      <h4 className="admin-form-header">{blogForm.id ? 'Edit Published Article' : 'Compose Technical Article'}</h4>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1rem' }}>
                        <div>
                          <label className="form-label">Article Title *</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            value={blogForm.title} 
                            onChange={(e) => setBlogForm({...blogForm, title: e.target.value})}
                            required
                          />
                        </div>
                        <div>
                          <label className="form-label">Category *</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            value={blogForm.category} 
                            onChange={(e) => setBlogForm({...blogForm, category: e.target.value})}
                            required
                            placeholder="e.g. Technology, Safety"
                          />
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                          <label className="form-label">Author Name *</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            value={blogForm.author} 
                            onChange={(e) => setBlogForm({...blogForm, author: e.target.value})}
                            required
                          />
                        </div>
                        <div>
                          <label className="form-label">Read Duration *</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            value={blogForm.readTime} 
                            onChange={(e) => setBlogForm({...blogForm, readTime: e.target.value})}
                            required
                            placeholder="e.g. 5 Min Read"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="form-label">Cover Image URL *</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          value={blogForm.image} 
                          onChange={(e) => setBlogForm({...blogForm, image: e.target.value})}
                          required
                        />
                      </div>

                      <div>
                        <label className="form-label">Brief Excerpt / Summary *</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          value={blogForm.excerpt} 
                          onChange={(e) => setBlogForm({...blogForm, excerpt: e.target.value})}
                          required
                          placeholder="Summarize the core theme of this article..."
                        />
                      </div>

                      <div>
                        <label className="form-label">Full Article Content *</label>
                        <textarea 
                          className="form-input"
                          value={blogForm.content}
                          onChange={(e) => setBlogForm({...blogForm, content: e.target.value})}
                          required
                          style={{ minHeight: '200px' }}
                          placeholder="Write paragraph content. Double Enter (new line) creates paragraphs."
                        ></textarea>
                      </div>

                      <div className="admin-form-buttons">
                        <button type="submit" className="btn btn-primary">Publish Article</button>
                        <button type="button" className="btn btn-outline" onClick={() => setBlogForm(null)}>Cancel</button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            )}

          </main>
        </div>

      </div>
    </div>
  );
}
