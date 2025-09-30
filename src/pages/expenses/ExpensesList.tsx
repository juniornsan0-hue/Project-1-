import React, { useState } from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { expenseService, propertyService } from '../../utils/localStorage';
import { Expense } from '../../types';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Table from '../../components/ui/Table';
import ExpenseForm from './ExpenseForm';
import { Plus, Pencil, Trash2, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

const ExpensesList: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>(expenseService.getAll());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  
  const handleAddExpense = () => {
    setEditingExpense(null);
    setIsModalOpen(true);
  };
  
  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setIsModalOpen(true);
  };
  
  const handleViewExpense = (expense: Expense) => {
    setSelectedExpense(expense);
    setIsDetailModalOpen(true);
  };
  
  const handleDeleteExpense = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette charge ?')) {
      const success = expenseService.delete(id);
      if (success) {
        setExpenses(expenseService.getAll());
        toast.success('Charge supprimée avec succès');
      } else {
        toast.error('Erreur lors de la suppression de la charge');
      }
    }
  };
  
  const handleSaveExpense = (expense: Expense) => {
    if (editingExpense) {
      const updated = expenseService.update(expense);
      if (updated) {
        toast.success('Charge mise à jour avec succès');
      } else {
        toast.error('Erreur lors de la mise à jour de la charge');
      }
    } else {
      expenseService.add(expense);
      toast.success('Charge ajoutée avec succès');
    }
    
    setExpenses(expenseService.getAll());
    setIsModalOpen(false);
  };
  
  const columns = [
    { header: 'Description', accessor: 'description' },
    { 
      header: 'Date', 
      accessor: (expense: Expense) => format(new Date(expense.date), 'dd/MM/yyyy', { locale: fr }) 
    },
    { 
      header: 'Montant total', 
      accessor: (expense: Expense) => `${expense.totalAmount} €` 
    },
    {
      header: 'Actions',
      accessor: (expense: Expense) => (
        <div className="flex space-x-2">
          <Button
            variant="info"
            size="sm"
            onClick={() => handleViewExpense(expense)}
          >
            <Eye size={16} className="mr-1" /> Détails
          </Button>
          
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleEditExpense(expense)}
          >
            <Pencil size={16} className="mr-1" /> Modifier
          </Button>
          
          <Button
            variant="danger"
            size="sm"
            onClick={() => handleDeleteExpense(expense.id)}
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
        <h2 className="text-2xl font-bold text-gray-800">Gestion des charges</h2>
        <Button onClick={handleAddExpense}>
          <Plus size={20} className="mr-2" /> Ajouter une charge
        </Button>
      </div>
      
      <Card>
        <Table
          columns={columns}
          data={expenses}
          keyExtractor={(item) => item.id}
          emptyMessage="Aucune charge trouvée"
        />
      </Card>
      
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6">
            <h3 className="text-xl font-bold mb-4">
              {editingExpense ? 'Modifier la charge' : 'Ajouter une charge'}
            </h3>
            <ExpenseForm
              expense={editingExpense}
              onSave={handleSaveExpense}
              onCancel={() => setIsModalOpen(false)}
              properties={propertyService.getAll()}
            />
          </div>
        </div>
      )}
      
      {isDetailModalOpen && selectedExpense && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Détails de la charge</h3>
              <button 
                className="text-gray-500 hover:text-gray-700"
                onClick={() => setIsDetailModalOpen(false)}
              >
                &times;
              </button>
            </div>
            
            <div className="mb-6">
              <p className="text-lg font-medium">{selectedExpense.description}</p>
              <p className="text-gray-600">
                Date: {format(new Date(selectedExpense.date), 'dd MMMM yyyy', { locale: fr })}
              </p>
              <p className="text-lg font-bold mt-2">
                Montant total: {selectedExpense.totalAmount} €
              </p>
            </div>
            
            <h4 className="text-lg font-medium mb-3">Répartition par logement</h4>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Logement
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Surface
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Montant
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {selectedExpense.allocations.map((allocation) => {
                    const property = propertyService.getById(allocation.propertyId);
                    return (
                      <tr key={allocation.propertyId}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                          {property ? property.name : 'Inconnu'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                          {property ? `${property.area} m²` : '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                          {allocation.amount} €
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            
            <div className="flex justify-end mt-6">
              <Button variant="secondary" onClick={() => setIsDetailModalOpen(false)}>
                Fermer
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpensesList;