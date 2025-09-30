import React, { ReactNode } from 'react';

interface StatsCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  trend: string;
  color: 'primary' | 'accent' | 'success' | 'warning' | 'error';
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, trend, color }) => {
  const getColorClass = () => {
    switch (color) {
      case 'primary': return 'bg-primary-50 text-primary-800';
      case 'accent': return 'bg-accent-50 text-accent-800';
      case 'success': return 'bg-green-50 text-success-500';
      case 'warning': return 'bg-amber-50 text-warning-500';
      case 'error': return 'bg-red-50 text-error-500';
      default: return 'bg-primary-50 text-primary-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between">
        <div>
          <h3 className="text-sm font-medium text-neutral-500">{title}</h3>
          <p className="mt-2 text-2xl font-semibold">{value}</p>
        </div>
        <div className={`rounded-full p-2 ${getColorClass()}`}>
          {icon}
        </div>
      </div>
      <p className="mt-2 text-xs text-neutral-500">{trend}</p>
    </div>
  );
};

export default StatsCard;