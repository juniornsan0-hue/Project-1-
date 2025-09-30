import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '../../components/ui/Button';
import { Visit, Property } from '../../types';

interface VisitFormProps {
  visit: Visit | null;
  onSave: (visit: Visit) => void;
  onCancel: () => void;
  properties: Property[];
}

const visitSchema = z.object({
  id: z.string().optional(),
  propertyId: z.string().min(1, 'Le logement est requis'),
  visitorName: z.string().min(1, 'Le nom du visiteur est requis'),
  visitorEmail: z.string().email('Format d\'email invalide'),
  visitorPhone: z.string().min(1, 'Le téléphone est requis'),
  date: z.string().min(1, 'La date est requise'),
  time: z.string().min(1, 'L\'heure est requise'),
  status: z.enum(['scheduled', 'completed', 'cancelled']),
  notes: z.string(),
  feedback: z.object({
    rating: z.number().min(1).max(5),
    comments: z.string(),
    interestLevel: z.enum(['high', 'medium', 'low'])
  }).optional(),
});

type VisitFormValues = z.infer<typeof visitSchema>;

const VisitForm: React.FC<VisitFormProps> = ({ visit, onSave, onCancel, properties }) => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<VisitFormValues>({
    resolver: zodResolver(visitSchema),
    defaultValues: visit || {
      propertyId: '',
      visitorName: '',
      visitorEmail: '',
      visitorPhone: '',
      date: new Date().toISOString().split('T')[0],
      time: '10:00',
      status: 'scheduled',
      notes: '',
    },
  });

  const status = watch('status');

  const onSubmit: SubmitHandler<VisitFormValues> = (data) => {
    onSave({
      id: visit?.id || crypto.randomUUID(),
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
          {properties.filter(p => !p.tenantId).map((property) => (
            <option key={property.id} value={property.id}>
              {property.name} ({property.area} m²)
            </option>
          ))}
        </select>
        {errors.propertyId && <p className="mt-1 text-sm text-red-600">{errors.propertyId.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="visitorName" className="block text-sm font-medium text-gray-700 mb-1">
            Nom du visiteur
          </label>
          <input
            id="visitorName"
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('visitorName')}
          />
          {errors.visitorName && <p className="mt-1 text-sm text-red-600">{errors.visitorName.message}</p>}
        </div>

        <div>
          <label htmlFor="visitorPhone" className="block text-sm font-medium text-gray-700 mb-1">
            Téléphone
          </label>
          <input
            id="visitorPhone"
            type="tel"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('visitorPhone')}
          />
          {errors.visitorPhone && <p className="mt-1 text-sm text-red-600">{errors.visitorPhone.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="visitorEmail" className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          id="visitorEmail"
          type="email"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('visitorEmail')}
        />
        {errors.visitorEmail && <p className="mt-1 text-sm text-red-600">{errors.visitorEmail.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
            Date
          </label>
          <input
            id="date"
            type="date"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('date')}
          />
          {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>}
        </div>

        <div>
          <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">
            Heure
          </label>
          <input
            id="time"
            type="time"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('time')}
          />
          {errors.time && <p className="mt-1 text-sm text-red-600">{errors.time.message}</p>}
        </div>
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
          <option value="scheduled">Planifiée</option>
          <option value="completed">Terminée</option>
          <option value="cancelled">Annulée</option>
        </select>
      </div>

      {status === 'completed' && (
        <div className="space-y-4 border-t border-gray-200 pt-4">
          <h4 className="font-medium text-gray-900">Retour de visite</h4>
          
          <div>
            <label htmlFor="rating" className="block text-sm font-medium text-gray-700 mb-1">
              Note
            </label>
            <select
              id="rating"
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              {...register('feedback.rating', { valueAsNumber: true })}
            >
              <option value="1">1 - Très insatisfait</option>
              <option value="2">2 - Insatisfait</option>
              <option value="3">3 - Neutre</option>
              <option value="4">4 - Satisfait</option>
              <option value="5">5 - Très satisfait</option>
            </select>
          </div>

          <div>
            <label htmlFor="interestLevel" className="block text-sm font-medium text-gray-700 mb-1">
              Niveau d'intérêt
            </label>
            <select
              id="interestLevel"
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              {...register('feedback.interestLevel')}
            >
              <option value="high">Élevé</option>
              <option value="medium">Moyen</option>
              <option value="low">Faible</option>
            </select>
          </div>

          <div>
            <label htmlFor="comments" className="block text-sm font-medium text-gray-700 mb-1">
              Commentaires
            </label>
            <textarea
              id="comments"
              rows={3}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              {...register('feedback.comments')}
            />
          </div>
        </div>
      )}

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

export default VisitForm;