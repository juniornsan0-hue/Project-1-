import { v4 as uuidv4 } from 'uuid';
import type {
  Property,
  Tenant,
  RentPayment,
  Expense,
  Task,
  Visit,
} from '../types';

// Clés de stockage
const PROPERTIES_KEY = 'properties';
const TENANTS_KEY = 'tenants';
const RENT_PAYMENTS_KEY = 'rentPayments';
const EXPENSES_KEY = 'expenses';
const TASKS_KEY = 'tasks';
const VISITS_KEY = 'visits';

// Fonctions génériques
function getItems<T>(key: string): T[] {
  const items = localStorage.getItem(key);
  return items ? JSON.parse(items) : [];
}

function setItems<T>(key: string, items: T[]): void {
  localStorage.setItem(key, JSON.stringify(items));
}

function getItemById<T extends { id: string }>(key: string, id: string): T | undefined {
  const items = getItems<T>(key);
  return items.find(item => item.id === id);
}

function addItem<T extends { id?: string }>(key: string, item: T): T {
  const items = getItems<T>(key);
  const newItem = { ...item, id: item.id || uuidv4() };
  items.push(newItem as T);
  setItems(key, items);
  return newItem as T;
}

function updateItem<T extends { id: string }>(key: string, item: T): T | undefined {
  const items = getItems<T>(key);
  const index = items.findIndex(i => i.id === item.id);
  if (index !== -1) {
    items[index] = item;
    setItems(key, items);
    return item;
  }
  return undefined;
}

function deleteItem<T extends { id: string }>(key: string, id: string): boolean {
  const items = getItems<T>(key);
  const newItems = items.filter(item => item.id !== id);
  if (newItems.length !== items.length) {
    setItems(key, newItems);
    return true;
  }
  return false;
}

// Property specific functions
export const propertyService = {
  getAll: (): Property[] => getItems<Property>(PROPERTIES_KEY),
  getById: (id: string): Property | undefined => getItemById<Property>(PROPERTIES_KEY, id),
  add: (property: Omit<Property, 'id'>): Property => addItem<Property>(PROPERTIES_KEY, property as Property),
  update: (property: Property): Property | undefined => updateItem<Property>(PROPERTIES_KEY, property),
  delete: (id: string): boolean => deleteItem<Property>(PROPERTIES_KEY, id),
  getByTenantId: (tenantId: string): Property | undefined => {
    const properties = getItems<Property>(PROPERTIES_KEY);
    return properties.find(property => property.tenantId === tenantId);
  }
};

// Tenant specific functions
export const tenantService = {
  getAll: (): Tenant[] => getItems<Tenant>(TENANTS_KEY),
  getById: (id: string): Tenant | undefined => getItemById<Tenant>(TENANTS_KEY, id),
  add: (tenant: Omit<Tenant, 'id'>): Tenant => addItem<Tenant>(TENANTS_KEY, tenant as Tenant),
  update: (tenant: Tenant): Tenant | undefined => updateItem<Tenant>(TENANTS_KEY, tenant),
  delete: (id: string): boolean => deleteItem<Tenant>(TENANTS_KEY, id)
};

// Rent payment specific functions
export const rentPaymentService = {
  getAll: (): RentPayment[] => getItems<RentPayment>(RENT_PAYMENTS_KEY),
  getById: (id: string): RentPayment | undefined => getItemById<RentPayment>(RENT_PAYMENTS_KEY, id),
  getByPropertyId: (propertyId: string): RentPayment[] => {
    const payments = getItems<RentPayment>(RENT_PAYMENTS_KEY);
    return payments.filter(payment => payment.propertyId === propertyId);
  },
  add: (payment: Omit<RentPayment, 'id'>): RentPayment => addItem<RentPayment>(RENT_PAYMENTS_KEY, payment as RentPayment),
  update: (payment: RentPayment): RentPayment | undefined => updateItem<RentPayment>(RENT_PAYMENTS_KEY, payment),
  delete: (id: string): boolean => deleteItem<RentPayment>(RENT_PAYMENTS_KEY, id),
  getByMonthYear: (month: number, year: number): RentPayment[] => {
    const payments = getItems<RentPayment>(RENT_PAYMENTS_KEY);
    return payments.filter(payment => payment.month === month && payment.year === year);
  },
  getUnpaidPayments: (): RentPayment[] => {
    const payments = getItems<RentPayment>(RENT_PAYMENTS_KEY);
    return payments.filter(payment => payment.status === 'unpaid');
  }
};

// Expense specific functions
export const expenseService = {
  getAll: (): Expense[] => getItems<Expense>(EXPENSES_KEY),
  getById: (id: string): Expense | undefined => getItemById<Expense>(EXPENSES_KEY, id),
  add: (expense: Omit<Expense, 'id'>): Expense => addItem<Expense>(EXPENSES_KEY, expense as Expense),
  update: (expense: Expense): Expense | undefined => updateItem<Expense>(EXPENSES_KEY, expense),
  delete: (id: string): boolean => deleteItem<Expense>(EXPENSES_KEY, id)
};

// Task specific functions
export const taskService = {
  getAll: (): Task[] => getItems<Task>(TASKS_KEY),
  getById: (id: string): Task | undefined => getItemById<Task>(TASKS_KEY, id),
  getByPropertyId: (propertyId: string): Task[] => {
    const tasks = getItems<Task>(TASKS_KEY);
    return tasks.filter(task => task.propertyId === propertyId);
  },
  add: (task: Omit<Task, 'id'>): Task => addItem<Task>(TASKS_KEY, task as Task),
  update: (task: Task): Task | undefined => updateItem<Task>(TASKS_KEY, task),
  delete: (id: string): boolean => deleteItem<Task>(TASKS_KEY, id),
  getUpcomingTasks: (): Task[] => {
    const tasks = getItems<Task>(TASKS_KEY);
    const today = new Date();
    return tasks
      .filter(task => task.status !== 'completed' && new Date(task.dueDate) >= today)
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
      .slice(0, 5);
  }
};

// Visit specific functions
export const visitService = {
  getAll: (): Visit[] => getItems<Visit>(VISITS_KEY),
  getById: (id: string): Visit | undefined => getItemById<Visit>(VISITS_KEY, id),
  getByPropertyId: (propertyId: string): Visit[] => {
    const visits = getItems<Visit>(VISITS_KEY);
    return visits.filter(visit => visit.propertyId === propertyId);
  },
  add: (visit: Omit<Visit, 'id'>): Visit => addItem<Visit>(VISITS_KEY, visit as Visit),
  update: (visit: Visit): Visit | undefined => updateItem<Visit>(VISITS_KEY, visit),
  delete: (id: string): boolean => deleteItem<Visit>(VISITS_KEY, id),
  getUpcomingVisits: (): Visit[] => {
    const visits = getItems<Visit>(VISITS_KEY);
    const today = new Date();
    return visits
      .filter(visit => {
        const visitDate = new Date(`${visit.date}T${visit.time}`);
        return visit.status === 'scheduled' && visitDate >= today;
      })
      .sort((a, b) => new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime());
  }
};

