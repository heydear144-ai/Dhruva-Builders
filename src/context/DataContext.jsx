import React, { createContext, useState, useEffect } from 'react';

export const DataContext = createContext();

// Pre-populated data for a professional look out of the box
const initialProjects = [
  {
    id: 'proj-1',
    title: 'Delhi-Mumbai Expressway Package 4',
    category: 'highways',
    description: 'Construction of an 8-lane access-controlled greenfield highway section. Project included complete earthwork, granular sub-base, wet mix macadam, laying of bituminous concrete layers, and smart highway traffic management installations.',
    client: 'National Highways Authority of India (NHAI)',
    duration: '24 Months',
    budget: '₹420 Crore',
    status: 'Completed',
    date: '2025-10-15',
    image: 'https://images.unsplash.com/photo-1545296664-39db72996284?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'proj-2',
    title: '4-Lane Concrete Rigid Pavement Road',
    category: 'roads',
    description: 'Development of urban flexible to rigid pavement transition road with modern drainage systems, utility ducts, and high-strength concrete paving using slipform pavers.',
    client: 'Public Works Department (PWD)',
    duration: '18 Months',
    budget: '₹185 Crore',
    status: 'Completed',
    date: '2024-05-20',
    image: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'proj-3',
    title: 'Metro Rail Elevated Viaduct & Flyover',
    category: 'bridges',
    description: 'Design and construction of an elevated viaduct corridor including RCC segment casting, launching gantry operations, and pile foundation works under high-density urban traffic conditions.',
    client: 'Urban Metro Rail Corporation',
    duration: '30 Months',
    budget: '₹290 Crore',
    status: 'In Progress',
    date: '2026-03-01',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'proj-4',
    title: 'Dhruva Elite Residential Township',
    category: 'residential',
    description: 'An expansive modern residential development featuring luxury independent villas, premium multi-story apartments, landscaped gardens, sewage treatment plant, and sustainable stormwater harvesting systems.',
    client: 'Dhruva Realty Developers',
    duration: '36 Months',
    budget: '₹310 Crore',
    status: 'In Progress',
    date: '2026-06-10',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'proj-5',
    title: 'Dhruva Business Park & Corporate HQ',
    category: 'commercial',
    description: 'High-end commercial complex designed with glass-facade aesthetics, advanced HVAC systems, structural steel frameworks, and green building standard certifications.',
    client: 'Aura Commercial Group',
    duration: '28 Months',
    budget: '₹220 Crore',
    status: 'Completed',
    date: '2025-01-30',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'proj-6',
    title: 'Industrial Warehouse & Logistics Hub',
    category: 'industrial',
    description: 'Structural steel pre-engineered building (PEB) factory layout with heavy-duty laser-screed concrete industrial flooring, overhead crane gantries, and automated loading docks.',
    client: 'Vanguard Logistics Parks',
    duration: '12 Months',
    budget: '₹95 Crore',
    status: 'Completed',
    date: '2024-11-12',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'proj-7',
    title: 'Smart City Turnkey EPC Infrastructure',
    category: 'epc',
    description: 'Comprehensive EPC project comprising 12km of utility trenches, smart streetlighting, underground cabling, asphalt roads, and integrated sewer management networks.',
    client: 'Smart City Development Authority',
    duration: '24 Months',
    budget: '₹340 Crore',
    status: 'In Progress',
    date: '2026-02-15',
    image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80'
  }
];

const initialGallery = [
  { id: 'gal-1', title: 'Asphalt Laying Operations', category: 'Roads', image: 'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-2', title: 'RCC Pillar Construction', category: 'Bridges', image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-3', title: 'Commercial Complex Framing', category: 'Commercial', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-4', title: 'Excavation & Leveling Site', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1579684389782-64d84b5e9053?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-5', title: 'High-Strength Concrete Pouring', category: 'Industrial', image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-6', title: 'Finished Expressway Section', category: 'Highways', image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-7', title: 'Steel Structure Erection', category: 'Industrial', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-8', title: 'High-rise Residential Framing', category: 'Residential', image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-9', title: 'Modern Highway Grade Leveling', category: 'Highways', image: 'https://images.unsplash.com/photo-1627917812199-a9a3b9076bc5?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-10', title: 'Premium Villa Foundation', category: 'Residential', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-11', title: 'Metro Rail Pier Cap Installation', category: 'Bridges', image: 'https://images.unsplash.com/photo-1508849789987-4e5333c12b78?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-12', title: 'Urban Infrastructure Storm Drain', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-13', title: 'Concrete Slab Aggregate Pour', category: 'Industrial', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-14', title: 'Flyover Deck Girder Launch', category: 'Bridges', image: 'https://images.unsplash.com/photo-1513828729020-2152867a6fee?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-15', title: 'Greenfield Road compaction', category: 'Roads', image: 'https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-16', title: 'Glass Facade Installation', category: 'Commercial', image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-17', title: 'Heavy Foundation Drilling Rig', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1568285634123-28688402a529?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-18', title: 'Apartment Tower Construction Site', category: 'Residential', image: 'https://images.unsplash.com/photo-1503387873255-3a48c8b58a4e?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-19', title: 'PEB Warehouse Frame Layout', category: 'Industrial', image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-20', title: 'Asphalt Pavement Reclaiming', category: 'Roads', image: 'https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-21', title: 'High-Speed Expressway Interchange', category: 'Highways', image: 'https://images.unsplash.com/photo-1502920514313-52581002a659?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-22', title: 'Cable Stay Bridge Tower Support', category: 'Bridges', image: 'https://images.unsplash.com/photo-1511316695149-7e4a115ff680?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-23', title: 'Smart City Pipeline Layout', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-24', title: 'Luxury Housing structural framing', category: 'Residential', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' }
];

const initialBlogs = [
  {
    id: 'blog-1',
    title: 'The Shift Towards Sustainable Highway Construction in India',
    excerpt: 'Explore how warm-mix asphalt, recycled plastic pavements, and solar highway integrations are transforming infrastructure development across India.',
    content: 'Highway construction in India is undergoing a massive paradigm shift. As the National Highways Authority of India (NHAI) targets carbon neutrality in roadway systems, construction companies are adapting. At Dhruva Builders, we are actively implementing warm-mix asphalt technologies which require lower mixing temperatures, resulting in up to 30% reduction in greenhouse gas emissions during production.\n\nAnother key innovation is the usage of recycled plastic waste in bituminous road layers. Studies show that adding shredded plastic to bitumen improves road durability and water resistance while utilizing non-recyclable materials. In this article, we break down the engineering specifications, environmental advantages, and future feasibility of green highways.',
    author: 'Sudhanshu Singh',
    date: '2026-05-18',
    readTime: '5 Min Read',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'blog-2',
    title: 'Understanding EPC Contracts in Indian Infrastructure',
    excerpt: 'Demystifying the Engineering, Procurement, and Construction (EPC) contracting models, risk distributions, and quality assurance workflows.',
    content: 'EPC (Engineering, Procurement, and Construction) is the dominant contract format in large infrastructure projects like highways, railways, and bridges. Under an EPC model, the contractor is single-handedly responsible for all engineering designs, materials procurement, and final construction execution.\n\nThis format minimizes risk for clients (like government bodies or large corporate groups) since cost overruns and design flaws fall on the contractor. We examine how strong project management systems, digital twins, and pre-construction site surveys enable builders to successfully execute massive EPC ventures within deadlines.',
    author: 'Sudhanshu Singh',
    date: '2026-04-10',
    readTime: '8 Min Read',
    category: 'Management',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'blog-3',
    title: 'Safety First: Best Practices for High-Rise Reinforced Concrete Works',
    excerpt: 'A deep dive into structural formwork, scaffolding safety standards, and high-strength RCC mix design protocols during structural execution.',
    content: 'Reinforced Cement Concrete (RCC) forms the spine of modern high-rises and bridges. However, execution requires meticulous planning. Rigorous concrete mix testing, formwork structural integrity checks, and worker safety protocols are non-negotiable.\n\nWe highlight the key components of safety management: double-harness fall prevention, edge protection systems, concrete temperature control during mass pours, and the importance of daily site tool-box meetings to prevent accidents on site.',
    author: 'Safety Management Board',
    date: '2026-03-24',
    readTime: '6 Min Read',
    category: 'Safety',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80'
  }
];

const initialEnquiries = [
  {
    id: 'enq-1',
    name: 'Ravi Kumar Sharma',
    email: 'ravi.sharma@example.com',
    phone: '+91 98765 43210',
    subject: 'Expressway Paving Consultation',
    service: 'Highway Construction',
    message: 'We are seeking PWD contractor references for sub-contracting rigid pavement paving on state highway sections. Please share your equipment capacity and team profile.',
    type: 'consultation',
    date: '2026-06-25',
    status: 'new'
  },
  {
    id: 'enq-2',
    name: 'Amit Patel',
    email: 'apatel@commercials.com',
    phone: '+91 99887 76655',
    subject: 'Factory Warehouse Turnkey Bid',
    service: 'Industrial Construction',
    message: 'Need end-to-end EPC bidding for a PEB warehouse of 45,000 sq ft near Greater Noida. Steel structure layout is ready.',
    type: 'quote',
    date: '2026-06-24',
    status: 'in-progress'
  }
];

const initialCareers = [
  {
    id: 'car-1',
    jobTitle: 'Senior Project Manager (Highways)',
    name: 'Rajesh Mishra',
    email: 'r.mishra@engineer.com',
    phone: '+91 88990 01122',
    experience: '12 Years',
    resumeUrl: 'Mishra_Resume.pdf',
    coverLetter: 'Dear Sudhanshu Ji, I have successfully executed 3 NHAI road projects over the past 8 years and would like to head the highway division at Dhruva Builders.',
    date: '2026-06-25'
  }
];

export const DataProvider = ({ children }) => {
  const [projects, setProjects] = useState(() => {
    const savedVersion = localStorage.getItem('dhruva_db_version');
    if (savedVersion !== 'v5') {
      localStorage.removeItem('dhruva_projects');
      localStorage.removeItem('dhruva_gallery');
      localStorage.setItem('dhruva_db_version', 'v5');
      return initialProjects;
    }
    const saved = localStorage.getItem('dhruva_projects');
    return saved ? JSON.parse(saved) : initialProjects;
  });

  const [gallery, setGallery] = useState(() => {
    const savedVersion = localStorage.getItem('dhruva_db_version');
    if (savedVersion !== 'v5') {
      return initialGallery;
    }
    const saved = localStorage.getItem('dhruva_gallery');
    return saved ? JSON.parse(saved) : initialGallery;
  });

  const [blogs, setBlogs] = useState(() => {
    const saved = localStorage.getItem('dhruva_blogs');
    return saved ? JSON.parse(saved) : initialBlogs;
  });

  const [enquiries, setEnquiries] = useState(() => {
    const saved = localStorage.getItem('dhruva_enquiries');
    return saved ? JSON.parse(saved) : initialEnquiries;
  });

  const [careers, setCareers] = useState(() => {
    const saved = localStorage.getItem('dhruva_careers');
    return saved ? JSON.parse(saved) : initialCareers;
  });

  // Sync states to local storage
  useEffect(() => {
    localStorage.setItem('dhruva_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('dhruva_gallery', JSON.stringify(gallery));
  }, [gallery]);

  useEffect(() => {
    localStorage.setItem('dhruva_blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('dhruva_enquiries', JSON.stringify(enquiries));
  }, [enquiries]);

  useEffect(() => {
    localStorage.setItem('dhruva_careers', JSON.stringify(careers));
  }, [careers]);

  // Actions
  const addProject = (project) => {
    const newProj = { ...project, id: `proj-${Date.now()}` };
    setProjects([newProj, ...projects]);
  };

  const updateProject = (updated) => {
    setProjects(projects.map(p => p.id === updated.id ? updated : p));
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const addGalleryItem = (item) => {
    const newGal = { ...item, id: `gal-${Date.now()}` };
    setGallery([newGal, ...gallery]);
  };

  const deleteGalleryItem = (id) => {
    setGallery(gallery.filter(g => g.id !== id));
  };

  const addBlogPost = (post) => {
    const newPost = { ...post, id: `blog-${Date.now()}`, date: new Date().toISOString().split('T')[0] };
    setBlogs([newPost, ...blogs]);
  };

  const updateBlogPost = (updated) => {
    setBlogs(blogs.map(b => b.id === updated.id ? updated : b));
  };

  const deleteBlogPost = (id) => {
    setBlogs(blogs.filter(b => b.id !== id));
  };

  const addEnquiry = (enquiry) => {
    const newEnq = { 
      ...enquiry, 
      id: `enq-${Date.now()}`, 
      date: new Date().toISOString().split('T')[0],
      status: 'new' 
    };
    setEnquiries([newEnq, ...enquiries]);
  };

  const updateEnquiryStatus = (id, status) => {
    setEnquiries(enquiries.map(e => e.id === id ? { ...e, status } : e));
  };

  const deleteEnquiry = (id) => {
    setEnquiries(enquiries.filter(e => e.id !== id));
  };

  const addCareerApplication = (app) => {
    const newApp = {
      ...app,
      id: `car-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setCareers([newApp, ...careers]);
  };

  return (
    <DataContext.Provider value={{
      projects,
      gallery,
      blogs,
      enquiries,
      careers,
      addProject,
      updateProject,
      deleteProject,
      addGalleryItem,
      deleteGalleryItem,
      addBlogPost,
      updateBlogPost,
      deleteBlogPost,
      addEnquiry,
      updateEnquiryStatus,
      deleteEnquiry,
      addCareerApplication
    }}>
      {children}
    </DataContext.Provider>
  );
};
