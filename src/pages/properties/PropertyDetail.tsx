import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  propertyService, 
  tenantService, 
  rentPaymentService,
  taskService 
} from '../../utils/localStorage';
import { Property, Task, RentPayment } from '../../types';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Table from '../../components/ui/Table';
import PropertyForm from './PropertyForm';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { ArrowLeft, Pencil, HomeIcon, User, AreaChart, CalendarIcon, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [property, setProperty] = useState<Property | null>(null);
  const [tenant, setTenant] = useState(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [rentPayments, setRentPayments] = useState<RentPayment[]>([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  useEffect(() => {
    if (id) {
      const foundProperty = propertyService.getById(id);
      setProperty(foundProperty || null);
      
      if (foundProperty?.tenantId) {
        setTenant(tenantService.getById(foundProperty.tenantId));
      }
      
      setTasks(taskService.getByPropertyId(id));
      setRentPayments(rentPaymentService.getByPropertyId(id));
    }
  }, [id]);
  
  if (!property) {
    return (
      <div className="text-center py-10">
        <p className="text-lg text-gray-600">Logement introuvable</p>
        <Button 
          variant="primary" 
          className="mt-4"
          onClick={() => navigate('/properties')}
        >
          <ArrowLeft size={16} className="mr-2" />
          Retour à la liste
        </Button>
      </div>
    );
  }
  
  const handleSaveProperty = (updatedProperty: Property) => {
    const updated = propertyService.update(updatedProperty);
    if (updated) {
      setProperty(updated);
      if (updated.tenantId) {
        setTenant(tenantService.getById(updated.tenantId));
      } else {
        setTenant(null);
      }
      toast.success('Logement mis à jour avec succès');
    } else {
      toast.error('Erreur lors de la mise à jour du logement');
    }
    setIsEditModalOpen(false);
  };
  
  const taskColumns = [
    { header: 'Description', accessor: 'description' },
    { 
      header: 'Date prévue', 
      accessor: (task: Task) => format(new Date(task.dueDate), 'dd/MM/yyyy', { locale: fr }) 
    },
    { 
      header: 'Statut', 
      accessor: (task: Task) => {
        const statusStyles = {
          todo: 'bg-amber-100 text-amber-800',
          inProgress: 'bg-blue-100 text-blue-800',
          completed: 'bg-green-100 text-green-800'
        };
        const statusText = {
          todo: 'À faire',
          inProgress: 'En cours',
          completed: 'Terminé'
        };
        
        return (
          <span className={`px-2 py-1 rounded-full text-xs ${statusStyles[task.status]}`}>
            {statusText[task.status]}
          </span>
        );
      }
    }
  ];
  
  const rentColumns = [
    { 
      header: 'Période', 
      accessor: (payment: RentPayment) => {
        const date = new Date(payment.year, payment.month);
        return format(date, 'MMMM yyyy', { locale: fr });
      } 
    },
    { header: 'Loyer', accessor: (payment: RentPayment) => `${payment.rentAmount} €` },
    { header: 'Charges', accessor: (payment: RentPayment) => `${payment.expenseAmount} €` },
    { 
      header: 'Statut', 
      accessor: (payment: RentPayment) => {
        const statusStyle = payment.status === 'paid'
          ? 'bg-green-100 text-green-800'
          : 'bg-red-100 text-red-800';
        
        return (
          <span className={`px-2 py-1 rounded-full text-xs ${statusStyle}`}>
            {payment.status === 'paid' ? 'Payé' : 'Impayé'}
          </span>
        );
      } 
    },
    { 
      header: 'Date paiement', 
      accessor: (payment: RentPayment) => {
        return payment.paymentDate 
          ? format(new Date(payment.paymentDate), 'dd/MM/yyyy', { locale: fr })
          : '-';
      } 
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Button 
            variant="secondary" 
            onClick={() => navigate('/properties')}
            className="mr-4"
          >
            <ArrowLeft size={16} className="mr-1" />
            Retour
          </Button>
          <h2 className="text-2xl font-bold text-gray-800">{property.name}</h2>
        </div>
        <Button onClick={() => setIsEditModalOpen(true)}>
          <Pencil size={16} className="mr-2" /> Modifier
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Informations générales">
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-full text-blue-600 mr-3">
                <HomeIcon size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Nom</p>
                <p className="font-medium">{property.name}</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-full text-blue-600 mr-3">
                <CalendarIcon size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Étage</p>
                <p className="font-medium">{property.floor}</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-full text-blue-600 mr-3">
                <AreaChart size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Surface</p>
                <p className="font-medium">{property.area} m²</p>
              </div>
            </div>
            
            <div className="mt-4">
              <p className="text-sm text-gray-500">Description</p>
              <p className="mt-1">{property.description || 'Aucune description'}</p>
            </div>
          </div>
        </Card>
        
        <Card title="Locataire">
          {tenant ? (
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                  <User size={20} className="text-gray-600" />
                </div>
                <div>
                  <p className="font-medium">{tenant.firstName} {tenant.lastName}</p>
                  <p className="text-sm text-gray-500">{tenant.email}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Téléphone</p>
                  <p>{tenant.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Date de naissance</p>
                  <p>{format(new Date(tenant.birthDate), 'dd/MM/yyyy', { locale: fr })}</p>
                </div>
              </div>
              
              <Button 
                variant="secondary" 
                size="sm"
                onClick={() => navigate(`/tenants/${tenant.id}`)}
              >
                Voir la fiche complète
              </Button>
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-gray-500">Aucun locataire assigné</p>
              <Button 
                variant="secondary" 
                size="sm" 
                className="mt-2"
                onClick={() => setIsEditModalOpen(true)}
              >
                Assigner un locataire
              </Button>
            </div>
          )}
        </Card>
      </div>
      
      <Card 
        title="Tâches de maintenance" 
        footer={
          <div className="flex justify-end">
            <Button 
              variant="secondary" 
              size="sm"
              onClick={() => navigate('/tasks')}
            >
              <Plus size={16} className="mr-1" /> Ajouter une tâche
            </Button>
          </div>
        }
      >
        <Table
          columns={taskColumns}
          data={tasks}
          keyExtractor={(item) => item.id}
          emptyMessage="Aucune tâche pour ce logement"
        />
      </Card>
      
      <Card 
        title="Historique des loyers"
        footer={
          <div className="flex justify-end">
            <Button 
              variant="secondary" 
              size="sm"
              onClick={() => navigate('/rents')}
            >
              <Plus size={16} className="mr-1" /> Ajouter un paiement
            </Button>
          </div>
        }
      >
        <Table
          columns={rentColumns}
          data={rentPayments}
          keyExtractor={(item) => item.id}
          emptyMessage="Aucun historique de loyer pour ce logement"
        />
      </Card>
      
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6">
            <h3 className="text-xl font-bold mb-4">Modifier le logement</h3>
            <PropertyForm
              property={property}
              onSave={handleSaveProperty}
              onCancel={() => setIsEditModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyDetail;