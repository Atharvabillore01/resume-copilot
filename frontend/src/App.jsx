import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard/Dashboard';
import JobSession from './pages/Dashboard/JobSession/JobSession';
import ResumeSetup from './pages/Dashboard/ResumeSetup/ResumeSetup';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Wrap everything in the Dashboard Layout */}
        <Route path="/" element={<DashboardLayout />}>
          
          {/* Redirect root to dashboard */}
          <Route index element={<Navigate to="/dashboard" replace />} />
          
          {/* Main Views */}
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="resume-setup" element={<ResumeSetup />} />
          
          {/* Specific Job Session (e.g., /session/123) */}
          <Route path="sessions/:id" element={<JobSession />} />
          
          {/* Fallback for now */}
          <Route path="sessions" element={<Navigate to="/dashboard" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;