import React, { useState } from 'react';
import { format, isAfter, isPast, addDays } from 'date-fns';
import { fr } from 'date-fns/locale';
import { taskService, propertyService } from '../../utils/localStorage';
import { Task } from '../../types';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Table from '../../components/ui/Table';
import TaskForm from './TaskForm';
import { Plus, Pencil, Trash2, CheckCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const TasksList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(taskService.getAll());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  
  const handleAddTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };
  
  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };
  
  const handleDeleteTask = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      const success = taskService.delete(id);
      if (success) {
        setTasks(taskService.getAll());
        toast.success('Tâche supprimée avec succès');
      } else {
        toast.error('Erreur lors de la suppression de la tâche');
      }
    }
  };
  
  const handleSaveTask = (task: Task) => {
    if (editingTask) {
      const updated = taskService.update(task);
      if (updated) {
        toast.success('Tâche mise à jour avec succès');
      } else {
        toast.error('Erreur lors de la mise à jour de la tâche');
      }
    } else {
      taskService.add(task);
      toast.success('Tâche ajoutée avec succès');
    }
    
    setTasks(taskService.getAll());
    setIsModalOpen(false);
  };
  
  const handleMarkAsCompleted = (task: Task) => {
    const updated = taskService.update({
      ...task,
      status: 'completed'
    });
    
    if (updated) {
      setTasks(taskService.getAll());
      toast.success('Tâche marquée comme terminée');
    } else {
      toast.error('Erreur lors de la mise à jour de la tâche');
    }
  };
  
  const handleMarkAsInProgress = (task: Task) => {
    const updated = taskService.update({
      ...task,
      status: 'inProgress'
    });
    
    if (updated) {
      setTasks(taskService.getAll());
      toast.success('Tâche marquée comme en cours');
    } else {
      toast.error('Erreur lors de la mise à jour de la tâche');
    }
  };
  
  // Filter tasks by status
  const filteredTasks = tasks.filter(task => {
    if (filterStatus === 'all') return true;
    return task.status === filterStatus;
  });
  
  const columns = [
    { 
      header: 'Logement', 
      accessor: (task: Task) => {
        const property = propertyService.getById(task.propertyId);
        return property ? property.name : 'Inconnu';
      } 
    },
    { header: 'Description', accessor: 'description' },
    { 
      header: 'Date prévue', 
      accessor: (task: Task) => {
        const dueDate = new Date(task.dueDate);
        const isLate = task.status !== 'completed' && isPast(dueDate) && !isAfter(dueDate, addDays(new Date(), -1));
        
        return (
          <span className={isLate ? 'text-red-600 font-medium' : ''}>
            {format(dueDate, 'dd/MM/yyyy', { locale: fr })}
          </span>
        );
      }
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
    },
    {
      header: 'Actions',
      accessor: (task: Task) => (
        <div className="flex space-x-2">
          {task.status === 'todo' && (
            <Button
              variant="info"
              size="sm"
              onClick={() => handleMarkAsInProgress(task)}
            >
              <Clock size={16} className="mr-1" /> En cours
            </Button>
          )}
          
          {(task.status === 'todo' || task.status === 'inProgress') && (
            <Button
              variant="success"
              size="sm"
              onClick={() => handleMarkAsCompleted(task)}
            >
              <CheckCircle size={16} className="mr-1" /> Terminé
            </Button>
          )}
          
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleEditTask(task)}
          >
            <Pencil size={16} className="mr-1" /> Modifier
          </Button>
          
          <Button
            variant="danger"
            size="sm"
            onClick={() => handleDeleteTask(task.id)}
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
        <h2 className="text-2xl font-bold text-gray-800">Tâches de maintenance</h2>
        <Button onClick={handleAddTask}>
          <Plus size={20} className="mr-2" /> Ajouter une tâche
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
            <option value="todo">À faire</option>
            <option value="inProgress">En cours</option>
            <option value="completed">Terminé</option>
          </select>
        </div>
        
        <Table
          columns={columns}
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          emptyMessage="Aucune tâche trouvée"
        />
      </Card>
      
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6">
            <h3 className="text-xl font-bold mb-4">
              {editingTask ? 'Modifier la tâche' : 'Ajouter une tâche'}
            </h3>
            <TaskForm
              task={editingTask}
              onSave={handleSaveTask}
              onCancel={() => setIsModalOpen(false)}
              properties={propertyService.getAll()}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksList;