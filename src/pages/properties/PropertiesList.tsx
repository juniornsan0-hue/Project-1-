import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertyService, tenantService } from '../../utils/localStorage';
import { Property } from '../../types';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PropertyForm from './PropertyForm';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const PropertiesList: React.FC = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>(propertyService.getAll());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  
  const handleAddProperty = () => {
    setEditingProperty(null);
    setIsModalOpen(true);
  };
  
  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
    setIsModalOpen(true);
  };
  
  const handleDeleteProperty = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce logement ?')) {
      const success = propertyService.delete(id);
      if (success) {
        setProperties(propertyService.getAll());
        toast.success('Logement supprimé avec succès');
      } else {
        toast.error('Erreur lors de la suppression du logement');
      }
    }
  };
  
  const handleSaveProperty = (property: Property) => {
    if (editingProperty) {
      const updated = propertyService.update(property);
      if (updated) {
        toast.success('Logement mis à jour avec succès');
      } else {
        toast.error('Erreur lors de la mise à jour du logement');
      }
    } else {
      propertyService.add(property);
      toast.success('Logement ajouté avec succès');
    }
    
    setProperties(propertyService.getAll());
    setIsModalOpen(false);
  };
  
  const handleRowClick = (property: Property) => {
    navigate(`/properties/${property.id}`);
  };
  
  const columns = [
    { header: 'Nom', accessor: 'name' },
    { header: 'Étage', accessor: 'floor' },
    { header: 'Surface', accessor: (property: Property) => `${property.area} m²` },
    { 
      header: 'Locataire', 
      accessor: (property: Property) => {
        if (!property.tenantId) return 'Non assigné';
        const tenant = tenantService.getById(property.tenantId);
        return tenant ? `${tenant.firstName} ${tenant.lastName}` : 'Inconnu';
      } 
    },
    {
      header: 'Actions',
      accessor: (property: Property) => (
        <div className="flex space-x-2\" onClick={(e) => e.stopPropagation()}>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleEditProperty(property)}
          >
            <Pencil size={16} className="mr-1" /> Modifier
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => handleDeleteProperty(property.id)}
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
        <h2 className="text-2xl font-bold text-gray-800">Liste des logements</h2>
        <Button onClick={handleAddProperty}>
          <Plus size={20} className="mr-2" /> Ajouter un logement
        </Button>
      </div>
      
      <Card>
        <Table
          columns={columns}
          data={properties}
          keyExtractor={(item) => item.id}
          onRowClick={handleRowClick}
          emptyMessage="Aucun logement trouvé"
        />
      </Card>
      
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6">
            <h3 className="text-xl font-bold mb-4">
              {editingProperty ? 'Modifier le logement' : 'Ajouter un logement'}
            </h3>
            <PropertyForm
              property={editingProperty}
              onSave={handleSaveProperty}
              onCancel={() => setIsModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertiesList;