import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tenantService, propertyService } from '../../utils/localStorage';
import { Tenant } from '../../types';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import TenantForm from './TenantForm';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const TenantsList: React.FC = () => {
  const navigate = useNavigate();
  const [tenants, setTenants] = useState<Tenant[]>(tenantService.getAll());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTenant, setEditingTenant] = useState<Tenant | null>(null);
  
  const handleAddTenant = () => {
    setEditingTenant(null);
    setIsModalOpen(true);
  };
  
  const handleEditTenant = (tenant: Tenant) => {
    setEditingTenant(tenant);
    setIsModalOpen(true);
  };
  
  const handleDeleteTenant = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce locataire ?')) {
      const success = tenantService.delete(id);
      if (success) {
        // Also update any properties that had this tenant
        const properties = propertyService.getAll();
        for (const property of properties) {
          if (property.tenantId === id) {
            propertyService.update({ ...property, tenantId: null });
          }
        }
        
        setTenants(tenantService.getAll());
        toast.success('Locataire supprimé avec succès');
      } else {
        toast.error('Erreur lors de la suppression du locataire');
      }
    }
  };
  
  const handleSaveTenant = (tenant: Tenant) => {
    if (editingTenant) {
      const updated = tenantService.update(tenant);
      if (updated) {
        toast.success('Locataire mis à jour avec succès');
      } else {
        toast.error('Erreur lors de la mise à jour du locataire');
      }
    } else {
      tenantService.add(tenant);
      toast.success('Locataire ajouté avec succès');
    }
    
    setTenants(tenantService.getAll());
    setIsModalOpen(false);
  };
  
  const handleRowClick = (tenant: Tenant) => {
    navigate(`/tenants/${tenant.id}`);
  };
  
  const columns = [
    { 
      header: 'Nom', 
      accessor: (tenant: Tenant) => `${tenant.firstName} ${tenant.lastName}` 
    },
    { header: 'Téléphone', accessor: 'phone' },
    { header: 'Email', accessor: 'email' },
    { 
      header: 'Logement', 
      accessor: (tenant: Tenant) => {
        const property = propertyService.getByTenantId(tenant.id);
        return property ? property.name : 'Non assigné';
      } 
    },
    {
      header: 'Actions',
      accessor: (tenant: Tenant) => (
        <div className="flex space-x-2\" onClick={(e) => e.stopPropagation()}>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleEditTenant(tenant)}
          >
            <Pencil size={16} className="mr-1" /> Modifier
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => handleDeleteTenant(tenant.id)}
          >
            <Trash2 size={16} className="mr-1" /> Supprimer
          </Button>
        </div>
      ),
    },
  ];
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Liste des locataires</h2>
        <Button onClick={handleAddTenant}>
          <Plus size={20} className="mr-2" /> Ajouter un locataire
        </Button>
      </div>
      
      <Card>
        <Table
          columns={columns}
          data={tenants}
          keyExtractor={(item) => item.id}
          onRowClick={handleRowClick}
          emptyMessage="Aucun locataire trouvé"
        />
      </Card>
      
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6">
            <h3 className="text-xl font-bold mb-4">
              {editingTenant ? 'Modifier le locataire' : 'Ajouter un locataire'}
            </h3>
            <TenantForm
              tenant={editingTenant}
              onSave={handleSaveTenant}
              onCancel={() => setIsModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default TenantsList;