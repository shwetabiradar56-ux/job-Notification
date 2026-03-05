import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Saved from './pages/Saved';
import Digest from './pages/Digest';
import Settings from './pages/Settings';
import Proof from './pages/Proof';
import NotFound from './pages/NotFound';
import './styles/global.css';
import './styles/tokens.css';
import './styles/utilities.css';

/**
 * Main App Component - Route Configuration
 * 
 * Routes:
 * / → Dashboard
 * /dashboard → Dashboard (alias)
 * /saved → Saved Jobs
 * /digest → Digest
 * /settings → Settings
 * /proof → Proof
 * * → 404 Not Found
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="saved" element={<Saved />} />
          <Route path="digest" element={<Digest />} />
          <Route path="settings" element={<Settings />} />
          <Route path="proof" element={<Proof />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
