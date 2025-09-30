import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '../../components/ui/Button';
import { Property, FloorType } from '../../types';
import { tenantService } from '../../utils/localStorage';

interface PropertyFormProps {
  property: Property | null;
  onSave: (property: Property) => void;
  onCancel: () => void;
}

const propertySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Le nom est requis'),
  floor: z.enum(['RDC', '1er', '2e', '3e'] as [FloorType, ...FloorType[]]),
  area: z.number().min(1, 'La surface doit être supérieure à 0'),
  description: z.string(),
  tenantId: z.string().nullable(),
});

type PropertyFormValues = z.infer<typeof propertySchema>;

const PropertyForm: React.FC<PropertyFormProps> = ({ property, onSave, onCancel }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PropertyFormValues>({
    resolver: zodResolver(propertySchema),
    defaultValues: property || {
      name: '',
      floor: 'RDC',
      area: 0,
      description: '',
      tenantId: null,
    },
  });

  const tenants = tenantService.getAll();

  const onSubmit: SubmitHandler<PropertyFormValues> = (data) => {
    onSave({
      id: property?.id || crypto.randomUUID(),
      ...data,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Nom du logement
        </label>
        <input
          id="name"
          type="text"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('name')}
        />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="floor" className="block text-sm font-medium text-gray-700 mb-1">
          Étage
        </label>
        <select
          id="floor"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('floor')}
        >
          <option value="RDC">RDC</option>
          <option value="1er">1er</option>
          <option value="2e">2e</option>
          <option value="3e">3e</option>
        </select>
        {errors.floor && <p className="mt-1 text-sm text-red-600">{errors.floor.message}</p>}
      </div>

      <div>
        <label htmlFor="area" className="block text-sm font-medium text-gray-700 mb-1">
          Surface (m²)
        </label>
        <input
          id="area"
          type="number"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('area', { valueAsNumber: true })}
        />
        {errors.area && <p className="mt-1 text-sm text-red-600">{errors.area.message}</p>}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('description')}
        />
      </div>

      <div>
        <label htmlFor="tenantId" className="block text-sm font-medium text-gray-700 mb-1">
          Locataire
        </label>
        <select
          id="tenantId"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('tenantId')}
        >
          <option value="">Aucun locataire</option>
          {tenants.map((tenant) => (
            <option key={tenant.id} value={tenant.id}>
              {tenant.firstName} {tenant.lastName}
            </option>
          ))}
        </select>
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

export default PropertyForm;