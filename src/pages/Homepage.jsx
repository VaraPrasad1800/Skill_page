import React, { useState } from 'react';
import { Search, Star, Award, Briefcase } from 'lucide-react';

const MOCK_SKILLS = [
  { id: 1, name: 'Machine Learning Specialization', category: 'Data Science', learners: '154.2k', rating: 4.9, tutor: 'Andrew Ng', org: 'Stanford University' },
  { id: 2, name: 'Meta Front-End Developer', category: 'Technology', learners: '98.5k', rating: 4.8, tutor: 'Meta Staff', org: 'Meta' },
  { id: 3, name: 'Google UX Design', category: 'Design', learners: '210k', rating: 4.8, tutor: 'Google Staff', org: 'Google' },
  { id: 4, name: 'Financial Markets', category: 'Finance', learners: '85k', rating: 4.7, tutor: 'Robert Shiller', org: 'Yale University' },
  { id: 5, name: 'Introduction to Psychology', category: 'Social Science', learners: '112k', rating: 4.9, tutor: 'Paul Bloom', org: 'Yale University' },
  { id: 6, name: 'IBM Data Science', category: 'Data Science', learners: '180k', rating: 4.6, tutor: 'IBM Specialists', org: 'IBM' },
];

export default function Homepage() {
  const [search, setSearch] = useState('');

  const filteredSkills = MOCK_SKILLS.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.category.toLowerCase().includes(search.toLowerCase()) ||
    s.org.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={heroStyle}>
        <div style={heroContentStyle}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.1 }}>
            Learn without <span style={{ color: 'var(--primary)' }}>limits</span>
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#475569', marginBottom: '2.5rem', maxWidth: '600px' }}>
            Build skills with courses, certificates, and degrees online from world-class universities and companies.
          </p>
          <div style={searchContainerStyle}>
            <input 
              type="text" 
              placeholder="What do you want to learn?" 
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={searchInputStyle}
            />
            <button style={searchButtonStyle}><Search size={22} color="white" /></button>
          </div>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#475569', fontWeight: 500 }}>
              <Award size={20} color="var(--primary)" /> Top Universities
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#475569', fontWeight: 500 }}>
              <Briefcase size={20} color="var(--primary)" /> Top Companies
            </div>
          </div>
        </div>
        <div style={heroImageStyle}>
           <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Students learning" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
        </div>
      </div>

      <div style={{ marginTop: '5rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2.5rem', fontWeight: 700 }}>Popular Skills & Courses</h2>
        <div style={gridStyle}>
          {filteredSkills.map(skill => (
            <div key={skill.id} style={cardStyle}>
              <div style={cardImgStyle}>
                 <span style={orgTagStyle}>{skill.org}</span>
              </div>
              <div style={cardContentStyle}>
                 <h3 style={{ fontSize: '1.15rem', marginBottom: '0.2rem', fontWeight: 700, minHeight: '3.5rem', color: '#0f172a' }}>{skill.name}</h3>
                 <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1rem' }}>{skill.tutor}</p>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', marginBottom: '1rem' }}>
                   <span style={{ color: '#b4690e', fontWeight: 'bold' }}>{skill.rating}</span>
                   <Star size={14} color="#b4690e" fill="#b4690e" />
                   <span style={{ color: '#64748b' }}>({skill.learners})</span>
                 </div>
                 <button style={viewTutorBtnStyle}>
                   View Tutors & Enroll
                 </button>
              </div>
            </div>
          ))}
          {filteredSkills.length === 0 && (
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', gridColumn: '1 / -1', textAlign: 'center', padding: '4rem' }}>
              No courses matching your search.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

const heroStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '4rem',
  padding: '2rem 0',
};

const heroContentStyle = {
  flex: 1,
  maxWidth: '600px',
};

const heroImageStyle = {
  flex: 1,
  height: '400px',
  display: 'none',
  '@media (minWidth: 768px)': {
    display: 'block'
  }
};

const searchContainerStyle = {
  display: 'flex',
  border: '1px solid #cbd5e1',
  borderRadius: '8px',
  overflow: 'hidden',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
  height: '56px',
};

const searchInputStyle = {
  flex: 1,
  padding: '0 1.5rem',
  fontSize: '1.1rem',
  border: 'none',
  outline: 'none',
};

const searchButtonStyle = {
  padding: '0 2rem',
  backgroundColor: 'var(--primary)',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'background 0.2s',
  ":hover": { backgroundColor: 'var(--primary-hover)' }
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
  gap: '2rem',
};

const cardStyle = {
  backgroundColor: 'var(--surface)',
  borderRadius: '12px',
  overflow: 'hidden',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  transition: 'transform 0.2s, box-shadow 0.2s',
  display: 'flex',
  flexDirection: 'column',
  cursor: 'pointer',
  border: '1px solid #f1f5f9',
};

const cardImgStyle = {
  height: '140px',
  backgroundColor: '#f1f5f9',
  display: 'flex',
  alignItems: 'flex-start',
  padding: '1rem',
  fontWeight: 'bold',
  background: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
};

const orgTagStyle = {
  backgroundColor: 'rgba(255,255,255,0.9)',
  color: '#0f172a',
  padding: '0.3rem 0.8rem',
  borderRadius: '4px',
  fontSize: '0.8rem',
  fontWeight: 700,
  boxShadow: '0 1px 2px rgb(0 0 0 / 0.1)'
};

const cardContentStyle = {
  padding: '1.5rem',
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
};

const viewTutorBtnStyle = {
  marginTop: 'auto',
  width: '100%',
  padding: '0.8rem',
  backgroundColor: 'white',
  color: 'var(--primary)',
  fontWeight: '600',
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '1px solid var(--primary)',
  transition: 'all 0.2s',
  cursor: 'pointer',
};
