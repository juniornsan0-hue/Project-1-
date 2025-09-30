import React, { useState } from 'react';
import { useReservations } from '../../context/ReservationContext';
import { Search, Filter, Plus, Check, Star, X } from 'lucide-react';

const Customers: React.FC = () => {
  const { customers } = useReservations();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = searchTerm
    ? customers.filter(customer => 
        `${customer.firstName} ${customer.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phone.includes(searchTerm)
      )
    : customers;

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
            placeholder="Search customers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 border border-neutral-300 rounded-md hover:bg-neutral-50">
            <Filter className="h-5 w-5 text-neutral-500" />
          </button>
          <button className="px-3 py-1.5 bg-primary-600 text-white rounded-md text-sm flex items-center hover:bg-primary-700">
            <Plus className="h-4 w-4 mr-1" />
            Add Customer
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200">
            <thead className="bg-neutral-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Customer
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Contact
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Visits
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Last Visit
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  No-Shows
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-200">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-neutral-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-primary-100 text-primary-800 rounded-full flex items-center justify-center">
                        <span className="font-medium">{customer.firstName.charAt(0)}{customer.lastName.charAt(0)}</span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-neutral-900">
                          {customer.firstName} {customer.lastName}
                        </div>
                        {customer.preferences && customer.preferences.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {customer.preferences.map((pref, index) => (
                              index < 2 && (
                                <span 
                                  key={index}
                                  className="text-xs bg-primary-50 text-primary-700 px-2 py-0.5 rounded"
                                >
                                  {pref}
                                </span>
                              )
                            ))}
                            {customer.preferences.length > 2 && (
                              <span className="text-xs text-neutral-500">+{customer.preferences.length - 2} more</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-neutral-900">{customer.email}</div>
                    <div className="text-sm text-neutral-500">{customer.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-neutral-900">{customer.visits}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-neutral-900">{customer.lastVisit || 'Never'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-neutral-900">{customer.noShows}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {customer.visits > 5 ? (
                      <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-success-500">
                        <Star className="h-3 w-3 mr-1" /> VIP
                      </span>
                    ) : customer.noShows > 1 ? (
                      <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-error-500">
                        <X className="h-3 w-3 mr-1" /> At Risk
                      </span>
                    ) : (
                      <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-primary-600">
                        <Check className="h-3 w-3 mr-1" /> Regular
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <a href="#" className="text-primary-600 hover:text-primary-800">
                      View
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Customers;