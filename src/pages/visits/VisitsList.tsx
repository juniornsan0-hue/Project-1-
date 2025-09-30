import React, { useState } from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { visitService, propertyService } from '../../utils/localStorage';
import { Visit } from '../../types';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Table from '../../components/ui/Table';
import VisitForm from './VisitForm';
import { Plus, Pencil, Trash2, CheckCircle, X, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

const VisitsList: React.FC = () => {
  const [visits, setVisits] = useState<Visit[]>(visitService.getAll());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVisit, setEditingVisit] = useState<Visit | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  
  const handleAddVisit = () => {
    setEditingVisit(null);
    setIsModalOpen(true);
  };
  
  const handleEditVisit = (visit: Visit) => {
    setEditingVisit(visit);
    setIsModalOpen(true);
  };
  
  const handleDeleteVisit = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette visite ?')) {
      const success = visitService.delete(id);
      if (success) {
        setVisits(visitService.getAll());
        toast.success('Visite supprimée avec succès');
      } else {
        toast.error('Erreur lors de la suppression de la visite');
      }
    }
  };
  
  const handleSaveVisit = (visit: Visit) => {
    if (editingVisit) {
      const updated = visitService.update(visit);
      if (updated) {
        toast.success('Visite mise à jour avec succès');
      } else {
        toast.error('Erreur lors de la mise à jour de la visite');
      }
    } else {
      visitService.add(visit);
      toast.success('Visite ajoutée avec succès');
    }
    
    setVisits(visitService.getAll());
    setIsModalOpen(false);
  };
  
  const handleMarkAsCompleted = (visit: Visit) => {
    const updated = visitService.update({
      ...visit,
      status: 'completed'
    });
    
    if (updated) {
      setVisits(visitService.getAll());
      toast.success('Visite marquée comme terminée');
    } else {
      toast.error('Erreur lors de la mise à jour de la visite');
    }
  };
  
  const handleMarkAsCancelled = (visit: Visit) => {
    const updated = visitService.update({
      ...visit,
      status: 'cancelled'
    });
    
    if (updated) {
      setVisits(visitService.getAll());
      toast.success('Visite marquée comme annulée');
    } else {
      toast.error('Erreur lors de la mise à jour de la visite');
    }
  };
  
  // Filter visits by status
  const filteredVisits = visits.filter(visit => {
    if (filterStatus === 'all') return true;
    return visit.status === filterStatus;
  });
  
  const columns = [
    { 
      header: 'Logement', 
      accessor: (visit: Visit) => {
        const property = propertyService.getById(visit.propertyId);
        return property ? property.name :   'Inconnu';
      } 
    },
    { header: 'Visiteur', accessor: 'visitorName' },
    { header: 'Téléphone', accessor: 'visitorPhone' },
    { 
      header: 'Date et heure', 
      accessor: (visit: Visit) => {
        const date = new Date(`${visit.date}T${visit.time}`);
        return format(date, 'dd/MM/yyyy HH:mm', { locale: fr });
      } 
    },
    { 
      header: 'Statut', 
      accessor: (visit: Visit) => {
        const statusStyles = {
          scheduled: 'bg-blue-100 text-blue-800',
          completed: 'bg-green-100 text-green-800',
          cancelled: 'bg-red-100 text-red-800'
        };
        const statusText = {
          scheduled: 'Planifiée',
          completed: 'Terminée',
          cancelled: 'Annulée'
        };
        
        return (
          <span className={`px-2 py-1 rounded-full text-xs ${statusStyles[visit.status]}`}>
            {statusText[visit.status]}
          </span>
        );
      }
    },
    {
      header: 'Actions',
      accessor: (visit: Visit) => (
        <div className="flex space-x-2">
          {visit.status === 'scheduled' && (
            <>
              <Button
                variant="success"
                size="sm"
                onClick={() => handleMarkAsCompleted(visit)}
              >
                <CheckCircle size={16} className="mr-1" /> Terminée
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleMarkAsCancelled(visit)}
              >
                <X size={16} className="mr-1" /> Annuler
              </Button>
            </>
          )}
          
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleEditVisit(visit)}
          >
            <Pencil size={16} className="mr-1" /> Modifier
          </Button>
          
          <Button
            variant="danger"
            size="sm"
            onClick={() => handleDeleteVisit(visit.id)}
          >
            <Trash2 size={16} /> 
          </Button>
        </div>
      ),
    },
  ];
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Visites</h2>
        <Button onClick={handleAddVisit}>
          <Calendar size={20} className="mr-2" /> Planifier une visite
        </Button>
      </div>
      
      <Card>
        <div className="mb-6">
          <label htmlFor="statusFilter" className="block text-sm font-medium text-gray-700 mb-1">
            Filtrer par statut
          </label>
          <select
            id="statusFilter"
            className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">Tous les statuts</option>
            <option value="scheduled">Planifiées</option>
            <option value="completed">Terminées</option>
            <option value="cancelled">Annulées</option>
          </select>
        </div>
        
        <Table
          columns={columns}
          data={filteredVisits}
          keyExtractor={(item) => item.id}
          emptyMessage="Aucune visite trouvée"
        />
      </Card>
      
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6">
            <h3 className="text-xl font-bold mb-4">
              {editingVisit ? 'Modifier la visite' : 'Planifier une visite'}
            </h3>
            <VisitForm
              visit={editingVisit}
              onSave={handleSaveVisit}
              onCancel={() => setIsModalOpen(false)}
              properties={propertyService.getAll()}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default VisitsList;