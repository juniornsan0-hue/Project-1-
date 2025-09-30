import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import Dashboard from '../pages/Dashboard';
import Reservations from '../pages/Reservations';
import FloorPlan from '../pages/FloorPlan';
import Customers from '../pages/Customers';
import Settings from '../pages/Settings';
import ReservationDetail from '../pages/ReservationDetail';
import { Menu } from 'lucide-react';

const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path.startsWith('/reservations')) return 'Reservations';
    if (path === '/floor-plan') return 'Floor Plan';
    if (path === '/customers') return 'Customers';
    if (path === '/settings') return 'Settings';
    return '';
  };

  return (
    <div className="flex h-screen bg-neutral-100">
      <Sidebar isOpen={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar pageTitle={getPageTitle()}>
          <button 
            onClick={toggleSidebar}
            className="p-2 rounded-md lg:hidden"
          >
            <Menu className="h-6 w-6 text-neutral-700" />
          </button>
        </TopBar>
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/reservations/:id" element={<ReservationDetail />} />
            <Route path="/floor-plan" element={<FloorPlan />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;