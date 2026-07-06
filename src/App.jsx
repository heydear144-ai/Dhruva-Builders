import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { DataProvider } from './context/DataContext';

// Import Views
import Home from './views/Home';
import About from './views/About';
import Services from './views/Services';
import Projects from './views/Projects';
import Equipment from './views/Equipment';
import Clients from './views/Clients';
import Gallery from './views/Gallery';
import Careers from './views/Careers';
import Blog from './views/Blog';
import Contact from './views/Contact';
import Admin from './views/Admin';

function MainAppContent() {
  const [activePage, setActivePage] = useState('home');

  const renderActiveView = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} />;
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'projects':
        return <Projects />;
      case 'equipment':
        return <Equipment />;
      case 'clients':
        return <Clients />;
      case 'gallery':
        return <Gallery />;
      case 'careers':
        return <Careers />;
      case 'blog':
        return <Blog />;
      case 'contact':
        return <Contact />;
      case 'admin':
        return <Admin />;
      default:
        return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <>
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      {/* Active Page View Container */}
      <main style={{ minHeight: '80vh', paddingTop: activePage === 'home' ? '0px' : '0px' }}>
        {renderActiveView()}
      </main>

      <WhatsAppButton />
      <Footer setActivePage={setActivePage} />
    </>
  );
}

export default function App() {
  return (
    <DataProvider>
      <MainAppContent />
    </DataProvider>
  );
}
