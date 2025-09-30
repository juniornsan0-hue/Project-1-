import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useReservations } from '../../context/ReservationContext';
import { 
  Calendar, 
  Clock, 
  User, 
  MapPin, 
  CreditCard, 
  MessageSquare, 
  ArrowLeft, 
  Edit, 
  Trash2, 
  CheckCircle, 
  XCircle,
  Send
} from 'lucide-react';

const ReservationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { reservations, getCustomerById, getTableById } = useReservations();
  
  const reservation = reservations.find(r => r.id === id);
  
  if (!reservation) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-semibold text-neutral-800 mb-2">Reservation Not Found</h2>
        <p className="text-neutral-600 mb-6">The reservation you're looking for doesn't exist or has been removed.</p>
        <button 
          onClick={() => navigate('/reservations')}
          className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
        >
          Back to Reservations
        </button>
      </div>
    );
  }
  
  const customer = getCustomerById(reservation.customerId);
  const table = getTableById(reservation.tableId);
  
  const getStatusBadge = (status: string) => {
    const baseClasses = "px-3 py-1 rounded-full text-sm font-medium";
    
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
  
  return (
    <div className="space-y-6 fade-in">
      <div className="flex items-center">
        <button 
          onClick={() => navigate('/reservations')}
          className="mr-4 p-2 rounded-full hover:bg-neutral-100"
        >
          <ArrowLeft className="h-5 w-5 text-neutral-700" />
        </button>
        <div>
          <h2 className="text-xl font-semibold text-neutral-800">
            Reservation for {customer?.firstName} {customer?.lastName}
          </h2>
          <p className="text-sm text-neutral-500">Created on {new Date(reservation.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
              <div>
                <h3 className="font-semibold text-lg">Reservation Details</h3>
                <p className="text-sm text-neutral-500">Reservation #{reservation.id}</p>
              </div>
              <div>
                {getStatusBadge(reservation.status)}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="flex items-start">
                  <Calendar className="h-5 w-5 text-neutral-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium">Date</p>
                    <p className="text-sm text-neutral-600">{reservation.date}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-neutral-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium">Time</p>
                    <p className="text-sm text-neutral-600">{reservation.time}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <User className="h-5 w-5 text-neutral-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium">Party Size</p>
                    <p className="text-sm text-neutral-600">{reservation.partySize} guests</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-neutral-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium">Table</p>
                    <p className="text-sm text-neutral-600">{table?.name} ({table?.section})</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CreditCard className="h-5 w-5 text-neutral-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium">Deposit</p>
                    <p className="text-sm text-neutral-600">
                      {reservation.deposit 
                        ? `€${reservation.deposit.amount} (${reservation.deposit.status})` 
                        : 'No deposit'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <MessageSquare className="h-5 w-5 text-neutral-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium">Notes</p>
                    <p className="text-sm text-neutral-600">{reservation.notes || 'No notes'}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-neutral-200">
              <div className="flex flex-wrap gap-2">
                <button className="px-3 py-1.5 bg-primary-600 text-white rounded-md text-sm flex items-center hover:bg-primary-700">
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </button>
                
                {reservation.status === 'pending' && (
                  <button className="px-3 py-1.5 bg-success-500 text-white rounded-md text-sm flex items-center hover:bg-green-700">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Confirm
                  </button>
                )}
                
                {(reservation.status === 'confirmed' || reservation.status === 'pending') && (
                  <button className="px-3 py-1.5 bg-error-500 text-white rounded-md text-sm flex items-center hover:bg-red-700">
                    <XCircle className="h-4 w-4 mr-1" />
                    Cancel
                  </button>
                )}
                
                <button className="px-3 py-1.5 border border-neutral-300 text-neutral-700 rounded-md text-sm flex items-center hover:bg-neutral-50">
                  <Send className="h-4 w-4 mr-1" />
                  Send Reminder
                </button>
                
                <button className="px-3 py-1.5 border border-neutral-300 text-neutral-700 rounded-md text-sm flex items-center hover:bg-neutral-50">
                  <Trash2 className="h-4 w-4 mr-1" />
                  Delete
                </button>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-semibold text-lg mb-4">Communication History</h3>
            <div className="space-y-3">
              <div className="p-3 bg-neutral-50 rounded-md">
                <div className="flex justify-between items-start">
                  <p className="text-sm font-medium">Confirmation Email</p>
                  <span className="text-xs bg-green-100 text-success-500 px-2 py-0.5 rounded-full">Sent</span>
                </div>
                <p className="text-xs text-neutral-500 mt-1">Sent on {new Date(reservation.createdAt).toLocaleString()}</p>
              </div>
              <div className="p-3 bg-neutral-50 rounded-md">
                <div className="flex justify-between items-start">
                  <p className="text-sm font-medium">SMS Reminder</p>
                  <span className="text-xs bg-green-100 text-success-500 px-2 py-0.5 rounded-full">Sent</span>
                </div>
                <p className="text-xs text-neutral-500 mt-1">Sent 24 hours before reservation</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-semibold text-lg mb-4">Customer Information</h3>
            {customer && (
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium">Name</p>
                  <p className="text-sm text-neutral-600">{customer.firstName} {customer.lastName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-sm text-neutral-600">{customer.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-sm text-neutral-600">{customer.phone}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Visits</p>
                  <p className="text-sm text-neutral-600">{customer.visits} visits</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Last Visit</p>
                  <p className="text-sm text-neutral-600">{customer.lastVisit || 'First visit'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">No-Shows</p>
                  <p className="text-sm text-neutral-600">{customer.noShows}</p>
                </div>
                {customer.preferences && (
                  <div>
                    <p className="text-sm font-medium">Preferences</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {customer.preferences.map((pref, index) => (
                        <span 
                          key={index}
                          className="text-xs bg-primary-50 text-primary-700 px-2 py-0.5 rounded"
                        >
                          {pref}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {customer.notes && (
                  <div>
                    <p className="text-sm font-medium">Notes</p>
                    <p className="text-sm text-neutral-600">{customer.notes}</p>
                  </div>
                )}
              </div>
            )}
            <div className="mt-4 pt-4 border-t border-neutral-200">
              <button className="w-full px-3 py-1.5 bg-primary-600 text-white rounded-md text-sm flex items-center justify-center hover:bg-primary-700">
                <User className="h-4 w-4 mr-1" />
                View Full Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationDetail;