import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, FolderOpen, Wrench, Users, Mail, BarChart2, Plus, Trash2, Edit2, Check, X } from 'lucide-react';
import { useAuth } from '../utils/AuthContext';
import api from '../utils/api';

const TABS = [
  { id: 'projects', label: 'Projects', Icon: FolderOpen },
  { id: 'services', label: 'Services', Icon: Wrench },
  { id: 'team', label: 'Team', Icon: Users },
  { id: 'contacts', label: 'Inquiries', Icon: Mail },
  { id: 'stats', label: 'Stats', Icon: BarChart2 },
];

export default function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('projects');
  const [data, setData] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState('');

  const ENDPOINTS = { projects: '/projects', services: '/services', team: '/team', contacts: '/contact' };

  const fetchData = async () => {
    setLoading(true);
    try {
      if (tab === 'stats') {
        const r = await api.get('/stats');
        setStats(r.data);
      } else {
        const r = await api.get(ENDPOINTS[tab]);
        setData(r.data);
      }
    } catch { }
    setLoading(false);
  };

  useEffect(() => { fetchData(); setShowForm(false); setEditItem(null); setForm({}); }, [tab]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    await api.delete(`${ENDPOINTS[tab]}/${id}`);
    fetchData();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem) await api.put(`${ENDPOINTS[tab]}/${editItem._id}`, form);
      else await api.post(ENDPOINTS[tab], form);
      setMsg('Saved successfully!');
      setShowForm(false); setEditItem(null); setForm({});
      fetchData();
      setTimeout(() => setMsg(''), 3000);
    } catch { setMsg('Error saving. Try again.'); }
  };

  const startEdit = (item) => { setEditItem(item); setForm(item); setShowForm(true); };
  const startAdd = () => { setEditItem(null); setForm({}); setShowForm(true); };

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  const markRead = async (id) => { await api.patch(`/contact/${id}/read`); fetchData(); };

  const updateStats = async (e) => {
    e.preventDefault();
    await api.put('/stats', stats);
    setMsg('Stats updated!');
    setTimeout(() => setMsg(''), 3000);
  };

  const FIELD_CONFIGS = {
    projects: [
      { name: 'title', label: 'Title', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'category', label: 'Category', type: 'select', options: ['Web Development', 'UI/UX Design', 'Software Development', 'SEO', 'Digital Marketing', 'Other'], required: true },
      { name: 'technologies', label: 'Technologies (comma separated)' },
      { name: 'image', label: 'Image URL' },
      { name: 'liveUrl', label: 'Live URL' },
      { name: 'featured', label: 'Featured', type: 'checkbox' },
    ],
    services: [
      { name: 'title', label: 'Title', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'icon', label: 'Icon name (e.g. Monitor, Code2)' },
      { name: 'order', label: 'Display order', type: 'number' },
    ],
    team: [
      { name: 'name', label: 'Full Name', required: true },
      { name: 'role', label: 'Role', required: true },
      { name: 'bio', label: 'Bio', type: 'textarea' },
      { name: 'image', label: 'Image URL' },
      { name: 'skills', label: 'Skills (comma separated)' },
      { name: 'order', label: 'Display order', type: 'number' },
    ],
  };

  const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14, fontFamily: 'Inter,sans-serif', marginBottom: 12, outline: 'none' };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex' }}>
      {/* Sidebar */}
      <aside style={{ width: 220, background: '#0a2463', position: 'fixed', top: 0, left: 0, bottom: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontFamily: 'Syne,sans-serif', color: '#fff', fontWeight: 700, fontSize: 16 }}>City Tech IT</div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginTop: 2 }}>Admin Dashboard</div>
        </div>
        <nav style={{ flex: 1, padding: '1rem 0' }}>
          {TABS.map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setTab(id)} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px',
              background: tab === id ? 'rgba(0,180,216,0.15)' : 'none',
              borderLeft: tab === id ? '3px solid #00b4d8' : '3px solid transparent',
              border: 'none', color: tab === id ? '#00b4d8' : 'rgba(255,255,255,0.6)',
              fontSize: 14, fontWeight: tab === id ? 600 : 400, cursor: 'pointer', textAlign: 'left',
            }}>
              <Icon size={17} /> {label}
            </button>
          ))}
        </nav>
        <div style={{ padding: '1rem' }}>
          <button onClick={handleLogout} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', background: 'rgba(255,255,255,0.07)', border: 'none', borderRadius: 8, color: 'rgba(255,255,255,0.6)', fontSize: 14, cursor: 'pointer' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ marginLeft: 220, flex: 1, padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1 style={{ fontFamily: 'Syne,sans-serif', fontSize: 22, color: '#0a2463' }}>{TABS.find(t => t.id === tab)?.label}</h1>
          {['projects', 'services', 'team'].includes(tab) && (
            <button onClick={startAdd} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg,#0a2463,#0077b6)', color: '#fff', padding: '10px 20px', borderRadius: 50, border: 'none', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
              <Plus size={15} /> Add New
            </button>
          )}
        </div>

        {msg && <div style={{ background: msg.includes('Error') ? '#fef2f2' : '#f0fdf4', color: msg.includes('Error') ? '#dc2626' : '#16a34a', padding: '10px 16px', borderRadius: 8, marginBottom: 16, fontSize: 14 }}>{msg}</div>}

        {/* Add/Edit Form */}
        {showForm && FIELD_CONFIGS[tab] && (
          <div style={{ background: '#fff', borderRadius: 16, padding: '1.5rem', marginBottom: '1.5rem', boxShadow: '0 2px 16px rgba(10,36,99,0.07)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: 17, color: '#0a2463' }}>{editItem ? 'Edit' : 'Add New'}</h2>
              <button onClick={() => { setShowForm(false); setEditItem(null); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
              {FIELD_CONFIGS[tab].map(f => (
                <div key={f.name} style={{ gridColumn: f.type === 'textarea' ? '1 / -1' : 'auto' }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#475569', marginBottom: 4 }}>{f.label}</label>
                  {f.type === 'textarea' ? (
                    <textarea rows={3} value={form[f.name] || ''} onChange={e => setForm({ ...form, [f.name]: e.target.value })} style={{ ...inputStyle, resize: 'vertical' }} required={f.required} />
                  ) : f.type === 'select' ? (
                    <select value={form[f.name] || ''} onChange={e => setForm({ ...form, [f.name]: e.target.value })} style={inputStyle} required={f.required}>
                      <option value="">Select...</option>
                      {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : f.type === 'checkbox' ? (
                    <div style={{ marginBottom: 12 }}>
                      <input type="checkbox" checked={!!form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.checked })} style={{ marginRight: 8 }} />
                      <span style={{ fontSize: 14, color: '#475569' }}>Yes</span>
                    </div>
                  ) : (
                    <input type={f.type || 'text'} value={form[f.name] || ''} onChange={e => setForm({ ...form, [f.name]: e.target.value })} style={inputStyle} required={f.required} />
                  )}
                </div>
              ))}
              <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 10, marginTop: 4 }}>
                <button type="submit" style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg,#0a2463,#0077b6)', color: '#fff', padding: '10px 24px', borderRadius: 50, border: 'none', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>
                  <Check size={15} /> Save
                </button>
                <button type="button" onClick={() => setShowForm(false)} style={{ padding: '10px 24px', borderRadius: 50, border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontSize: 14 }}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Stats Tab */}
        {tab === 'stats' && (
          <div style={{ background: '#fff', borderRadius: 16, padding: '1.5rem', boxShadow: '0 2px 16px rgba(10,36,99,0.07)' }}>
            <form onSubmit={updateStats} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                { key: 'projectsCompleted', label: 'Projects Completed' },
                { key: 'clientSatisfaction', label: 'Client Satisfaction (%)' },
                { key: 'yearsExperience', label: 'Years of Experience' },
                { key: 'happyClients', label: 'Happy Clients' },
              ].map(s => (
                <div key={s.key}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#475569', marginBottom: 6 }}>{s.label}</label>
                  <input type="number" value={stats[s.key] || ''} onChange={e => setStats({ ...stats, [s.key]: e.target.value })} style={inputStyle} />
                </div>
              ))}
              <div style={{ gridColumn: '1/-1' }}>
                <button type="submit" style={{ background: 'linear-gradient(135deg,#0a2463,#0077b6)', color: '#fff', padding: '10px 28px', borderRadius: 50, border: 'none', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>Update Stats</button>
              </div>
            </form>
          </div>
        )}

        {/* Data Table */}
        {tab !== 'stats' && (
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px rgba(10,36,99,0.07)', overflow: 'hidden' }}>
            {loading ? (
              <p style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading...</p>
            ) : data.length === 0 ? (
              <p style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>No items yet. Add one above.</p>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                    {tab === 'projects' && ['Title', 'Category', 'Featured', 'Actions'].map(h => <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>)}
                    {tab === 'services' && ['Title', 'Order', 'Actions'].map(h => <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>)}
                    {tab === 'team' && ['Name', 'Role', 'Actions'].map(h => <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>)}
                    {tab === 'contacts' && ['Name', 'Email', 'Subject', 'Status', 'Actions'].map(h => <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {data.map(item => (
                    <tr key={item._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      {tab === 'projects' && <>
                        <td style={{ padding: '12px 16px', fontSize: 14, color: '#0a2463', fontWeight: 500 }}>{item.title}</td>
                        <td style={{ padding: '12px 16px' }}><span style={{ background: '#e0f7fa', color: '#0077b6', fontSize: 12, padding: '2px 10px', borderRadius: 50 }}>{item.category}</span></td>
                        <td style={{ padding: '12px 16px' }}>{item.featured ? <span style={{ color: '#16a34a', fontSize: 13 }}>✓ Yes</span> : <span style={{ color: '#94a3b8', fontSize: 13 }}>No</span>}</td>
                      </>}
                      {tab === 'services' && <>
                        <td style={{ padding: '12px 16px', fontSize: 14, color: '#0a2463', fontWeight: 500 }}>{item.title}</td>
                        <td style={{ padding: '12px 16px', fontSize: 14, color: '#64748b' }}>{item.order}</td>
                      </>}
                      {tab === 'team' && <>
                        <td style={{ padding: '12px 16px', fontSize: 14, color: '#0a2463', fontWeight: 500 }}>{item.name}</td>
                        <td style={{ padding: '12px 16px', fontSize: 14, color: '#64748b' }}>{item.role}</td>
                      </>}
                      {tab === 'contacts' && <>
                        <td style={{ padding: '12px 16px', fontSize: 14, color: '#0a2463', fontWeight: 500 }}>{item.name}</td>
                        <td style={{ padding: '12px 16px', fontSize: 14, color: '#64748b' }}>{item.email}</td>
                        <td style={{ padding: '12px 16px', fontSize: 14, color: '#64748b' }}>{item.subject || '—'}</td>
                        <td style={{ padding: '12px 16px' }}>
                          {item.read
                            ? <span style={{ color: '#94a3b8', fontSize: 12 }}>Read</span>
                            : <button onClick={() => markRead(item._id)} style={{ background: '#f0fdf4', color: '#16a34a', border: 'none', borderRadius: 50, padding: '3px 10px', fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>Mark Read</button>
                          }
                        </td>
                      </>}
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', gap: 8 }}>
                          {tab !== 'contacts' && (
                            <button onClick={() => startEdit(item)} style={{ background: '#f1f5f9', border: 'none', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#475569' }}><Edit2 size={14} /></button>
                          )}
                          <button onClick={() => handleDelete(item._id)} style={{ background: '#fef2f2', border: 'none', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#dc2626' }}><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
