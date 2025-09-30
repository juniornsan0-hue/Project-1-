import React from 'react';
import { Link } from 'react-router-dom';
import { useReservations } from '../../context/ReservationContext';
import { Clock, User, CreditCard, Calendar, AlertCircle } from 'lucide-react';
import { Reservation } from '../../types';

interface ReservationsListProps {
  reservations: Reservation[];
  compact?: boolean;
  emptyMessage?: string;
}

const ReservationsList: React.FC<ReservationsListProps> = ({ 
  reservations,
  compact = false,
  emptyMessage = "No reservations found"
}) => {
  const { getCustomerById } = useReservations();

  const getStatusBadge = (status: Reservation['status']) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
    
    switch (status) {
      case 'confirmed':
        return <span className={`${baseClasses} bg-green-100 text-success-500`}>Confirmed</span>;
      case 'pending':
        return <span className={`${baseClasses} bg-amber-100 text-warning-500`}>Pending</span>;
      case 'cancelled':
        return <span className={`${baseClasses} bg-red-100 text-error-500`}>Cancelled</span>;
      case 'completed':
        return <span className={`${baseClasses} bg-blue-100 text-primary-600`}>Completed</span>;
      default:
        return null;
    }
  };

  const getSourceIcon = (source: Reservation['source']) => {
    switch (source) {
      case 'website':
        return <span className="text-xs px-2 py-0.5 bg-primary-100 text-primary-800 rounded">Website</span>;
      case 'phone':
        return <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-800 rounded">Phone</span>;
      case 'walk-in':
        return <span className="text-xs px-2 py-0.5 bg-teal-100 text-teal-800 rounded">Walk-in</span>;
      case 'google':
        return <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-800 rounded">Google</span>;
      case 'instagram':
        return <span className="text-xs px-2 py-0.5 bg-pink-100 text-pink-800 rounded">Instagram</span>;
      default:
        return null;
    }
  };

  if (reservations.length === 0) {
    return (
      <div className="text-center py-6 text-neutral-500">
        <AlertCircle className="mx-auto h-8 w-8 mb-2 text-neutral-400" />
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      <ul className="divide-y divide-neutral-200">
        {reservations.map((reservation) => {
          const customer = getCustomerById(reservation.customerId);
          
          return (
            <li key={reservation.id} className="py-3 group">
              <Link 
                to={`/reservations/${reservation.id}`}
                className="block hover:bg-neutral-50 rounded-md transition-colors p-2 -mx-2"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <h3 className="text-sm font-medium">
                        {customer?.firstName} {customer?.lastName}
                      </h3>
                      {!compact && (
                        <div className="ml-2">
                          {getSourceIcon(reservation.source)}
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500">
                      <div className="flex items-center">
                        <Calendar className="mr-1 h-3 w-3" />
                        <span>{reservation.date}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="mr-1 h-3 w-3" />
                        <span>{reservation.time}</span>
                      </div>
                      <div className="flex items-center">
                        <User className="mr-1 h-3 w-3" />
                        <span>{reservation.partySize} guests</span>
                      </div>
                      {reservation.deposit && (
                        <div className="flex items-center">
                          <CreditCard className="mr-1 h-3 w-3" />
                          <span>€{reservation.deposit.amount} {reservation.deposit.status}</span>
                        </div>
                      )}
                    </div>
                    
                    {!compact && reservation.notes && (
                      <p className="mt-1 text-xs text-neutral-600 truncate">{reservation.notes}</p>
                    )}
                  </div>
                  
                  <div className="flex items-center">
                    {getStatusBadge(reservation.status)}
                    {!compact && (
                      <span className="ml-2 text-neutral-400 group-hover:text-primary-600">
                        <svg className="h-5 w-5\" fill="none\" viewBox="0 0 24 24\" stroke="currentColor">
                          <path strokeLinecap="round\" strokeLinejoin="round\" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ReservationsList;