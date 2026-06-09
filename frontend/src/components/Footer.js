import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: '#0a2463', color: '#fff', padding: '3rem 2rem 1.5rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>

        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: 'linear-gradient(135deg,#00b4d8,#0077b6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontFamily: 'Syne,sans-serif', fontWeight: 800, fontSize: 16 }}>CT</span>
            </div>
            <span style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, fontSize: 18 }}>City Tech IT</span>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14, lineHeight: 1.7 }}>
            Modern, reliable, and high-quality IT solutions designed to help businesses grow in the digital world.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ fontFamily: 'Syne,sans-serif', fontSize: 15, marginBottom: 14, color: '#00b4d8' }}>Quick Links</h4>
          {[['Home', '/'], ['Portfolio', '/portfolio'], ['Services', '/#services'], ['Team', '/#team'], ['Contact', '/#contact']].map(([label, to]) => (
            <Link key={to} to={to} style={{ display: 'block', color: 'rgba(255,255,255,0.65)', fontSize: 14, marginBottom: 8, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#00b4d8'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.65)'}
            >{label}</Link>
          ))}
        </div>

        {/* Services */}
        <div>
          <h4 style={{ fontFamily: 'Syne,sans-serif', fontSize: 15, marginBottom: 14, color: '#00b4d8' }}>Services</h4>
          {['Web Development', 'UI/UX Design', 'SEO Optimization', 'Digital Marketing', 'IT Training'].map(s => (
            <p key={s} style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14, marginBottom: 8 }}>{s}</p>
          ))}
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontFamily: 'Syne,sans-serif', fontSize: 15, marginBottom: 14, color: '#00b4d8' }}>Contact</h4>
          {[
            { Icon: Mail, text: 'info@citytechit.com' },
            { Icon: Phone, text: '01998-006548' },
            { Icon: MapPin, text: 'Sector-3, Road 2 Plot 34, Uttara, Dhaka' },
          ].map(({ Icon, text }) => (
            <div key={text} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 10 }}>
              <Icon size={15} color="#00b4d8" style={{ marginTop: 2, flexShrink: 0 }} />
              <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14 }}>{text}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '2rem auto 0', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>© {new Date().getFullYear()} City Tech IT. All rights reserved.</p>
        <Link to="/admin/login" style={{ color: 'rgba(255,255,255,0.25)', fontSize: 12 }}>Admin</Link>
      </div>
    </footer>
  );
}
