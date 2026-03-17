import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Homepage from './pages/Homepage';
import Dashboard from './pages/Dashboard';
import './index.css';
import { BookOpen, UserCircle, Search } from 'lucide-react';

function Navigation() {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';

  return (
    <nav style={navStyle}>
      <div style={navBrandStyle}>
         <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white', textDecoration: 'none' }}>
           <BookOpen color="var(--primary)" fill="var(--primary)" />
           <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>Coursera<span style={{ color: 'var(--primary)' }}>Skills</span></span>
         </Link>
      </div>
      
      {!isDashboard && (
        <div style={navSearchContainerStyle}>
          <input type="text" placeholder="What do you want to learn?" style={navSearchInputStyle} />
          <button style={navSearchBtnStyle}><Search size={18} color="white" /></button>
        </div>
      )}

      <div style={navLinksStyle}>
        <Link to="/" style={location.pathname === '/' ? activeLinkStyle : linkStyle}>Explore</Link>
        <Link to="/dashboard" style={isDashboard ? activeLinkStyle : linkStyle}>My Dashboard</Link>
        <div style={avatarStyle}>
          <UserCircle size={24} color="var(--text)" />
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navigation />
        <main style={{ flex: 1, padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

const navStyle = {
  backgroundColor: '#ffffff',
  boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
  padding: '0.8rem 2rem',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  position: 'sticky',
  top: 0,
  zIndex: 50,
};

const navBrandStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  cursor: 'pointer',
};

const navSearchContainerStyle = {
  display: 'flex',
  border: '1px solid var(--border)',
  borderRadius: '999px',
  overflow: 'hidden',
  width: '400px',
};

const navSearchInputStyle = {
  flex: 1,
  padding: '0.6rem 1rem',
  border: 'none',
  outline: 'none',
  fontSize: '0.95rem',
};

const navSearchBtnStyle = {
  backgroundColor: 'var(--primary)',
  padding: '0 1.2rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const navLinksStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem',
};

const linkStyle = {
  color: 'var(--text-muted)',
  fontWeight: '500',
  ":hover": { color: 'var(--primary)' },
  transition: 'color 0.2s'
};

const activeLinkStyle = {
  ...linkStyle,
  color: 'var(--primary)',
};

const avatarStyle = {
  backgroundColor: 'var(--bg)',
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
};
