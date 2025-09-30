import { Reservation, Table, Customer } from '../types';

export const mockReservations: Reservation[] = [
  {
    id: '1',
    customerId: '1',
    date: '2025-05-15',
    time: '19:00',
    partySize: 4,
    tableId: '1',
    status: 'confirmed',
    notes: 'Anniversary celebration',
    source: 'website',
    createdAt: '2025-05-10T10:30:00Z',
    deposit: {
      amount: 20,
      status: 'paid'
    }
  },
  {
    id: '2',
    customerId: '2',
    date: '2025-05-15',
    time: '20:30',
    partySize: 2,
    tableId: '3',
    status: 'confirmed',
    source: 'instagram',
    createdAt: '2025-05-12T14:15:00Z'
  },
  {
    id: '3',
    customerId: '3',
    date: '2025-05-15',
    time: '19:30',
    partySize: 6,
    tableId: '5',
    status: 'pending',
    notes: 'Requested quiet table',
    source: 'phone',
    createdAt: '2025-05-14T09:45:00Z'
  },
  {
    id: '4',
    customerId: '4',
    date: '2025-05-16',
    time: '12:30',
    partySize: 3,
    tableId: '2',
    status: 'confirmed',
    source: 'google',
    createdAt: '2025-05-13T18:20:00Z'
  },
  {
    id: '5',
    customerId: '5',
    date: '2025-05-16',
    time: '13:00',
    partySize: 2,
    tableId: '4',
    status: 'cancelled',
    source: 'website',
    createdAt: '2025-05-11T11:10:00Z'
  }
];

export const mockTables: Table[] = [
  {
    id: '1',
    name: 'Table 1',
    capacity: 4,
    status: 'available',
    shape: 'square',
    positionX: 100,
    positionY: 150,
    width: 80,
    height: 80,
    section: 'main'
  },
  {
    id: '2',
    name: 'Table 2',
    capacity: 4,
    status: 'available',
    shape: 'square',
    positionX: 200,
    positionY: 150,
    width: 80,
    height: 80,
    section: 'main'
  },
  {
    id: '3',
    name: 'Table 3',
    capacity: 2,
    status: 'reserved',
    shape: 'circle',
    positionX: 300,
    positionY: 150,
    width: 60,
    height: 60,
    section: 'main'
  },
  {
    id: '4',
    name: 'Table 4',
    capacity: 2,
    status: 'available',
    shape: 'circle',
    positionX: 100,
    positionY: 250,
    width: 60,
    height: 60,
    section: 'terrace'
  },
  {
    id: '5',
    name: 'Table 5',
    capacity: 6,
    status: 'occupied',
    shape: 'rectangle',
    positionX: 200,
    positionY: 250,
    width: 120,
    height: 80,
    section: 'terrace'
  },
  {
    id: '6',
    name: 'Bar 1',
    capacity: 4,
    status: 'available',
    shape: 'rectangle',
    positionX: 100,
    positionY: 350,
    width: 160,
    height: 60,
    section: 'bar'
  }
];

export const mockCustomers: Customer[] = [
  {
    id: '1',
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@example.com',
    phone: '+33612345678',
    notes: 'Prefers red wine',
    preferences: ['Window seat', 'Red wine'],
    visits: 8,
    lastVisit: '2025-04-20',
    noShows: 0,
    createdAt: '2024-01-15T14:30:00Z'
  },
  {
    id: '2',
    firstName: 'Marie',
    lastName: 'Martin',
    email: 'marie.martin@example.com',
    phone: '+33698765432',
    preferences: ['Terrace'],
    visits: 3,
    lastVisit: '2025-03-10',
    noShows: 1,
    createdAt: '2024-02-20T10:15:00Z'
  },
  {
    id: '3',
    firstName: 'Pierre',
    lastName: 'Bernard',
    email: 'pierre.bernard@example.com',
    phone: '+33678901234',
    notes: 'Gluten allergy',
    preferences: ['Quiet table', 'Gluten-free options'],
    visits: 5,
    lastVisit: '2025-04-30',
    noShows: 0,
    createdAt: '2024-01-05T16:45:00Z'
  },
  {
    id: '4',
    firstName: 'Sophie',
    lastName: 'Petit',
    email: 'sophie.petit@example.com',
    phone: '+33634567890',
    visits: 1,
    noShows: 0,
    createdAt: '2025-05-01T09:20:00Z'
  },
  {
    id: '5',
    firstName: 'Thomas',
    lastName: 'Dubois',
    email: 'thomas.dubois@example.com',
    phone: '+33656789012',
    preferences: ['Bar seating'],
    visits: 2,
    lastVisit: '2025-02-15',
    noShows: 1,
    createdAt: '2024-03-10T12:30:00Z'
  }
];

export const mockReservationsStats = {
  daily: [
    { period: 'Mon', value: 12 },
    { period: 'Tue', value: 19 },
    { period: 'Wed', value: 15 },
    { period: 'Thu', value: 25 },
    { period: 'Fri', value: 32 },
    { period: 'Sat', value: 38 },
    { period: 'Sun', value: 30 }
  ],
  weekly: [
    { period: 'Week 1', value: 145 },
    { period: 'Week 2', value: 132 },
    { period: 'Week 3', value: 164 },
    { period: 'Week 4', value: 159 }
  ]
};

export const mockReservationSources = [
  { source: 'Website', value: 45 },
  { source: 'Phone', value: 25 },
  { source: 'Instagram', value: 15 },
  { source: 'Google', value: 10 },
  { source: 'Walk-in', value: 5 }
];