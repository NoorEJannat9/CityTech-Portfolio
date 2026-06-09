import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import api from '../utils/api';

const CATEGORIES = ['All', 'Web Development', 'UI/UX Design', 'Software Development', 'SEO', 'Digital Marketing'];

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [active, setActive] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/projects').then(r => { setProjects(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  return (
    <div style={{ paddingTop: 70 }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#0a2463,#0077b6)', padding: '4rem 2rem', textAlign: 'center' }}>
        <span style={{ color: '#00b4d8', fontWeight: 600, fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' }}>Our Work</span>
        <h1 style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(2rem,5vw,3rem)', color: '#fff', marginTop: 8 }}>Project Portfolio</h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 12, fontSize: 16 }}>
          {projects.length} projects delivered across web, design, and digital marketing
        </p>
      </div>

      {/* Filter */}
      <div style={{ padding: '2rem', display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setActive(c)} style={{
            padding: '8px 20px', borderRadius: 50, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 500,
            background: active === c ? 'linear-gradient(135deg,#0a2463,#0077b6)' : '#fff',
            color: active === c ? '#fff' : '#475569',
            boxShadow: active === c ? '0 4px 12px rgba(10,36,99,0.25)' : '0 1px 4px rgba(0,0,0,0.08)',
            transition: 'all 0.2s',
          }}>{c}</button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '3rem 2rem' }}>
        {loading ? (
          <p style={{ textAlign: 'center', color: '#94a3b8' }}>Loading projects...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '1.5rem' }}>
            {filtered.map(p => (
              <div key={p._id} style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 16px rgba(10,36,99,0.08)', background: '#fff', transition: 'transform 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ position: 'relative' }}>
                  <img src={p.image} alt={p.title} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
                  {p.featured && (
                    <span style={{ position: 'absolute', top: 12, right: 12, background: '#f77f00', color: '#fff', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 50 }}>Featured</span>
                  )}
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <span style={{ background: '#e0f7fa', color: '#0077b6', fontSize: 12, fontWeight: 600, padding: '3px 10px', borderRadius: 50 }}>{p.category}</span>
                  <h3 style={{ fontFamily: 'Syne,sans-serif', fontSize: 17, color: '#0a2463', margin: '10px 0 8px' }}>{p.title}</h3>
                  <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.6, marginBottom: 14 }}>{p.description}</p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                    {p.technologies?.map(t => (
                      <span key={t} style={{ background: '#f1f5f9', color: '#475569', fontSize: 12, padding: '3px 8px', borderRadius: 6 }}>{t}</span>
                    ))}
                  </div>
                  {p.liveUrl && p.liveUrl !== '#' && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#0077b6', fontSize: 13, fontWeight: 600 }}>
                      <ExternalLink size={13} /> View Live
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        {!loading && filtered.length === 0 && (
          <p style={{ textAlign: 'center', color: '#94a3b8', padding: '3rem' }}>No projects in this category yet.</p>
        )}
      </div>
    </div>
  );
}
