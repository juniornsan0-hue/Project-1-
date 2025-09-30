import React, { useState } from 'react';
import { useReservations } from '../../context/ReservationContext';
import ReservationsList from '../reservations/ReservationsList';
import { Calendar, Filter, Search } from 'lucide-react';

const Reservations: React.FC = () => {
  const { reservations } = useReservations();
  const [filter, setFilter] = useState('upcoming');
  const [searchTerm, setSearchTerm] = useState('');

  const handleFilterChange = (newFilter: string) => {
    setFilter(newFilter);
  };

  const filteredReservations = () => {
    const today = new Date().toISOString().split('T')[0];
    let filtered = [...reservations];
    
    // Apply status filter
    switch(filter) {
      case 'upcoming':
        filtered = filtered.filter(res => 
          res.status !== 'cancelled' && 
          res.status !== 'completed' && 
          (res.date > today || (res.date === today && res.time > new Date().toTimeString().slice(0, 5)))
        );
        break;
      case 'today':
        filtered = filtered.filter(res => res.date === today && res.status !== 'cancelled');
        break;
      case 'confirmed':
        filtered = filtered.filter(res => res.status === 'confirmed');
        break;
      case 'pending':
        filtered = filtered.filter(res => res.status === 'pending');
        break;
      case 'cancelled':
        filtered = filtered.filter(res => res.status === 'cancelled');
        break;
      case 'completed':
        filtered = filtered.filter(res => res.status === 'completed');
        break;
      default:
        break;
    }
    
    // Apply search filter if there's a search term
    if (searchTerm) {
      return filtered;
      // In a real implementation, we would search across customer names, phone, email, etc.
    }
    
    return filtered;
  };

  return (
    <div className="space-y-6 fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-neutral-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-neutral-300 rounded-md leading-5 bg-white placeholder-neutral-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            placeholder="Search reservations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 border border-neutral-300 rounded-md hover:bg-neutral-50">
            <Filter className="h-5 w-5 text-neutral-500" />
          </button>
          <button className="p-2 border border-neutral-300 rounded-md hover:bg-neutral-50">
            <Calendar className="h-5 w-5 text-neutral-500" />
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="border-b border-neutral-200">
          <nav className="flex -mb-px overflow-x-auto">
            <button
              onClick={() => handleFilterChange('upcoming')}
              className={`whitespace-nowrap py-4 px-4 border-b-2 font-medium text-sm ${
                filter === 'upcoming'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => handleFilterChange('today')}
              className={`whitespace-nowrap py-4 px-4 border-b-2 font-medium text-sm ${
                filter === 'today'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => handleFilterChange('confirmed')}
              className={`whitespace-nowrap py-4 px-4 border-b-2 font-medium text-sm ${
                filter === 'confirmed'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
              }`}
            >
              Confirmed
            </button>
            <button
              onClick={() => handleFilterChange('pending')}
              className={`whitespace-nowrap py-4 px-4 border-b-2 font-medium text-sm ${
                filter === 'pending'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => handleFilterChange('cancelled')}
              className={`whitespace-nowrap py-4 px-4 border-b-2 font-medium text-sm ${
                filter === 'cancelled'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
              }`}
            >
              Cancelled
            </button>
            <button
              onClick={() => handleFilterChange('completed')}
              className={`whitespace-nowrap py-4 px-4 border-b-2 font-medium text-sm ${
                filter === 'completed'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
              }`}
            >
              Completed
            </button>
          </nav>
        </div>
        
        <div className="px-4 py-3">
          <ReservationsList 
            reservations={filteredReservations()} 
            emptyMessage={`No ${filter} reservations found`}
          />
        </div>
      </div>
    </div>
  );
};

export default Reservations;