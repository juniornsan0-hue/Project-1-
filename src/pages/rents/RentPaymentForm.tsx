import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '../../components/ui/Button';
import { RentPayment, Property } from '../../types';
import { format } from 'date-fns';

interface RentPaymentFormProps {
  payment: RentPayment | null;
  onSave: (payment: RentPayment) => void;
  onCancel: () => void;
  properties: Property[];
  month?: number;
  year?: number;
}

const paymentSchema = z.object({
  id: z.string().optional(),
  propertyId: z.string().min(1, 'Le logement est requis'),
  month: z.number().min(0).max(11),
  year: z.number().min(2000).max(2100),
  rentAmount: z.number().min(0, 'Le montant du loyer doit être positif'),
  expenseAmount: z.number().min(0, 'Le montant des charges doit être positif'),
  status: z.enum(['paid', 'unpaid']),
  paymentDate: z.string().nullable(),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;

const RentPaymentForm: React.FC<RentPaymentFormProps> = ({ 
  payment, 
  onSave, 
  onCancel, 
  properties,
  month = new Date().getMonth(),
  year = new Date().getFullYear()
}) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: payment || {
      propertyId: '',
      month,
      year,
      rentAmount: 0,
      expenseAmount: 0,
      status: 'unpaid',
      paymentDate: null,
    },
  });

  const status = watch('status');

  // Auto-update payment date when status changes to paid
  React.useEffect(() => {
    if (status === 'paid' && !payment?.paymentDate) {
      setValue('paymentDate', new Date().toISOString().split('T')[0]);
    } else if (status === 'unpaid') {
      setValue('paymentDate', null);
    }
  }, [status, setValue, payment]);

  // Set rent amount based on property area
  const handlePropertyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const propertyId = e.target.value;
    const property = properties.find(p => p.id === propertyId);
    
    if (property) {
      // Example: 10€ per m² for rent, 1€ per m² for expenses
      setValue('rentAmount', property.area * 10);
      setValue('expenseAmount', property.area * 1);
    }
  };

  const onSubmit: SubmitHandler<PaymentFormValues> = (data) => {
    onSave({
      id: payment?.id || crypto.randomUUID(),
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
          onChange={handlePropertyChange}
          disabled={!!payment} // Disable if editing existing payment
        >
          <option value="">Sélectionnez un logement</option>
          {properties.map((property) => (
            <option key={property.id} value={property.id}>
              {property.name} ({property.area} m²)
            </option>
          ))}
        </select>
        {errors.propertyId && <p className="mt-1 text-sm text-red-600">{errors.propertyId.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="month" className="block text-sm font-medium text-gray-700 mb-1">
            Mois
          </label>
          <select
            id="month"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('month', { valueAsNumber: true })}
            disabled={!!payment} // Disable if editing existing payment
          >
            {Array.from({ length: 12 }).map((_, index) => {
              const date = new Date(2024, index, 1);
              return (
                <option key={index} value={index}>
                  {format(date, 'MMMM')}
                </option>
              );
            })}
          </select>
          {errors.month && <p className="mt-1 text-sm text-red-600">{errors.month.message}</p>}
        </div>

        <div>
          <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-1">
            Année
          </label>
          <input
            id="year"
            type="number"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('year', { valueAsNumber: true })}
            disabled={!!payment} // Disable if editing existing payment
          />
          {errors.year && <p className="mt-1 text-sm text-red-600">{errors.year.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="rentAmount" className="block text-sm font-medium text-gray-700 mb-1">
            Montant loyer (€)
          </label>
          <input
            id="rentAmount"
            type="number"
            step="0.01"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('rentAmount', { valueAsNumber: true })}
          />
          {errors.rentAmount && <p className="mt-1 text-sm text-red-600">{errors.rentAmount.message}</p>}
        </div>

        <div>
          <label htmlFor="expenseAmount" className="block text-sm font-medium text-gray-700 mb-1">
            Montant charges (€)
          </label>
          <input
            id="expenseAmount"
            type="number"
            step="0.01"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('expenseAmount', { valueAsNumber: true })}
          />
          {errors.expenseAmount && <p className="mt-1 text-sm text-red-600">{errors.expenseAmount.message}</p>}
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
          <option value="unpaid">Impayé</option>
          <option value="paid">Payé</option>
        </select>
      </div>

      {status === 'paid' && (
        <div>
          <label htmlFor="paymentDate" className="block text-sm font-medium text-gray-700 mb-1">
            Date de paiement
          </label>
          <input
            id="paymentDate"
            type="date"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register('paymentDate')}
          />
        </div>
      )}

      <div className="flex justify-end space-x-3 pt-4">
        <Button variant="secondary" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit">Enregistrer</Button>
      </div>
    </form>
  );
};

export default RentPaymentForm;