// Initialize with sample data if empty
export const initializeData = () => {
  // Only initialize if there's no data
  if (getItems<Property>(PROPERTIES_KEY).length === 0) {
    // Sample properties
    const properties: Property[] = [
      { id: uuidv4(), name: 'Maison RDC 1', floor: 'RDC', area: 70, description: 'Appartement lumineux avec jardin', tenantId: null },
      { id: uuidv4(), name: 'Maison RDC 2', floor: 'RDC', area: 65, description: 'Studio avec terrasse', tenantId: null },
      { id: uuidv4(), name: 'Maison 1er 1', floor: '1er', area: 80, description: 'Deux chambres, salon spacieux', tenantId: null },
      { id: uuidv4(), name: 'Maison 1er 2', floor: '1er', area: 75, description: 'Une chambre, cuisine équipée', tenantId: null },
      { id: uuidv4(), name: 'Maison 2e 1', floor: '2e', area: 90, description: 'Trois chambres, balcon', tenantId: null },
      { id: uuidv4(), name: 'Maison 2e 2', floor: '2e', area: 85, description: 'Deux chambres, vue dégagée', tenantId: null },
      { id: uuidv4(), name: 'Maison 3e', floor: '3e', area: 100, description: 'Penthouse avec terrasse panoramique', tenantId: null },
    ];
    setItems(PROPERTIES_KEY, properties);

    // Sample tenants
    const tenants: Tenant[] = [
      { 
        id: uuidv4(), 
        firstName: 'Jean', 
        lastName: 'Dupont', 
        birthDate: '1980-05-15', 
        phone: '06 12 34 56 78', 
        email: 'jean.dupont@email.com', 
        address: '12 rue de Paris, 75000 Paris', 
        documents: [], 
        notes: 'Locataire sérieux, paiement régulier' 
      },
      { 
        id: uuidv4(), 
        firstName: 'Marie', 
        lastName: 'Martin', 
        birthDate: '1975-08-22', 
        phone: '06 23 45 67 89', 
        email: 'marie.martin@email.com', 
        address: '25 avenue Victor Hugo, 75016 Paris', 
        documents: [], 
        notes: 'Entrée dans le logement le 01/01/2024' 
      }
    ];
    setItems(TENANTS_KEY, tenants);

    // Assign tenants to properties
    properties[0].tenantId = tenants[0].id;
    properties[1].tenantId = tenants[1].id;
    setItems(PROPERTIES_KEY, properties);

    // Sample rent payments
    const rentPayments: RentPayment[] = [
      { 
        id: uuidv4(), 
        propertyId: properties[0].id, 
        month: new Date().getMonth(), 
        year: new Date().getFullYear(), 
        rentAmount: 800, 
        expenseAmount: 100, 
        status: 'paid', 
        paymentDate: new Date().toISOString().split('T')[0] 
      },
      { 
        id: uuidv4(), 
        propertyId: properties[1].id, 
        month: new Date().getMonth(), 
        year: new Date().getFullYear(), 
        rentAmount: 750, 
        expenseAmount: 90, 
        status: 'unpaid', 
        paymentDate: null 
      }
    ];
    setItems(RENT_PAYMENTS_KEY, rentPayments);

    // Sample tasks
    const tasks: Task[] = [
      { 
        id: uuidv4(), 
        propertyId: properties[0].id, 
        description: 'Réparation chaudière', 
        dueDate: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString().split('T')[0], 
        status: 'todo', 
        notes: 'Contacter plombier au 01 23 45 67 89' 
      },
      { 
        id: uuidv4(), 
        propertyId: properties[2].id, 
        description: 'Contrôle électricité', 
        dueDate: new Date(new Date().setDate(new Date().getDate() + 10)).toISOString().split('T')[0], 
        status: 'inProgress', 
        notes: 'Rendez-vous pris avec électricien' 
      }
    ];
    setItems(TASKS_KEY, tasks);

    // Sample expenses
    const expenses: Expense[] = [
      { 
        id: uuidv4(), 
        description: 'Eau immeuble', 
        totalAmount: 350, 
        date: new Date().toISOString().split('T')[0], 
        allocations: properties.map(p => ({ 
          propertyId: p.id, 
          amount: Math.round((350 * p.area) / properties.reduce((sum, p) => sum + p.area, 0)) 
        })) 
      }
    ];
    setItems(EXPENSES_KEY, expenses);

    // Sample visits
    const visits: Visit[] = [
      {
        id: uuidv4(),
        propertyId: properties[2].id,
        visitorName: 'Sophie Dubois',
        visitorEmail: 'sophie.dubois@email.com',
        visitorPhone: '06 34 56 78 90',
        date: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString().split('T')[0],
        time: '14:30',
        status: 'scheduled',
        notes: 'Recherche un appartement pour septembre'
      },
      {
        id: uuidv4(),
        propertyId: properties[4].id,
        visitorName: 'Pierre Martin',
        visitorEmail: 'pierre.martin@email.com',
        visitorPhone: '06 45 67 89 01',
        date: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString().split('T')[0],
        time: '10:00',
        status: 'completed',
        feedback: {
          rating: 4,
          comments: 'Très bel appartement, belle luminosité. Prix un peu élevé.',
          interestLevel: 'medium'
        },
        notes: 'A demandé des précisions sur les charges'
      }
    ];
    setItems(VISITS_KEY, visits);
  }
};