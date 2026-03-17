import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { BookOpen, Award, Clock, Trash2, Plus, LogOut, Settings, UserCircle } from 'lucide-react';

const MOCK_DATA = [
  { name: 'Jan', hours: 12 }, { name: 'Feb', hours: 19 },
  { name: 'Mar', hours: 15 }, { name: 'Apr', hours: 22 },
  { name: 'May', hours: 28 }, { name: 'Jun', hours: 32 },
];

const SKILL_PROGRESS = [
  { name: 'Machine Learning', progress: 85 },
  { name: 'Data Visualization', progress: 40 },
  { name: 'React', progress: 60 },
];

export default function Dashboard() {
  const [mySkills, setMySkills] = useState([
    { id: 1, name: 'Machine Learning Specialization', type: 'learn', progress: 85, org: 'Stanford' },
    { id: 2, name: 'Deep Learning with PyTorch', type: 'learn', progress: 20, org: 'IBM' },
    { id: 3, name: 'Google UX Design', type: 'teach', students: 1450, org: 'Google' },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillOrg, setNewSkillOrg] = useState('');
  const [newSkillType, setNewSkillType] = useState('learn');

  const handleDelete = (id) => setMySkills(mySkills.filter(s => s.id !== id));

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkillName) return;
    setMySkills([...mySkills, {
      id: Date.now(), name: newSkillName, type: newSkillType, org: newSkillOrg || 'Independent', progress: 0, students: 0
    }]);
    setNewSkillName(''); setNewSkillOrg(''); setShowAddModal(false);
  };

  return (
    <div style={layoutStyle}>
      {/* Sidebar */}
      <aside style={sidebarStyle}>
        <div style={profileStyle}>
          <div style={avatarLgStyle}><UserCircle size={48} color="var(--primary)" /></div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: '1rem' }}>Siddharth Learno</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>siddharth@example.com</p>
        </div>
        <div style={sidebarMenuStyle}>
          <div style={activeMenuItemStyle}><BookOpen size={20} /> My Learning</div>
          <div style={menuItemStyle}><Award size={20} /> Certificates</div>
          <div style={menuItemStyle}><Settings size={20} /> Settings</div>
          <div style={{ ...menuItemStyle, color: 'var(--danger)', marginTop: 'auto' }}><LogOut size={20} /> Log Out</div>
        </div>
      </aside>

      {/* Main Content */}
      <div style={mainContentStyle}>
        <div style={headerStyle}>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 800 }}>Welcome back, Siddharth!</h1>
            <p style={{ color: '#64748b' }}>Here's an overview of your learning journey & teaching profile.</p>
          </div>
          <button style={addBtnStyle} onClick={() => setShowAddModal(true)}>
            <Plus size={20} /> Add Skill / Course
          </button>
        </div>

        <div style={statsGridStyle}>
          <div style={statCardStyle}>
            <div style={{ ...statIconStyle, backgroundColor: '#dbeafe', color: '#1e40af' }}><Clock size={24} /></div>
            <div>
              <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 600 }}>Hours Learned</p>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>128h</h2>
            </div>
          </div>
          <div style={statCardStyle}>
            <div style={{ ...statIconStyle, backgroundColor: '#dcfce7', color: '#166534' }}><Award size={24} /></div>
            <div>
              <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 600 }}>Completed</p>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>4 courses</h2>
            </div>
          </div>
          <div style={statCardStyle}>
            <div style={{ ...statIconStyle, backgroundColor: '#f3e8ff', color: '#6b21a8' }}><BookOpen size={24} /></div>
            <div>
              <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 600 }}>Active Skills</p>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>{mySkills.length}</h2>
            </div>
          </div>
        </div>

        <div style={chartsGridStyle}>
          <div style={chartContainerStyle}>
            <h3 style={{ marginBottom: '1.5rem', fontWeight: 700 }}>Learning Hours Tracker</h3>
            <div style={{ height: 250 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MOCK_DATA} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <Tooltip wrapperStyle={{ borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="hours" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div style={chartContainerStyle}>
            <h3 style={{ marginBottom: '1.5rem', fontWeight: 700 }}>Skills Progress</h3>
            <div style={{ height: 250 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SKILL_PROGRESS} layout="vertical" margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#0f172a', fontWeight: 500}} />
                  <Tooltip />
                  <Bar dataKey="progress" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div style={skillsSectionStyle}>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', fontWeight: 700 }}>My Skills Profile</h3>
          <div style={skillsListStyle}>
            {mySkills.map(skill => (
              <div key={skill.id} style={skillItemStyle}>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                  <div style={skillImagePlaceholderStyle}>
                     {skill.org.charAt(0)}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.4rem' }}>
                      <span style={typeTagStyle(skill.type)}>
                        {skill.type === 'teach' ? 'Teaching' : 'Learning'}
                      </span>
                      <h4 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{skill.name}</h4>
                    </div>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '0.6rem' }}>{skill.org}</p>
                    {skill.type === 'learn' ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '250px' }}>
                        <div style={progressBarBgStyle}>
                          <div style={{ ...progressBarFillStyle, width: `${skill.progress}%` }}></div>
                        </div>
                        <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>{skill.progress}%</span>
                      </div>
                    ) : (
                      <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>{skill.students.toLocaleString()} Students Enrolled</p>
                    )}
                  </div>
                </div>
                <button style={deleteBtnStyle} onClick={() => handleDelete(skill.id)}>
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
            {mySkills.length === 0 && <p style={{ color: '#64748b' }}>No skills added yet.</p>}
          </div>
        </div>
      </div>

      {showAddModal && (
        <div style={modalOverlayStyle}>
          <div style={modalStyle}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 800 }}>Add New Skill</h3>
            <form onSubmit={handleAddSkill} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div>
                <label style={labelStyle}>Skill / Course Name</label>
                <input type="text" value={newSkillName} onChange={e => setNewSkillName(e.target.value)} style={inputStyle} placeholder="e.g. Advanced CSS" required />
              </div>
              <div>
                <label style={labelStyle}>Organization / Origin</label>
                <input type="text" value={newSkillOrg} onChange={e => setNewSkillOrg(e.target.value)} style={inputStyle} placeholder="e.g. Meta, Stanford, Independent" />
              </div>
              <div>
                <label style={labelStyle}>I want to...</label>
                <select value={newSkillType} onChange={e => setNewSkillType(e.target.value)} style={inputStyle}>
                  <option value="learn">Learn this skill</option>
                  <option value="teach">Teach this skill</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" onClick={() => setShowAddModal(false)} style={cancelBtnStyle}>Cancel</button>
                <button type="submit" style={submitBtnStyle}>Save to Profile</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const layoutStyle = {
  display: 'flex',
  gap: '3rem',
};

const sidebarStyle = {
  width: '260px',
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
};

const profileStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '2rem 1rem',
  backgroundColor: 'var(--surface)',
  borderRadius: '16px',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
};

const avatarLgStyle = {
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  backgroundColor: '#f1f5f9',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const sidebarMenuStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  flex: 1,
};

const menuItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  padding: '1rem',
  borderRadius: '12px',
  color: '#475569',
  fontWeight: 600,
  cursor: 'pointer',
  transition: 'background 0.2s',
  ":hover": { backgroundColor: '#f1f5f9' }
};

