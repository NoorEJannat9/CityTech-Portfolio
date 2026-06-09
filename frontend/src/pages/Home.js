import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Monitor, Palette, Code2, Server, TrendingUp, Megaphone, GraduationCap, Users, Mail, Phone, MapPin, Send } from 'lucide-react';
import api from '../utils/api';

const ICON_MAP = { Monitor, Palette, Code2, Server, TrendingUp, Megaphone, GraduationCap, Users };

export default function Home() {
  const [services, setServices] = useState([]);
  const [team, setTeam] = useState([]);
  const [stats, setStats] = useState({});
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    api.get('/services').then(r => setServices(r.data)).catch(() => {});
    api.get('/team').then(r => setTeam(r.data)).catch(() => {});
    api.get('/stats').then(r => setStats(r.data)).catch(() => {});
    api.get('/projects?featured=true').then(r => setProjects(r.data.slice(0, 3))).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    try {
      await api.post('/contact', form);
      setFormStatus('success');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <div>
      {/* HERO */}
      <section style={{
        minHeight: '100vh', background: 'linear-gradient(135deg, #0a2463 0%, #0077b6 60%, #00b4d8 100%)',
        display: 'flex', alignItems: 'center', padding: '6rem 2rem 4rem', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 70% 50%, rgba(0,180,216,0.15) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-block', background: 'rgba(0,180,216,0.15)', border: '1px solid rgba(0,180,216,0.4)', borderRadius: 50, padding: '6px 18px', marginBottom: 24 }}>
            <span style={{ color: '#00b4d8', fontSize: 13, fontWeight: 600, letterSpacing: 1 }}>MODERN IT SOLUTIONS · DHAKA, BANGLADESH</span>
          </div>
          <h1 style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(2.5rem,6vw,4.5rem)', color: '#fff', lineHeight: 1.1, marginBottom: 24, maxWidth: 700 }}>
            We Build Digital Solutions That <span style={{ color: '#00b4d8' }}>Drive Growth</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 18, maxWidth: 540, marginBottom: 36, lineHeight: 1.7 }}>
            City Tech IT delivers reliable web development, UI/UX design, SEO, and IT training — tailored for businesses ready to succeed online.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link to="/portfolio" style={{
              background: 'linear-gradient(135deg,#00b4d8,#0077b6)', color: '#fff',
              padding: '14px 32px', borderRadius: 50, fontWeight: 600, fontSize: 15,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>View Our Work <ArrowRight size={16} /></Link>
            <a href="#contact" style={{
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)',
              color: '#fff', padding: '14px 32px', borderRadius: 50, fontWeight: 600, fontSize: 15,
            }}>Get In Touch</a>
          </div>

          {/* Stats bar */}
          <div style={{ display: 'flex', gap: '3rem', marginTop: 56, flexWrap: 'wrap' }}>
            {[
              { value: `${stats.projectsCompleted || 250}+`, label: 'Projects Completed' },
              { value: `${stats.clientSatisfaction || 98}%`, label: 'Client Satisfaction' },
              { value: `${stats.yearsExperience || 12}+`, label: 'Years Experience' },
              { value: `${stats.happyClients || 180}+`, label: 'Happy Clients' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: 'Syne,sans-serif', fontSize: 28, fontWeight: 800, color: '#00b4d8' }}>{s.value}</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: '5rem 2rem', background: '#f8fafc' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ color: '#00b4d8', fontWeight: 600, fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' }}>What We Do</span>
            <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(1.8rem,4vw,2.5rem)', color: '#0a2463', marginTop: 8 }}>Our Services</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: '1.5rem' }}>
            {services.map(s => {
              const Icon = ICON_MAP[s.icon] || Monitor;
              return (
                <div key={s._id} style={{
                  background: '#fff', borderRadius: 16, padding: '1.75rem',
                  boxShadow: '0 2px 16px rgba(10,36,99,0.07)', transition: 'transform 0.2s, box-shadow 0.2s',
                  cursor: 'default',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(10,36,99,0.13)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 16px rgba(10,36,99,0.07)'; }}
                >
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg,#e0f7fa,#b3e5fc)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                    <Icon size={22} color="#0077b6" />
                  </div>
                  <h3 style={{ fontFamily: 'Syne,sans-serif', fontSize: 16, color: '#0a2463', marginBottom: 8 }}>{s.title}</h3>
                  <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.6 }}>{s.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section style={{ padding: '5rem 2rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span style={{ color: '#00b4d8', fontWeight: 600, fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' }}>Our Work</span>
              <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(1.8rem,4vw,2.5rem)', color: '#0a2463', marginTop: 8 }}>Featured Projects</h2>
            </div>
            <Link to="/portfolio" style={{ color: '#0077b6', fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
              View All <ArrowRight size={15} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '1.5rem' }}>
            {projects.map(p => (
              <div key={p._id} style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 16px rgba(10,36,99,0.08)', background: '#fff' }}>
                <img src={p.image} alt={p.title} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
                <div style={{ padding: '1.5rem' }}>
                  <span style={{ background: '#e0f7fa', color: '#0077b6', fontSize: 12, fontWeight: 600, padding: '3px 10px', borderRadius: 50 }}>{p.category}</span>
                  <h3 style={{ fontFamily: 'Syne,sans-serif', fontSize: 17, color: '#0a2463', margin: '10px 0 8px' }}>{p.title}</h3>
                  <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.6 }}>{p.description}</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
                    {p.technologies?.map(t => (
                      <span key={t} style={{ background: '#f1f5f9', color: '#475569', fontSize: 12, padding: '3px 8px', borderRadius: 6 }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team" style={{ padding: '5rem 2rem', background: '#f8fafc' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ color: '#00b4d8', fontWeight: 600, fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' }}>The People</span>
            <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(1.8rem,4vw,2.5rem)', color: '#0a2463', marginTop: 8 }}>Meet Our Team</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '1.5rem' }}>
            {team.map(m => (
              <div key={m._id} style={{ background: '#fff', borderRadius: 16, padding: '2rem 1.5rem', textAlign: 'center', boxShadow: '0 2px 16px rgba(10,36,99,0.07)' }}>
                <img src={m.image} alt={m.name} style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', margin: '0 auto 1rem', border: '3px solid #e0f7fa' }} />
                <h3 style={{ fontFamily: 'Syne,sans-serif', fontSize: 16, color: '#0a2463' }}>{m.name}</h3>
                <p style={{ color: '#00b4d8', fontSize: 13, fontWeight: 600, margin: '4px 0 10px' }}>{m.role}</p>
                <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>{m.bio}</p>
                <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
                  {m.skills?.map(s => (
                    <span key={s} style={{ background: '#f1f5f9', color: '#475569', fontSize: 11, padding: '2px 8px', borderRadius: 50 }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: '5rem 2rem' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ color: '#00b4d8', fontWeight: 600, fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' }}>Get In Touch</span>
            <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(1.8rem,4vw,2.5rem)', color: '#0a2463', marginTop: 8 }}>Contact Us</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem', alignItems: 'start' }}>
            {/* Info */}
            <div>
              {[
                { Icon: Mail, label: 'Email', value: 'info@citytechit.com' },
                { Icon: Phone, label: 'Phone', value: '01998-006548' },
                { Icon: MapPin, label: 'Address', value: 'Sector-3, Road 2 Plot 34, Uttara, Dhaka' },
              ].map(({ Icon, label, value }) => (
                <div key={label} style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: '#e0f7fa', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={18} color="#0077b6" />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</div>
                    <div style={{ color: '#0a2463', fontWeight: 500, marginTop: 2 }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                {[
                  { name: 'name', placeholder: 'Your Name', required: true },
                  { name: 'email', placeholder: 'Email Address', type: 'email', required: true },
                  { name: 'phone', placeholder: 'Phone (optional)' },
                  { name: 'subject', placeholder: 'Subject' },
                ].map(f => (
                  <input key={f.name} type={f.type || 'text'} placeholder={f.placeholder} required={f.required}
                    value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })}
                    style={{ padding: '12px 16px', borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 14, outline: 'none', fontFamily: 'Inter,sans-serif' }}
                  />
                ))}
              </div>
              <textarea placeholder="Your message..." rows={5} required
                value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 14, resize: 'vertical', fontFamily: 'Inter,sans-serif', marginBottom: 12 }}
              />
              <button type="submit" disabled={formStatus === 'sending'} style={{
                background: 'linear-gradient(135deg,#0a2463,#0077b6)', color: '#fff',
                padding: '13px 32px', borderRadius: 50, border: 'none', fontWeight: 600,
                fontSize: 15, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <Send size={15} /> {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              {formStatus === 'success' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, color: '#16a34a' }}>
                  <CheckCircle size={16} /> Message sent! We'll be in touch soon.
                </div>
              )}
              {formStatus === 'error' && (
                <p style={{ marginTop: 12, color: '#dc2626', fontSize: 14 }}>Something went wrong. Please try again.</p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
