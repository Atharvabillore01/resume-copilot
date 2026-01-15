import React, { useState } from 'react';
import './JobSessionLayout.css';
import Button from '../../../components/ui/Button';
import Card from '../../../components/ui/Card';

// Sub-components would usually be imported, but defined here for context
const JobDetailsPanel = () => (
  <div className="panel-left">
    <div style={{ marginBottom: '1.5rem' }}>
      <h4 style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Target Role</h4>
      <h2 style={{ fontSize: '1.25rem', marginTop: '0.5rem' }}>Senior Backend Engineer</h2>
      <p style={{ color: 'var(--primary)', marginTop: '0.25rem' }}>@ TechCorp Inc.</p>
    </div>

    <Card title="Analysis" className="mb-4">
      <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
        <span style={{ color: 'var(--success)', fontSize: '1.5rem', fontWeight: 'bold' }}>85%</span>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>ATS<br/>Match</div>
      </div>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
        Strong match on <strong>System Design</strong>. Missing specific mention of <strong>GraphQL</strong>.
      </p>
    </Card>

    <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '2rem', marginBottom: '1rem' }}>Critical Keywords</h4>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
      {['Python', 'AWS', 'Microservices', 'GraphQL', 'CI/CD'].map(skill => (
        <span key={skill} style={{ 
          background: 'var(--bg-element)', 
          padding: '4px 8px', 
          borderRadius: '4px', 
          fontSize: '0.85rem',
          color: skill === 'GraphQL' ? 'var(--warning)' : 'var(--text-secondary)' // Highlight missing
        }}>
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const ResumeEditorPanel = () => (
  <div className="panel-center">
    <div className="resume-paper">
      {/* This represents the visual resume */}
      <div style={{ borderBottom: '2px solid #333', paddingBottom: '20px', marginBottom: '20px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Atharva [User]</h1>
        <p>Software Engineer | Agentic AI Specialist</p>
      </div>
      
      <div>
        <h3 style={{ fontSize: '1.1rem', borderBottom: '1px solid #ddd', paddingBottom: '5px', marginBottom: '10px' }}>Experience</h3>
        <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
          <strong>Senior Developer</strong> - <em>Current</em><br/>
          Building high-scale agentic workflows...
        </p>
      </div>
    </div>
  </div>
);

const ControlsPanel = () => (
  <div className="panel-right">
    <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>Tailoring Controls</h3>
    
    <Card className="mb-4">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ fontWeight: 600 }}>Summary Section</span>
        <Button variant="ghost" size="sm">Edit</Button>
      </div>
      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
        Current summary emphasizes "Full Stack". Job requires "Backend Focus".
      </p>
      <Button variant="primary" size="sm" style={{ width: '100%' }}>Apply "Backend" Focus</Button>
    </Card>

    <Card>
       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ fontWeight: 600 }}>Project: Resume AI</span>
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--success)' }}></div>
      </div>
      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        Perfect match for this role. Keep detailed.
      </p>
    </Card>

    <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
      <Button size="lg" style={{ width: '100%' }}>Export PDF</Button>
    </div>
  </div>
);

const JobSession = () => {
  return (
    <div className="job-session-grid">
      <JobDetailsPanel />
      <ResumeEditorPanel />
      <ControlsPanel />
    </div>
  );
};

export default JobSession;