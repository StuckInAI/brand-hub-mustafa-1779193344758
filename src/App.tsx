import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ATSContext } from '@/hooks/useATSContext';
import { useATS } from '@/hooks/useATS';
import { seedData } from '@/lib/seed';
import Layout from '@/components/layout/Layout';
import DashboardPage from '@/pages/DashboardPage';
import JobsPage from '@/pages/JobsPage';
import JobDetailPage from '@/pages/JobDetailPage';
import CandidatesPage from '@/pages/CandidatesPage';
import CandidateDetailPage from '@/pages/CandidateDetailPage';
import ApplicationsPage from '@/pages/ApplicationsPage';
import PipelinePage from '@/pages/PipelinePage';
import InterviewsPage from '@/pages/InterviewsPage';
import ReportsPage from '@/pages/ReportsPage';
import SettingsPage from '@/pages/SettingsPage';

export default function App() {
  const [seeded, setSeeded] = useState(false);

  useEffect(() => {
    seedData();
    setSeeded(true);
  }, []);

  if (!seeded) return null;

  return <AppInner />;
}

function AppInner() {
  const ats = useATS();

  return (
    <ATSContext.Provider value={ats}>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/jobs/:jobId" element={<JobDetailPage />} />
            <Route path="/candidates" element={<CandidatesPage />} />
            <Route path="/candidates/:candidateId" element={<CandidateDetailPage />} />
            <Route path="/applications" element={<ApplicationsPage />} />
            <Route path="/pipeline" element={<PipelinePage />} />
            <Route path="/interviews" element={<InterviewsPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ATSContext.Provider>
  );
}
