import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleNewSession = () => {
    // In a real app, this would create a session ID via API first
    navigate('/sessions/new');
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>Welcome back, Atharva</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Your Master Resume is active and ready for tailoring.</p>
        </div>
        <Button size="lg" onClick={handleNewSession}>+ Start New Job Session</Button>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
        <Card>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Tailored Resumes</div>
          <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>12</div>
        </Card>
        <Card>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Success Rate (ATS)</div>
          <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem', color: 'var(--success)' }}>88%</div>
        </Card>
        <Card>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Master Resume Version</div>
          <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>v3.1</div>
        </Card>
      </div>

      {/* Recent Activity / Active Sessions */}
      <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', marginTop: '3rem' }}>Recent Job Sessions</h2>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {/* Mock Data Item 1 */}
        <Card className="hover-effect" style={{ cursor: 'pointer' }} onClick={() => navigate('/sessions/1')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ 
                width: '48px', height: '48px', borderRadius: '8px', 
                background: 'var(--bg-element)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem'
              }}>
                🦄
              </div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Senior Backend Engineer</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>TechCorp Inc • 2 days ago</p>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ 
                background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', 
                padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 
              }}>
                85% Match
              </span>
            </div>
          </div>
        </Card>

        {/* Mock Data Item 2 */}
        <Card className="hover-effect">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ 
                width: '48px', height: '48px', borderRadius: '8px', 
                background: 'var(--bg-element)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem'
              }}>
                🚀
              </div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Founding Engineer</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>StartupAI • 5 days ago</p>
              </div>
            </div>
             <div style={{ textAlign: 'right' }}>
              <span style={{ 
                background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)', 
                padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 
              }}>
                In Progress
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;