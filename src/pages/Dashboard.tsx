import React, { useMemo, useState } from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import Card from '../components/ui/Card';
import { 
  propertyService, 
  tenantService, 
  rentPaymentService, 
  taskService 
} from '../utils/localStorage';
import { Property, Tenant, RentPayment, Task } from '../types';
import { EuroIcon, BarChart3, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartData
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard: React.FC = () => {
  // Get data from localStorage
  const properties: Property[] = propertyService.getAll();
  const tenants: Tenant[] = tenantService.getAll();
  const rentPayments: RentPayment[] = rentPaymentService.getAll();
  const upcomingTasks: Task[] = taskService.getUpcomingTasks();
  
  // Calculate statistics
  const stats = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyRents = rentPayments.filter(
      payment => payment.month === currentMonth && payment.year === currentYear
    );
    
    const totalRent = monthlyRents.reduce((sum, payment) => sum + payment.rentAmount, 0);
    const paidRent = monthlyRents
      .filter(payment => payment.status === 'paid')
      .reduce((sum, payment) => sum + payment.rentAmount, 0);
    
    const unpaidRent = totalRent - paidRent;
    const occupancyRate = properties.length > 0 
      ? (properties.filter(p => p.tenantId !== null).length / properties.length) * 100 
      : 0;
    
    return {
      totalRent,
      paidRent,
      unpaidRent,
      occupancyRate,
      totalProperties: properties.length,
      occupiedProperties: properties.filter(p => p.tenantId !== null).length,
      totalTenants: tenants.length
    };
  }, [properties, tenants, rentPayments]);

  // Prepare data for rent payment history chart
  const rentHistoryData = useMemo(() => {
    const last6Months = Array.from({ length: 6 }, (_, i) => {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      return {
        month: date.getMonth(),
        year: date.getFullYear(),
        label: format(date, 'MMM yyyy', { locale: fr })
      };
    }).reverse();

    const datasets = last6Months.map(({ month, year }) => {
      const payments = rentPayments.filter(p => p.month === month && p.year === year);
      const paid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.rentAmount, 0);
      const unpaid = payments.filter(p => p.status === 'unpaid').reduce((sum, p) => sum + p.rentAmount, 0);
      return { paid, unpaid };
    });

    return {
      labels: last6Months.map(m => m.label),
      datasets: [
        {
          label: 'Loyers payés',
          data: datasets.map(d => d.paid),
          borderColor: '#22c55e',
          backgroundColor: '#22c55e20',
          fill: true,
        },
        {
          label: 'Loyers impayés',
          data: datasets.map(d => d.unpaid),
          borderColor: '#ef4444',
          backgroundColor: '#ef444420',
          fill: true,
        }
      ]
    };
  }, [rentPayments]);

  // Prepare data for property occupancy chart
  const occupancyData: ChartData<'bar'> = {
    labels: ['RDC', '1er', '2e', '3e'],
    datasets: [
      {
        label: 'Occupés',
        data: ['RDC', '1er', '2e', '3e'].map(floor => 
          properties.filter(p => p.floor === floor && p.tenantId !== null).length
        ),
        backgroundColor: '#3b82f6',
      },
      {
        label: 'Vacants',
        data: ['RDC', '1er', '2e', '3e'].map(floor => 
          properties.filter(p => p.floor === floor && p.tenantId === null).length
        ),
        backgroundColor: '#94a3b8',
      }
    ]
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex items-center">
            <div className="p-3 bg-blue-700 rounded-lg">
              <EuroIcon size={24} />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium">Loyers perçus</h3>
              <p className="text-2xl font-bold">{stats.paidRent} €</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
          <div className="flex items-center">
            <div className="p-3 bg-red-700 rounded-lg">
              <AlertCircle size={24} />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium">Loyers impayés</h3>
              <p className="text-2xl font-bold">{stats.unpaidRent} €</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center">
            <div className="p-3 bg-green-700 rounded-lg">
              <CheckCircle2 size={24} />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium">Taux d'occupation</h3>
              <p className="text-2xl font-bold">{stats.occupancyRate.toFixed(0)}%</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center">
            <div className="p-3 bg-purple-700 rounded-lg">
              <BarChart3 size={24} />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium">Logements</h3>
              <p className="text-2xl font-bold">{stats.occupiedProperties}/{stats.totalProperties}</p>
            </div>
          </div>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Historique des loyers">
          <div className="h-80">
            <Line
              data={rentHistoryData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom'
                  }
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: {
                      callback: (value) => `${value} €`
                    }
                  }
                }
              }}
            />
          </div>
        </Card>

        <Card title="Occupation par étage">
          <div className="h-80">
            <Bar
              data={occupancyData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom'
                  }
                },
                scales: {
                  x: {
                    stacked: true
                  },
                  y: {
                    stacked: true,
                    beginAtZero: true
                  }
                }
              }}
            />
          </div>
        </Card>

        <Card title="Prochaines tâches">
          <div className="space-y-4">
            {upcomingTasks.length === 0 ? (
              <p className="text-gray-500">Aucune tâche prochaine</p>
            ) : (
              upcomingTasks.map(task => {
                const property = propertyService.getById(task.propertyId);
                const statusColor = {
                  todo: 'bg-amber-100 text-amber-800',
                  inProgress: 'bg-blue-100 text-blue-800',
                  completed: 'bg-green-100 text-green-800'
                };
                
                return (
                  <div key={task.id} className="flex items-center p-3 border rounded-lg hover:bg-gray-50">
                    <div className="flex-1">
                      <p className="font-medium">{task.description}</p>
                      <p className="text-sm text-gray-600">
                        {property ? `${property.name}` : 'Logement inconnu'} | 
                        Échéance : {format(new Date(task.dueDate), 'dd MMMM yyyy', { locale: fr })}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor[task.status]}`}>
                      {task.status === 'todo' ? 'À faire' : 
                       task.status === 'inProgress' ? 'En cours' : 'Terminé'}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </Card>
        
        <Card title="Locataires actifs">
          <div className="space-y-4">
            {tenants.length === 0 ? (
              <p className="text-gray-500">Aucun locataire</p>
            ) : (
              tenants.map(tenant => {
                const property = propertyService.getByTenantId(tenant.id);
                
                return (
                  <div key={tenant.id} className="flex items-center p-3 border rounded-lg hover:bg-gray-50">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-gray-600 font-medium">
                        {tenant.firstName[0]}{tenant.lastName[0]}
                      </span>
                    </div>
                    <div className="ml-4 flex-1">
                      <p className="font-medium">{tenant.firstName} {tenant.lastName}</p>
                      <p className="text-sm text-gray-600">
                        {property ? property.name : 'Aucun logement'} | {tenant.phone}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;