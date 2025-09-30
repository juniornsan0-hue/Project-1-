import React from 'react';
import { useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();
  
  // Get the page title based on the current route
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Tableau de bord';
    if (path.startsWith('/properties')) return 'Gestion des logements';
    if (path.startsWith('/tenants')) return 'Gestion des locataires';
    if (path.startsWith('/rents')) return 'Suivi des loyers';
    if (path.startsWith('/tasks')) return 'Tâches de maintenance';
    if (path.startsWith('/expenses')) return 'Gestion des charges';
    return '';
  };

  return (
    <header className="bg-white shadow-sm z-10">
      <div className="px-4 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <button className="p-1 mr-4 rounded-md hover:bg-gray-200 md:hidden">
            <Menu size={24} />
          </button>
          <h2 className="text-xl font-semibold text-gray-800">{getPageTitle()}</h2>
        </div>
        <div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            Aide
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;