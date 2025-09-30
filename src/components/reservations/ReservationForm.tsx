import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createReservation } from '../../lib/supabase';
import { Button } from '../ui/button';
import { useReservations } from '../../context/ReservationContext';

const ReservationForm: React.FC = () => {
  const navigate = useNavigate();
  const { tables } = useReservations();
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    partySize: 2,
    tableId: '',
    customerFirstName: '',
    customerLastName: '',
    customerEmail: '',
    customerPhone: '',
    notes: '',
    source: 'website',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // First create or update customer
      const customerData = {
        first_name: formData.customerFirstName,
        last_name: formData.customerLastName,
        email: formData.customerEmail,
        phone: formData.customerPhone,
      };

      // Then create reservation
      const reservationData = {
        date: formData.date,
        time: formData.time,
        party_size: formData.partySize,
        table_id: formData.tableId,
        notes: formData.notes,
        source: formData.source,
      };

      const { error } = await createReservation(reservationData);
      if (error) throw error;

      navigate('/reservations');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 text-red-500 p-3 rounded-md text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Date
          </label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="mt-1 block w-full px-3 py-2 border border-neutral-300 rounded-md"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Time
          </label>
          <input
            type="time"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="mt-1 block w-full px-3 py-2 border border-neutral-300 rounded-md"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Party Size
          </label>
          <input
            type="number"
            min="1"
            value={formData.partySize}
            onChange={(e) => setFormData({ ...formData, partySize: parseInt(e.target.value) })}
            className="mt-1 block w-full px-3 py-2 border border-neutral-300 rounded-md"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Table
          </label>
          <select
            value={formData.tableId}
            onChange={(e) => setFormData({ ...formData, tableId: e.target.value })}
            className="mt-1 block w-full px-3 py-2 border border-neutral-300 rounded-md"
            required
          >
            <option value="">Select a table</option>
            {tables.map((table) => (
              <option key={table.id} value={table.id}>
                {table.name} (Capacity: {table.capacity})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700">
            First Name
          </label>
          <input
            type="text"
            value={formData.customerFirstName}
            onChange={(e) => setFormData({ ...formData, customerFirstName: e.target.value })}
            className="mt-1 block w-full px-3 py-2 border border-neutral-300 rounded-md"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Last Name
          </label>
          <input
            type="text"
            value={formData.customerLastName}
            onChange={(e) => setFormData({ ...formData, customerLastName: e.target.value })}
            className="mt-1 block w-full px-3 py-2 border border-neutral-300 rounded-md"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Email
          </label>
          <input
            type="email"
            value={formData.customerEmail}
            onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
            className="mt-1 block w-full px-3 py-2 border border-neutral-300 rounded-md"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Phone
          </label>
          <input
            type="tel"
            value={formData.customerPhone}
            onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
            className="mt-1 block w-full px-3 py-2 border border-neutral-300 rounded-md"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-neutral-700">
            Notes
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows={3}
            className="mt-1 block w-full px-3 py-2 border border-neutral-300 rounded-md"
          />
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate('/reservations')}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={loading}
        >
          {loading ? 'Creating...' : 'Create Reservation'}
        </Button>
      </div>
    </form>
  );
};

export default ReservationForm;