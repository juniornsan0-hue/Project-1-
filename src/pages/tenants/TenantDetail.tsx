import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  tenantService, 
  propertyService,
  rentPaymentService 
} from '../../utils/localStorage';
import { Tenant, Property, RentPayment } from '../../types';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { ArrowLeft, Pencil, User, Phone, Mail, MapPin, Calendar, Home, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import TenantForm from './TenantForm';

const TenantDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [property, setProperty] = useState<Property | null>(null);
  const [rentPayments, setRentPayments] = useState<RentPayment[]>([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  useEffect(() => {
    if (id) {
      const foundTenant = tenantService.getById(id);
      setTenant(foundTenant || null);
      
      if (foundTenant) {
        const tenantProperty = propertyService.getByTenantId(foundTenant.id);
        setProperty(tenantProperty || null);
        
        if (tenantProperty) {
          setRentPayments(rentPaymentService.getByPropertyId(tenantProperty.id));
        }
      }
    }
  }, [id]);
  
  if (!tenant) {
    return (
      <div className="text-center py-10">
        <p className="text-lg text-gray-600">Locataire introuvable</p>
        <Button 
          variant="primary" 
          className="mt-4"
          onClick={() => navigate('/tenants')}
        >
          <ArrowLeft size={16} className="mr-2" />
          Retour à la liste
        </Button>
      </div>
    );
  }
  
  const handleSaveTenant = (updatedTenant: Tenant) => {
    const updated = tenantService.update(updatedTenant);
    if (updated) {
      setTenant(updated);
      toast.success('Locataire mis à jour avec succès');
    } else {
      toast.error('Erreur lors de la mise à jour du locataire');
    }
    setIsEditModalOpen(false);
  };
  
  // Calculate financial info
  const totalDue = rentPayments
    .filter(payment => payment.status === 'unpaid')
    .reduce((sum, payment) => sum + payment.rentAmount + payment.expenseAmount, 0);
  
  const totalPaid = rentPayments
    .filter(payment => payment.status === 'paid')
    .reduce((sum, payment) => sum + payment.rentAmount + payment.expenseAmount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Button 
            variant="secondary" 
            onClick={() => navigate('/tenants')}
            className="mr-4"
          >
            <ArrowLeft size={16} className="mr-1" />
            Retour
          </Button>
          <h2 className="text-2xl font-bold text-gray-800">
            {tenant.firstName} {tenant.lastName}
          </h2>
        </div>
        <Button onClick={() => setIsEditModalOpen(true)}>
          <Pencil size={16} className="mr-2" /> Modifier
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card title="Informations personnelles">
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-full text-blue-600 mr-3">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Nom complet</p>
                  <p className="font-medium">{tenant.firstName} {tenant.lastName}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-full text-blue-600 mr-3">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Téléphone</p>
                  <p className="font-medium">{tenant.phone}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-full text-blue-600 mr-3">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{tenant.email}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-full text-blue-600 mr-3">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Date de naissance</p>
                  <p className="font-medium">
                    {format(new Date(tenant.birthDate), 'dd MMMM yyyy', { locale: fr })}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-full text-blue-600 mr-3">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Adresse</p>
                  <p className="font-medium">{tenant.address}</p>
                </div>
              </div>
            </div>
            
            {tenant.notes && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-2">Notes</p>
                <p>{tenant.notes}</p>
              </div>
            )}
          </Card>
          
          <Card title="Documents" className="mt-6">
            {tenant.documents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tenant.documents.map(doc => (
                  <div key={doc.id} className="border rounded-lg p-3 flex items-center">
                    <div className="p-2 bg-gray-100 rounded-full mr-3">
                      <FileText size={20} className="text-gray-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{doc.name}</p>
                      <p className="text-xs text-gray-500">{doc.type}</p>
                    </div>
                    <Button variant="secondary" size="sm">
                      Voir
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-gray-500">Aucun document</p>
                <Button variant="secondary" size="sm" className="mt-2">
                  Ajouter un document
                </Button>
              </div>
            )}
          </Card>
        </div>
        
        <div className="space-y-6">
          <Card title="Logement">
            {property ? (
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-full text-blue-600 mr-3">
                    <Home size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Nom</p>
                    <p className="font-medium">{property.name}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Étage</p>
                    <p className="font-medium">{property.floor}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Surface</p>
                    <p className="font-medium">{property.area} m²</p>
                  </div>
                </div>
                
                <Button 
                  variant="secondary" 
                  size="sm"
                  onClick={() => navigate(`/properties/${property.id}`)}
                >
                  Voir le logement
                </Button>
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-gray-500">Aucun logement assigné</p>
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => navigate('/properties')}
                >
                  Assigner un logement
                </Button>
              </div>
            )}
          </Card>
          
          <Card title="Finances">
            <div className="space-y-4">
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="text-sm text-red-600">Montant dû</p>
                <p className="text-2xl font-bold text-red-700">{totalDue} €</p>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-green-600">Montant payé (total)</p>
                <p className="text-2xl font-bold text-green-700">{totalPaid} €</p>
              </div>
              
              {property && (
                <Button 
                  variant="primary" 
                  fullWidth
                  onClick={() => navigate('/rents')}
                >
                  Gérer les loyers
                </Button>
              )}
            </div>
          </Card>
        </div>
      </div>
      
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6">
            <h3 className="text-xl font-bold mb-4">Modifier le locataire</h3>
            <TenantForm
              tenant={tenant}
              onSave={handleSaveTenant}
              onCancel={() => setIsEditModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default TenantDetail;