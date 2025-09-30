import React, { ReactNode } from 'react';
import { Bell, Plus } from 'lucide-react';

interface TopBarProps {
  pageTitle: string;
  children?: ReactNode;
}

const TopBar: React.FC<TopBarProps> = ({ pageTitle, children }) => {
  return (
    <header className="bg-white shadow-sm z-10">
      <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center">
          {children}
          <h1 className="ml-4 text-xl font-semibold text-neutral-800">{pageTitle}</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          {pageTitle === 'Reservations' && (
            <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md flex items-center text-sm transition-colors">
              <Plus className="mr-1 h-4 w-4" />
              New Reservation
            </button>
          )}
          
          <div className="relative">
            <button className="p-2 rounded-full hover:bg-neutral-100 relative">
              <Bell className="h-5 w-5 text-neutral-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent-600 rounded-full"></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;