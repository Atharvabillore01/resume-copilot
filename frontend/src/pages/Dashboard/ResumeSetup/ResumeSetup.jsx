import React, { useState } from 'react';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';

const ResumeSetup = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [resumeData, setResumeData] = useState(null); // Represents parsed data

  const handleFileUpload = (e) => {
    // Simulation of file processing
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setResumeData({
        name: "Atharva",
        summary: "Experienced Engineer...",
        lastUpdated: new Date().toLocaleDateString()
      });
    }, 1500);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Master Resume Setup</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
          This is the "Source of Truth". We use this data to tailor applications.
          We do NOT invent facts.
        </p>
      </div>

      {/* Upload Zone */}
      {!resumeData && (
        <Card className="mb-4">
          <div 
            style={{ 
              border: '2px dashed var(--bg-element)', 
              borderRadius: 'var(--radius-md)',
              padding: '3rem',
              textAlign: 'center',
              backgroundColor: 'rgba(255,255,255,0.01)',
              transition: 'all 0.2s'
            }}
          >
            {isUploading ? (
              <div>
                <div className="spinner" style={{ marginBottom: '1rem' }}>Loading...</div> 
                {/* (Add a CSS spinner in global.css if you want) */}
                <p>Parsing PDF structure...</p>
              </div>
            ) : (
              <>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Upload your existing PDF Resume</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                  Supported formats: PDF, DOCX (Max 5MB)
                </p>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <Button>Select File</Button>
                  <input 
                    type="file" 
                    onChange={handleFileUpload}
                    style={{ 
                      position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
                      opacity: 0, cursor: 'pointer' 
                    }} 
                  />
                </div>
              </>
            )}
          </div>
        </Card>
      )}

      {/* Parsed View (Shown after upload) */}
      {resumeData && (
        <div className="parsed-view">
          <div style={{ 
            background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--success)', 
            padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem',
            display: 'flex', alignItems: 'center', gap: '1rem'
          }}>
            <span style={{ fontSize: '1.5rem' }}>✅</span>
            <div>
              <h4 style={{ color: 'var(--success)', fontWeight: 600 }}>Resume Parsed Successfully</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                We extracted your experience. Please verify below.
              </p>
            </div>
          </div>

          <Card title="Core Details">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Full Name</label>
                <input 
                  type="text" 
                  value={resumeData.name} 
                  readOnly 
                  style={{ width: '100%', padding: '0.5rem', background: 'var(--bg-app)', border: '1px solid var(--bg-element)', color: 'white', borderRadius: '4px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Title</label>
                <input 
                  type="text" 
                  defaultValue="Senior Software Engineer" 
                  style={{ width: '100%', padding: '0.5rem', background: 'var(--bg-app)', border: '1px solid var(--bg-element)', color: 'white', borderRadius: '4px' }}
                />
              </div>
            </div>
            
            <div style={{ marginTop: '1rem' }}>
               <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Professional Summary</label>
               <textarea 
                  rows={4}
                  defaultValue="Senior Developer with 5+ years of experience building scalable web applications..."
                  style={{ width: '100%', padding: '0.5rem', background: 'var(--bg-app)', border: '1px solid var(--bg-element)', color: 'white', borderRadius: '4px', resize: 'vertical' }}
               />
            </div>
          </Card>
          
          <div style={{ marginTop: '2rem', textAlign: 'right' }}>
            <Button variant="ghost" style={{ marginRight: '1rem' }} onClick={() => setResumeData(null)}>Re-upload</Button>
            <Button variant="primary">Save Master Profile</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeSetup;