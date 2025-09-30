import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Home, 
  Users, 
  Banknote, 
  ClipboardList, 
  Receipt,
  Calendar
} from 'lucide-react';

const navItems = [
  { path: '/', name: 'Tableau de bord', icon: <LayoutDashboard size={20} /> },
  { path: '/properties', name: 'Logements', icon: <Home size={20} /> },
  { path: '/tenants', name: 'Locataires', icon: <Users size={20} /> },
  { path: '/rents', name: 'Loyers', icon: <Banknote size={20} /> },
  { path: '/tasks', name: 'Tâches', icon: <ClipboardList size={20} /> },
  { path: '/expenses', name: 'Charges', icon: <Receipt size={20} /> },
  { path: '/visits', name: 'Visites', icon: <Calendar size={20} /> },
];

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-blue-800 text-white shadow-lg hidden md:block">
      <div className="p-6">
        <h1 className="text-2xl font-bold">Gestion Locative</h1>
      </div>
      <nav className="mt-6">
        <ul>
          {navItems.map((item) => (
            <li key={item.path} className="px-2">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center py-3 px-4 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-700 text-white'
                      : 'text-blue-100 hover:bg-blue-700 hover:text-white'
                  }`
                }
              >
                <span className="mr-3">{item.icon}</span>
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;