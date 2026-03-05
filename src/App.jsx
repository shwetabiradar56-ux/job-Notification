import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Saved from './pages/Saved';
import Digest from './pages/Digest';
import Settings from './pages/Settings';
import Proof from './pages/Proof';
import TestChecklist from './pages/TestChecklist';
import Ship from './pages/Ship';
import NotFound from './pages/NotFound';
import './styles/global.css';
import './styles/tokens.css';

/**
 * Main App Component - Job Notification Tracker
 * 
 * Complete Route Structure:
 * / → Landing Page (premium hero section with CTA)
 * /dashboard → Dashboard with 60 jobs, filters, match scoring
 * /saved → Saved Jobs (localStorage persistence)
 * /digest → Daily Digest (top 10 jobs by score)
 * /settings → Preferences configuration
 * /proof → Proof & Artifacts
 * /jt/07-test → Test Checklist System
 * /jt/08-ship → Ship Lock (blocked until all tests pass)
 * * → 404 Not Found
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Landing />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="saved" element={<Saved />} />
          <Route path="digest" element={<Digest />} />
          <Route path="settings" element={<Settings />} />
          <Route path="proof" element={<Proof />} />
          <Route path="jt/07-test" element={<TestChecklist />} />
          <Route path="jt/08-ship" element={<Ship />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
