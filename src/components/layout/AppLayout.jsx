import { Outlet } from 'react-router-dom';
import TopNavigation from './TopNavigation';
import './AppLayout.css';

/**
 * App Layout Component - Premium SaaS Design System
 * 
 * Provides:
 * - Shared top navigation bar
 * - Main content area with routes
 * - Off-white background (#F7F6F3)
 */
export default function AppLayout() {
  return (
    <div className="app-layout">
      <TopNavigation />
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
