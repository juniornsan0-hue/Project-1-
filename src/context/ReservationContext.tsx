import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Reservation, Table, Customer } from '../types';
import { mockReservations, mockTables, mockCustomers } from '../data/mockData';

interface ReservationContextType {
  reservations: Reservation[];
  tables: Table[];
  customers: Customer[];
  addReservation: (reservation: Reservation) => void;
  updateReservation: (id: string, reservation: Partial<Reservation>) => void;
  deleteReservation: (id: string) => void;
  getTableById: (id: string) => Table | undefined;
  getCustomerById: (id: string) => Customer | undefined;
}

const ReservationContext = createContext<ReservationContextType | undefined>(undefined);

export const useReservations = () => {
  const context = useContext(ReservationContext);
  if (!context) {
    throw new Error('useReservations must be used within a ReservationProvider');
  }
  return context;
};

export const ReservationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [reservations, setReservations] = useState<Reservation[]>(mockReservations);
  const [tables] = useState<Table[]>(mockTables);
  const [customers] = useState<Customer[]>(mockCustomers);

  const addReservation = (reservation: Reservation) => {
    setReservations([...reservations, reservation]);
  };

  const updateReservation = (id: string, updatedData: Partial<Reservation>) => {
    setReservations(
      reservations.map((reservation) =>
        reservation.id === id ? { ...reservation, ...updatedData } : reservation
      )
    );
  };

  const deleteReservation = (id: string) => {
    setReservations(reservations.filter((reservation) => reservation.id !== id));
  };

  const getTableById = (id: string) => {
    return tables.find(table => table.id === id);
  };

  const getCustomerById = (id: string) => {
    return customers.find(customer => customer.id === id);
  };

  return (
    <ReservationContext.Provider
      value={{
        reservations,
        tables,
        customers,
        addReservation,
        updateReservation,
        deleteReservation,
        getTableById,
        getCustomerById
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
};