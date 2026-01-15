import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import './DashboardLayout.css'; // Add basic grid styles for sidebar + content

const SidebarItem = ({ icon, label, to, active }) => (
  <Link 
    to={to} 
    style={{
      display: 'flex',
      alignItems: 'center',
      padding: '0.75rem 1rem',
      borderRadius: 'var(--radius-sm)',
      marginBottom: '0.5rem',
      backgroundColor: active ? 'var(--bg-element)' : 'transparent',
      color: active ? 'var(--text-primary)' : 'var(--text-muted)',
      fontWeight: active ? 500 : 400
    }}
  >
    <span style={{ marginRight: '12px' }}>{icon}</span>
    {label}
  </Link>
);

const DashboardLayout = () => {
  const location = useLocation();

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar */}
      <aside style={{ 
        width: 'var(--sidebar-width)', 
        backgroundColor: 'var(--bg-panel)', 
        borderRight: '1px solid rgba(255,255,255,0.05)',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{ marginBottom: '2rem', fontSize: '1.25rem', fontWeight: 'bold', letterSpacing: '-0.5px' }}>
          Resume<span style={{ color: 'var(--primary)' }}>Copilot</span>
        </div>

        <nav style={{ flex: 1 }}>
          <SidebarItem icon="📊" label="Dashboard" to="/dashboard" active={location.pathname === '/dashboard'} />
          <SidebarItem icon="📝" label="Master Resume" to="/resume-setup" active={location.pathname === '/resume-setup'} />
          <SidebarItem icon="💼" label="Active Sessions" to="/sessions" />
        </nav>

        <div style={{ borderTop: '1px solid var(--bg-element)', paddingTop: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-element)' }}></div>
            <div>
              <div style={{ fontSize: '0.9rem' }}>Atharva</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Pro Plan</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {/* Optional Top Header if needed, otherwise direct outlet */}
        <Outlet /> 
      </main>
    </div>
  );
};

export default DashboardLayout;