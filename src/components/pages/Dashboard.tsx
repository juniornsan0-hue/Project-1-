import React from 'react';
import { useReservations } from '../../context/ReservationContext';
import { CalendarClock, Users, AlertTriangle, TrendingUp } from 'lucide-react';
import ReservationsList from '../reservations/ReservationsList';
import StatsCard from '../ui/StatsCard';
import { mockReservationsStats, mockReservationSources } from '../../data/mockData';

const Dashboard: React.FC = () => {
  const { reservations } = useReservations();
  
  // Today's reservations
  const today = new Date().toISOString().split('T')[0];
  const todayReservations = reservations.filter(res => res.date === today);
  
  // Pending reservations
  const pendingReservations = reservations.filter(res => res.status === 'pending');

  // Calculate the percentage of confirmed reservations
  const confirmedPercentage = Math.round(
    (reservations.filter(res => res.status === 'confirmed').length / reservations.length) * 100
  );

  return (
    <div className="space-y-6 fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard 
          title="Today's Reservations"
          value={todayReservations.length.toString()}
          icon={<CalendarClock className="h-6 w-6 text-primary-600" />}
          trend="+5% from last week"
          color="primary"
        />
        <StatsCard 
          title="Tables Occupied"
          value="10/24"
          icon={<Users className="h-6 w-6 text-accent-600" />}
          trend="42% occupancy rate"
          color="accent"
        />
        <StatsCard 
          title="Pending Confirmations"
          value={pendingReservations.length.toString()}
          icon={<AlertTriangle className="h-6 w-6 text-warning-500" />}
          trend="Action needed"
          color="warning"
        />
        <StatsCard 
          title="Confirmation Rate"
          value={`${confirmedPercentage}%`}
          icon={<TrendingUp className="h-6 w-6 text-success-500" />}
          trend="+2% from last month"
          color="success"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-4">
          <h2 className="font-semibold text-lg mb-4">Today's Reservations</h2>
          <ReservationsList 
            reservations={todayReservations} 
            compact 
            emptyMessage="No reservations for today" 
          />
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h2 className="font-semibold text-lg mb-4">Reservation Sources</h2>
          <div className="h-60">
            {mockReservationSources.map((source, index) => (
              <div key={index} className="mb-3">
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-neutral-600">{source.source}</span>
                  <span className="text-sm font-semibold">{source.value}%</span>
                </div>
                <div className="w-full bg-neutral-200 rounded-full h-2">
                  <div 
                    className="bg-primary-600 h-2 rounded-full" 
                    style={{ width: `${source.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-lg">Reservations This Week</h2>
            <div className="text-sm text-neutral-500">May 15-21, 2025</div>
          </div>
          <div className="h-60 flex items-end space-x-4 pl-2">
            {mockReservationsStats.daily.map((day, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <div 
                  className="w-full bg-primary-100 rounded-t-sm hover:bg-primary-200 transition-colors"
                  style={{ height: `${day.value * 2}px` }}
                ></div>
                <div className="text-xs mt-2 text-neutral-600">{day.period}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h2 className="font-semibold text-lg mb-4">Upcoming Tasks</h2>
          <ul className="space-y-3">
            <li className="flex items-start p-3 bg-neutral-50 rounded-md">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-warning-500 mr-3"></div>
              <div>
                <p className="text-sm font-medium">Confirm 3 pending reservations</p>
                <p className="text-xs text-neutral-500 mt-1">Due today at 5:00 PM</p>
              </div>
            </li>
            <li className="flex items-start p-3 bg-neutral-50 rounded-md">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-primary-600 mr-3"></div>
              <div>
                <p className="text-sm font-medium">Send reminder emails for tomorrow</p>
                <p className="text-xs text-neutral-500 mt-1">Due today at 6:00 PM</p>
              </div>
            </li>
            <li className="flex items-start p-3 bg-neutral-50 rounded-md">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-accent-600 mr-3"></div>
              <div>
                <p className="text-sm font-medium">Update floor plan for weekend</p>
                <p className="text-xs text-neutral-500 mt-1">Due tomorrow at 10:00 AM</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;