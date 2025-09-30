import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '../../components/ui/Button';
import { Task, Property } from '../../types';

interface TaskFormProps {
  task: Task | null;
  onSave: (task: Task) => void;
  onCancel: () => void;
  properties: Property[];
}

const taskSchema = z.object({
  id: z.string().optional(),
  propertyId: z.string().min(1, 'Le logement est requis'),
  description: z.string().min(1, 'La description est requise'),
  dueDate: z.string().min(1, 'La date d\'échéance est requise'),
  status: z.enum(['todo', 'inProgress', 'completed']),
  notes: z.string(),
});

type TaskFormValues = z.infer<typeof taskSchema>;

const TaskForm: React.FC<TaskFormProps> = ({ task, onSave, onCancel, properties }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: task || {
      propertyId: '',
      description: '',
      dueDate: new Date().toISOString().split('T')[0],
      status: 'todo',
      notes: '',
    },
  });

  const onSubmit: SubmitHandler<TaskFormValues> = (data) => {
    onSave({
      id: task?.id || crypto.randomUUID(),
      ...data,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="propertyId" className="block text-sm font-medium text-gray-700 mb-1">
          Logement
        </label>
        <select
          id="propertyId"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('propertyId')}
        >
          <option value="">Sélectionnez un logement</option>
          {properties.map((property) => (
            <option key={property.id} value={property.id}>
              {property.name}
            </option>
          ))}
        </select>
        {errors.propertyId && <p className="mt-1 text-sm text-red-600">{errors.propertyId.message}</p>}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <input
          id="description"
          type="text"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('description')}
        />
        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
      </div>

      <div>
        <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
          Date d'échéance
        </label>
        <input
          id="dueDate"
          type="date"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('dueDate')}
        />
        {errors.dueDate && <p className="mt-1 text-sm text-red-600">{errors.dueDate.message}</p>}
      </div>

      <div>
        <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
          Statut
        </label>
        <select
          id="status"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('status')}
        >
          <option value="todo">À faire</option>
          <option value="inProgress">En cours</option>
          <option value="completed">Terminé</option>
        </select>
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
          Notes
        </label>
        <textarea
          id="notes"
          rows={3}
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('notes')}
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button variant="secondary" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit">Enregistrer</Button>
      </div>
    </form>
  );
};

export default TaskForm;