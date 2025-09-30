import React from 'react';
import { Clock, Bell, CreditCard, Globe, Mail, Phone, Shield, Users } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="space-y-6 fade-in">
      <h2 className="text-xl font-semibold text-neutral-800">Settings</h2>
      
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="border-b border-neutral-200">
          <nav className="flex -mb-px overflow-x-auto">
            <button className="whitespace-nowrap py-4 px-4 border-b-2 border-primary-600 text-primary-600 font-medium text-sm">
              General
            </button>
            <button className="whitespace-nowrap py-4 px-4 border-b-2 border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300 font-medium text-sm">
              Notifications
            </button>
            <button className="whitespace-nowrap py-4 px-4 border-b-2 border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300 font-medium text-sm">
              Payments
            </button>
            <button className="whitespace-nowrap py-4 px-4 border-b-2 border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300 font-medium text-sm">
              Integrations
            </button>
            <button className="whitespace-nowrap py-4 px-4 border-b-2 border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300 font-medium text-sm">
              Users
            </button>
          </nav>
        </div>
        
        <div className="p-6">
          <div className="max-w-3xl mx-auto space-y-8">
            <div>
              <h3 className="text-lg font-medium text-neutral-800 mb-4">Restaurant Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-700">
                    Restaurant Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="mt-1 block w-full border border-neutral-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    defaultValue="Le Gourmet"
                  />
                </div>
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-neutral-700">
                    Address
                  </label>
                  <input
                    type="text"
                    id="address"
                    className="mt-1 block w-full border border-neutral-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    defaultValue="123 Rue de la Paix, 75001 Paris"
                  />
                </div>
              </div>
            </div>
            
            <div className="border-t border-neutral-200 pt-6">
              <h3 className="text-lg font-medium text-neutral-800 mb-4">Reservation Settings</h3>
              <div className="space-y-6">
                <div>
                  <label htmlFor="slots" className="block text-sm font-medium text-neutral-700">
                    Time Slots
                  </label>
                  <div className="mt-1 flex items-center">
                    <select
                      id="slots"
                      className="block w-full border border-neutral-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    >
                      <option>15 minutes</option>
                      <option selected>30 minutes</option>
                      <option>1 hour</option>
                    </select>
                    <div className="ml-2">
                      <Clock className="h-5 w-5 text-neutral-400" />
                    </div>
                  </div>
                  <p className="mt-1 text-sm text-neutral-500">
                    Time interval between available reservation slots
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="advance" className="block text-sm font-medium text-neutral-700">
                      Advance Reservation
                    </label>
                    <span className="text-sm text-neutral-500">Up to 30 days</span>
                  </div>
                  <input
                    type="range"
                    id="advance"
                    min="1"
                    max="90"
                    defaultValue="30"
                    className="mt-2 w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <p className="mt-1 text-sm text-neutral-500">
                    How far in advance customers can make reservations
                  </p>
                </div>
                
                <div className="flex items-start">
                  <div className="h-5 flex items-center">
                    <input
                      id="auto-confirm"
                      type="checkbox"
                      className="focus:ring-primary-500 h-4 w-4 text-primary-600 border-neutral-300 rounded"
                      defaultChecked
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="auto-confirm" className="font-medium text-neutral-700">
                      Auto-confirm reservations
                    </label>
                    <p className="text-neutral-500">
                      Automatically confirm reservations when booked through the website
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-neutral-200 pt-6">
              <h3 className="text-lg font-medium text-neutral-800 mb-4">Business Hours</h3>
              <div className="space-y-3">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-neutral-100">
                    <div className="w-1/4">
                      <span className="text-sm font-medium">{day}</span>
                    </div>
                    <div className="flex-1 flex items-center space-x-2">
                      <div className="flex-1">
                        <select className="block w-full border border-neutral-300 rounded-md shadow-sm py-1.5 px-3 focus:ring-primary-500 focus:border-primary-500 sm:text-sm">
                          <option>Closed</option>
                          <option selected={index < 5}>12:00</option>
                          <option>12:30</option>
                          {/* More options */}
                        </select>
                      </div>
                      <span className="text-neutral-500">to</span>
                      <div className="flex-1">
                        <select className="block w-full border border-neutral-300 rounded-md shadow-sm py-1.5 px-3 focus:ring-primary-500 focus:border-primary-500 sm:text-sm">
                          <option>Closed</option>
                          <option selected={index < 5}>22:00</option>
                          <option>22:30</option>
                          {/* More options */}
                        </select>
                      </div>
                    </div>
                    <div className="ml-2 flex items-center">
                      <input
                        type="checkbox"
                        className="focus:ring-primary-500 h-4 w-4 text-primary-600 border-neutral-300 rounded"
                        defaultChecked={index < 6}
                      />
                      <span className="ml-2 text-sm text-neutral-500">Open</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="border-t border-neutral-200 pt-6">
              <h3 className="text-lg font-medium text-neutral-800 mb-4">Quick Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-neutral-200 rounded-lg p-4 hover:border-primary-300 hover:bg-primary-50 transition-colors cursor-pointer">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 p-2 bg-primary-100 rounded-md">
                      <Bell className="h-5 w-5 text-primary-600" />
                    </div>
                    <div className="ml-3">
                      <h4 className="text-sm font-medium text-neutral-900">Notification Templates</h4>
                      <p className="mt-1 text-xs text-neutral-500">
                        Customize email and SMS notifications for reservations
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="border border-neutral-200 rounded-lg p-4 hover:border-primary-300 hover:bg-primary-50 transition-colors cursor-pointer">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 p-2 bg-primary-100 rounded-md">
                      <CreditCard className="h-5 w-5 text-primary-600" />
                    </div>
                    <div className="ml-3">
                      <h4 className="text-sm font-medium text-neutral-900">Payment Settings</h4>
                      <p className="mt-1 text-xs text-neutral-500">
                        Configure deposit and payment options
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="border border-neutral-200 rounded-lg p-4 hover:border-primary-300 hover:bg-primary-50 transition-colors cursor-pointer">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 p-2 bg-primary-100 rounded-md">
                      <Globe className="h-5 w-5 text-primary-600" />
                    </div>
                    <div className="ml-3">
                      <h4 className="text-sm font-medium text-neutral-900">Booking Widget</h4>
                      <p className="mt-1 text-xs text-neutral-500">
                        Customize and get embed code for your website
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="border border-neutral-200 rounded-lg p-4 hover:border-primary-300 hover:bg-primary-50 transition-colors cursor-pointer">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 p-2 bg-primary-100 rounded-md">
                      <Users className="h-5 w-5 text-primary-600" />
                    </div>
                    <div className="ml-3">
                      <h4 className="text-sm font-medium text-neutral-900">Staff & Permissions</h4>
                      <p className="mt-1 text-xs text-neutral-500">
                        Manage staff accounts and access levels
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="border border-neutral-200 rounded-lg p-4 hover:border-primary-300 hover:bg-primary-50 transition-colors cursor-pointer">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 p-2 bg-primary-100 rounded-md">
                      <Phone className="h-5 w-5 text-primary-600" />
                    </div>
                    <div className="ml-3">
                      <h4 className="text-sm font-medium text-neutral-900">Integrations</h4>
                      <p className="mt-1 text-xs text-neutral-500">
                        Connect with Google, Instagram, and more
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="border border-neutral-200 rounded-lg p-4 hover:border-primary-300 hover:bg-primary-50 transition-colors cursor-pointer">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 p-2 bg-primary-100 rounded-md">
                      <Mail className="h-5 w-5 text-primary-600" />
                    </div>
                    <div className="ml-3">
                      <h4 className="text-sm font-medium text-neutral-900">Email Marketing</h4>
                      <p className="mt-1 text-xs text-neutral-500">
                        Set up automated campaigns and newsletters
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-neutral-200 pt-6 flex justify-end">
              <button type="button" className="bg-white py-2 px-4 border border-neutral-300 rounded-md shadow-sm text-sm font-medium text-neutral-700 hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 mr-3">
                Cancel
              </button>
              <button type="submit" className="bg-primary-600 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;