import React, { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import { Calendar, User, Clock, ChevronRight, ArrowLeft, Tag } from 'lucide-react';

export default function Blog() {
  const { blogs } = useContext(DataContext);
  const [selectedPost, setSelectedPost] = useState(null);

  const categories = [
    { name: 'Technology', count: 1 },
    { name: 'Management', count: 1 },
    { name: 'Safety', count: 1 },
    { name: 'Infrastructure', count: 0 }
  ];

  const handlePostClick = (post) => {
    setSelectedPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* View Header Banner */}
      <section className="view-header-banner">
        <div className="container">
          <h1 className="view-header-title">{selectedPost ? 'Dhruva Builders Insights' : 'News & Technical Insights'}</h1>
          <p className="view-header-subtitle">Updates on Civil Engineering, Construction Technology, & Projects</p>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="section-padding">
        <div className="container">
          {selectedPost ? (
            /* Detailed Post View */
            <div className="blog-detail-view">
              <button 
                className="blog-back-btn"
                onClick={() => setSelectedPost(null)}
              >
                <ArrowLeft size={16} /> Back to Blog List
              </button>
              
              <h2 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{selectedPost.title}</h2>
              
              <div className="blog-meta" style={{ marginBottom: '2rem' }}>
                <div className="blog-meta-item">
                  <User size={14} />
                  <span>By {selectedPost.author}</span>
                </div>
                <div className="blog-meta-item">
                  <Calendar size={14} />
                  <span>{selectedPost.date}</span>
                </div>
                <div className="blog-meta-item">
                  <Clock size={14} />
                  <span>{selectedPost.readTime}</span>
                </div>
                <div className="blog-meta-item">
                  <Tag size={14} />
                  <span style={{ textTransform: 'uppercase', color: '#F28C28', fontWeight: 600 }}>{selectedPost.category}</span>
                </div>
              </div>

              <img src={selectedPost.image} alt={selectedPost.title} className="blog-detail-img" />

              <div className="blog-detail-content">
                {selectedPost.content.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div style={{ marginTop: '4rem', borderTop: '1px solid #E5E7EB', paddingTop: '2rem' }}>
                <button 
                  className="btn btn-outline"
                  onClick={() => setSelectedPost(null)}
                >
                  <ArrowLeft size={16} style={{ marginRight: '0.5rem' }} /> Back to Blog List
                </button>
              </div>
            </div>
          ) : (
            /* Blog Grid / Sidebar layout */
            <div className="blog-layout-container">
              {/* Left Column: Post List */}
              <div className="blog-posts-list">
                {blogs.map((post) => (
                  <article key={post.id} className="blog-card">
                    <div className="blog-img-wrapper" onClick={() => handlePostClick(post)} style={{ cursor: 'pointer' }}>
                      <img src={post.image} alt={post.title} />
                    </div>
                    <div className="blog-card-content">
                      <div className="blog-meta">
                        <div className="blog-meta-item">
                          <User size={14} />
                          <span>By {post.author}</span>
                        </div>
                        <div className="blog-meta-item">
                          <Calendar size={14} />
                          <span>{post.date}</span>
                        </div>
                        <div className="blog-meta-item">
                          <Clock size={14} />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      <h3 className="blog-title" onClick={() => handlePostClick(post)} style={{ cursor: 'pointer' }}>
                        {post.title}
                      </h3>
                      <p className="blog-excerpt">{post.excerpt}</p>
                      <button 
                        className="blog-read-more-btn"
                        onClick={() => handlePostClick(post)}
                      >
                        Read Technical Article <ChevronRight size={16} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Right Column: Sidebar */}
              <aside className="blog-sidebar">
                {/* Search Widget */}
                <div className="sidebar-widget">
                  <h4 className="widget-title">DHRUVA BUILDERS</h4>
                  <p style={{ fontSize: '0.9rem', color: '#555' }}>
                    Publishing site reports, engineering whitepapers, and safety guidelines quarterly.
                  </p>
                </div>

                {/* Recent Posts */}
                <div className="sidebar-widget">
                  <h4 className="widget-title">Recent Articles</h4>
                  <ul className="sidebar-post-list">
                    {blogs.map((post) => (
                      <li key={post.id} className="sidebar-post-item" onClick={() => handlePostClick(post)}>
                        <img src={post.image} alt="" className="sidebar-post-img" />
                        <div className="sidebar-post-info">
                          <h5>{post.title.substring(0, 45)}...</h5>
                          <span className="sidebar-post-date">{post.date}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Categories */}
                <div className="sidebar-widget">
                  <h4 className="widget-title">Categories</h4>
                  <ul className="categories-list">
                    {categories.map((cat, idx) => (
                      <li key={idx}>
                        <span>{cat.name}</span>
                        <span style={{ backgroundColor: '#E5E7EB', padding: '0.1rem 0.5rem', borderRadius: '10px', fontSize: '0.75rem' }}>{cat.count}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
