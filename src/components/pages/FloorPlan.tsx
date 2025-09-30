import React, { useState } from 'react';
import { useReservations } from '../../context/ReservationContext';
import { Table as TableType } from '../../types';
import { Edit, Move, Plus, Users } from 'lucide-react';

const FloorPlan: React.FC = () => {
  const { tables } = useReservations();
  const [activeSection, setActiveSection] = useState('all');
  const [editMode, setEditMode] = useState(false);

  const sections = ['all', 'main', 'terrace', 'bar', 'private'];
  
  const filteredTables = activeSection === 'all' 
    ? tables 
    : tables.filter(table => table.section === activeSection);

  const getTableColor = (status: TableType['status']) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 border-green-300';
      case 'reserved':
        return 'bg-blue-100 border-blue-300';
      case 'occupied':
        return 'bg-red-100 border-red-300';
      default:
        return 'bg-neutral-100 border-neutral-300';
    }
  };

  const getTableShape = (shape: TableType['shape']) => {
    switch (shape) {
      case 'circle':
        return 'rounded-full';
      case 'square':
        return 'rounded-md';
      case 'rectangle':
        return 'rounded-md';
      default:
        return 'rounded-md';
    }
  };

  return (
    <div className="space-y-6 fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold text-neutral-800">Floor Plan</h2>
          <p className="text-sm text-neutral-500">Manage and organize your restaurant tables</p>
        </div>
        
        <div className="flex space-x-2">
          <button 
            onClick={() => setEditMode(!editMode)}
            className={`px-3 py-1.5 rounded-md text-sm flex items-center ${
              editMode 
                ? 'bg-primary-100 text-primary-800' 
                : 'bg-white border border-neutral-300 text-neutral-700 hover:bg-neutral-50'
            }`}
          >
            <Edit className="h-4 w-4 mr-1" />
            Edit Mode
          </button>
          <button className="px-3 py-1.5 bg-primary-600 text-white rounded-md text-sm flex items-center hover:bg-primary-700">
            <Plus className="h-4 w-4 mr-1" />
            Add Table
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="border-b border-neutral-200">
          <nav className="flex -mb-px overflow-x-auto">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className={`whitespace-nowrap py-3 px-4 border-b-2 font-medium text-sm capitalize ${
                  activeSection === section
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300'
                }`}
              >
                {section}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="p-6">
          <div className="relative w-full h-[500px] border border-dashed border-neutral-300 rounded-lg bg-neutral-50 overflow-auto">
            {/* This would be a drag-and-drop canvas in a real implementation */}
            <div className="absolute inset-0 p-4">
              {filteredTables.map((table) => (
                <div
                  key={table.id}
                  className={`absolute cursor-pointer border-2 ${getTableColor(table.status)} ${getTableShape(table.shape)} flex flex-col items-center justify-center transition-all ${editMode ? 'shadow-md' : ''}`}
                  style={{
                    left: `${table.positionX}px`,
                    top: `${table.positionY}px`,
                    width: `${table.width}px`,
                    height: `${table.height}px`,
                  }}
                >
                  {editMode && (
                    <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary-600 rounded-full border border-white"></div>
                  )}
                  <span className="font-medium text-sm">{table.name}</span>
                  <div className="flex items-center mt-1">
                    <Users className="h-3 w-3 mr-1" />
                    <span className="text-xs">{table.capacity}</span>
                  </div>
                </div>
              ))}
              
              {editMode && (
                <div className="absolute bottom-4 right-4 bg-white rounded-full shadow-lg p-3">
                  <Move className="h-5 w-5 text-primary-600" />
                </div>
              )}
            </div>
          </div>
          
          <div className="mt-4 flex flex-wrap gap-2">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-green-100 border border-green-300 rounded-sm mr-1"></div>
              <span className="text-xs text-neutral-600">Available</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-100 border border-blue-300 rounded-sm mr-1"></div>
              <span className="text-xs text-neutral-600">Reserved</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-red-100 border border-red-300 rounded-sm mr-1"></div>
              <span className="text-xs text-neutral-600">Occupied</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloorPlan;