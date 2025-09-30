import React, { useState, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '../../components/ui/Button';
import { Expense, Property, ExpenseAllocation } from '../../types';

interface ExpenseFormProps {
  expense: Expense | null;
  onSave: (expense: Expense) => void;
  onCancel: () => void;
  properties: Property[];
}

const expenseSchema = z.object({
  id: z.string().optional(),
  description: z.string().min(1, 'La description est requise'),
  totalAmount: z.number().min(0, 'Le montant doit être positif'),
  date: z.string().min(1, 'La date est requise'),
  allocations: z.array(
    z.object({
      propertyId: z.string(),
      amount: z.number()
    })
  ).optional(),
  allocationType: z.enum(['area', 'equal', 'manual']),
});

type ExpenseFormValues = z.infer<typeof expenseSchema>;

const ExpenseForm: React.FC<ExpenseFormProps> = ({ expense, onSave, onCancel, properties }) => {
  const [allocations, setAllocations] = useState<ExpenseAllocation[]>(
    expense?.allocations || []
  );
  
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      ...expense,
      allocationType: expense ? 'manual' : 'area',
      date: expense?.date || new Date().toISOString().split('T')[0],
    },
  });

  const totalAmount = watch('totalAmount');
  const allocationType = watch('allocationType');
  
  // Update allocations when totalAmount or allocationType changes
  useEffect(() => {
    if (!totalAmount || isNaN(totalAmount) || totalAmount <= 0) return;
    
    if (allocationType === 'area') {
      // Allocate by property area
      const totalArea = properties.reduce((sum, p) => sum + p.area, 0);
      const newAllocations = properties.map(property => ({
        propertyId: property.id,
        amount: parseFloat(((totalAmount * property.area) / totalArea).toFixed(2))
      }));
      setAllocations(newAllocations);
    } 
    else if (allocationType === 'equal') {
      // Allocate equally
      const amountPerProperty = parseFloat((totalAmount / properties.length).toFixed(2));
      const newAllocations = properties.map(property => ({
        propertyId: property.id,
        amount: amountPerProperty
      }));
      setAllocations(newAllocations);
    }
  }, [totalAmount, allocationType, properties]);
  
  const handleAllocationChange = (propertyId: string, amount: number) => {
    const newAllocations = allocations.map(allocation => 
      allocation.propertyId === propertyId 
        ? { ...allocation, amount } 
        : allocation
    );
    setAllocations(newAllocations);
  };
  
  // Calculate the sum of all allocations
  const totalAllocated = allocations.reduce((sum, allocation) => sum + allocation.amount, 0);
  
  const onSubmit: SubmitHandler<ExpenseFormValues> = (data) => {
    onSave({
      id: expense?.id || crypto.randomUUID(),
      description: data.description,
      totalAmount: data.totalAmount,
      date: data.date,
      allocations
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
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
      </div>
      
      <div>
        <label htmlFor="totalAmount" className="block text-sm font-medium text-gray-700 mb-1">
          Montant total (€)
        </label>
        <input
          id="totalAmount"
          type="number"
          step="0.01"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('totalAmount', { valueAsNumber: true })}
        />
        {errors.totalAmount && <p className="mt-1 text-sm text-red-600">{errors.totalAmount.message}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Méthode de répartition
        </label>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="area"
              className="mr-2"
              {...register('allocationType')}
            />
            Par surface
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="equal"
              className="mr-2"
              {...register('allocationType')}
            />
            Parts égales
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="manual"
              className="mr-2"
              {...register('allocationType')}
            />
            Manuel
          </label>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Répartition par logement
        </label>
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
              {properties.map((property) => {
                const allocation = allocations.find(a => a.propertyId === property.id);
                const amount = allocation ? allocation.amount : 0;
                
                return (
                  <tr key={property.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                      {property.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                      {property.area} m²
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {allocationType === 'manual' ? (
                        <input
                          type="number"
                          step="0.01"
                          className="w-24 rounded-md border border-gray-300 px-2 py-1"
                          value={amount}
                          onChange={(e) => handleAllocationChange(property.id, parseFloat(e.target.value) || 0)}
                        />
                      ) : (
                        <span>{amount} €</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-gray-50">
                <td className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" colSpan={2}>
                  Total
                </td>
                <td className="px-6 py-3 text-left text-xs font-medium tracking-wider">
                  <span className={totalAllocated !== totalAmount ? 'text-red-600 font-bold' : 'text-green-600 font-bold'}>
                    {totalAllocated} € {totalAmount && totalAllocated !== totalAmount && `(différence: ${(totalAmount - totalAllocated).toFixed(2)} €)`}
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button variant="secondary" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit" disabled={totalAmount && totalAllocated !== totalAmount}>
          Enregistrer
        </Button>
      </div>
    </form>
  );
};

export default ExpenseForm;