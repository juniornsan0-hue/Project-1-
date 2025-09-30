// Projet et structure de fichiers
export interface Project {
  id: string;
  name: string;
  framework: Framework;
  files: FileNode[];
  createdAt: Date;
  lastModified: Date;
}

export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  content?: string;
  language?: string;
  children?: FileNode[];
  path: string;
}

export interface Framework {
  id: string;
  name: string;
  description: string;
  icon: string;
  template: ProjectTemplate;
}

export interface ProjectTemplate {
  files: FileNode[];
  dependencies: string[];
  scripts: Record<string, string>;
}

// Messages de chat IA
export interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  tokens?: number;
}

// Utilisateur
export interface User {
  id: string;
  email: string;
  name: string;
  plan: 'gratuit' | 'pro' | 'entreprise';
  tokensUsed: number;
  tokensLimit: number;
  subscription: {
    status: 'active' | 'inactive';
    renewsAt: Date;
  };
}

// Authentification
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
}

// Types manquants pour la gestion immobilière

export interface Property {
  id: string;
  name: string;
  floor: string;
  area: number;
  description: string;
  tenantId: string | null;
}

export interface Tenant {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  phone: string;
  email: string;
  address: string;
  documents: string[];
  notes: string;
}

export interface RentPayment {
  id: string;
  propertyId: string;
  month: number;
  year: number;
  rentAmount: number;
  expenseAmount: number;
  status: 'paid' | 'unpaid';
  paymentDate: string | null;
}

export interface ExpenseAllocation {
  propertyId: string;
  amount: number;
}

export interface Expense {
  id: string;
  description: string;
  totalAmount: number;
  date: string;
  allocations: ExpenseAllocation[];
}

export interface Task {
  id: string;
  propertyId: string;
  description: string;
  dueDate: string;
  status: 'todo' | 'inProgress' | 'completed';
  notes: string;
}

export interface VisitFeedback {
  rating: number;
  comments: string;
  interestLevel: 'low' | 'medium' | 'high';
}

export interface Visit {
  id: string;
  propertyId: string;
  visitorName: string;
  visitorEmail: string;
  visitorPhone: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes: string;
  feedback?: VisitFeedback;
}
export interface DeploymentStatus {
  id: string;
  status: 'pending' | 'building' | 'deployed' | 'failed';
  url?: string;
  logs: string[];
}