const activeMenuItemStyle = {
  ...menuItemStyle,
  backgroundColor: '#eff6ff',
  color: 'var(--primary)',
};

const mainContentStyle = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const addBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  padding: '0.8rem 1.5rem',
  backgroundColor: 'var(--primary)',
  color: 'white',
  borderRadius: '8px',
  fontWeight: 600,
  transition: 'background 0.2s',
  boxShadow: '0 4px 6px -1px rgb(37 99 235 / 0.4)',
};

const statsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '1.5rem',
};

const statCardStyle = {
  backgroundColor: 'var(--surface)',
  padding: '1.5rem',
  borderRadius: '16px',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
  display: 'flex',
  alignItems: 'center',
  gap: '1.2rem',
};

const statIconStyle = {
  width: '48px',
  height: '48px',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const chartsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
  gap: '1.5rem',
};

const chartContainerStyle = {
  backgroundColor: 'var(--surface)',
  padding: '1.5rem',
  borderRadius: '16px',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
};

const skillsSectionStyle = {
  backgroundColor: 'var(--surface)',
  padding: '2rem',
  borderRadius: '16px',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
};

const skillsListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const skillItemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1.5rem',
  border: '1px solid var(--border)',
  borderRadius: '12px',
  transition: 'box-shadow 0.2s',
};

const skillImagePlaceholderStyle = {
  width: '64px',
  height: '64px',
  borderRadius: '8px',
  backgroundColor: '#f1f5f9',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '1.5rem',
  fontWeight: 800,
  color: '#94a3b8',
};

const typeTagStyle = (type) => ({
  padding: '0.2rem 0.6rem',
  borderRadius: '4px',
  fontSize: '0.75rem',
  fontWeight: 800,
  textTransform: 'uppercase',
  backgroundColor: type === 'teach' ? '#dcfce7' : '#dbeafe',
  color: type === 'teach' ? '#166534' : '#1e40af',
});

const progressBarBgStyle = {
  flex: 1,
  height: '6px',
  backgroundColor: '#e2e8f0',
  borderRadius: '999px',
  overflow: 'hidden',
};

const progressBarFillStyle = {
  height: '100%',
  backgroundColor: 'var(--primary)',
  borderRadius: '999px',
};

const deleteBtnStyle = {
  color: '#ef4444',
  padding: '0.6rem',
  borderRadius: '8px',
  backgroundColor: '#fee2e2',
  cursor: 'pointer',
  transition: 'all 0.2s',
};

const modalOverlayStyle = {
  position: 'fixed',
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.6)',
  backdropFilter: 'blur(4px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
};

const modalStyle = {
  backgroundColor: 'var(--surface)',
  padding: '2.5rem',
  borderRadius: '16px',
  width: '100%',
  maxWidth: '480px',
  boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
};

const labelStyle = {
  display: 'block',
  marginBottom: '0.5rem',
  fontWeight: 600,
  color: '#0f172a'
};

const inputStyle = {
  width: '100%',
  padding: '0.8rem 1rem',
  borderRadius: '8px',
  border: '1px solid #cbd5e1',
  fontSize: '1rem',
  backgroundColor: '#f8fafc',
  transition: 'border-color 0.2s',
  outline: 'none',
};

const cancelBtnStyle = {
  flex: 1,
  padding: '0.8rem',
  backgroundColor: 'white',
  border: '1px solid #cbd5e1',
  borderRadius: '8px',
  fontWeight: 600,
  color: '#475569',
};

const submitBtnStyle = {
  flex: 1,
  padding: '0.8rem',
  backgroundColor: 'var(--primary)',
  border: 'none',
  borderRadius: '8px',
  fontWeight: 600,
  color: 'white',
};
