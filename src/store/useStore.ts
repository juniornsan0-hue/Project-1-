import { create } from 'zustand';
import { Project, ChatMessage, User, FileNode, DeploymentStatus, AuthState } from '../types';

interface AppState extends AuthState {
  // Authentication
  setIsAuthenticated: (authenticated: boolean) => void;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;

  // Projects
  projects: Project[];
  currentProject: Project | null;
  setCurrentProject: (project: Project | null) => void;
  addProject: (project: Project) => void;
  updateProject: (projectId: string, updates: Partial<Project>) => void;
  deleteProject: (projectId: string) => void;

  // Files
  currentFile: FileNode | null;
  setCurrentFile: (file: FileNode | null) => void;
  updateFileContent: (filePath: string, content: string) => void;

  // Chat
  chatMessages: ChatMessage[];
  addChatMessage: (message: ChatMessage) => void;
  clearChat: () => void;

  // UI State
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  activeTab: 'editor' | 'preview' | 'terminal';
  setActiveTab: (tab: 'editor' | 'preview' | 'terminal') => void;

  // Deployment
  deploymentStatus: DeploymentStatus | null;
  setDeploymentStatus: (status: DeploymentStatus | null) => void;

  // Loading states
  isGenerating: boolean;
  setIsGenerating: (generating: boolean) => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Authentication
  isAuthenticated: false,
  user: null,
  isLoading: false,
  
  setIsAuthenticated: (authenticated) => set({ isAuthenticated: authenticated }),
  setUser: (user) => set({ user }),
  
  login: async (email: string, password: string) => {
    set({ isLoading: true });
    
    // Simulation d'authentification
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Utilisateur de démonstration
    const mockUser: User = {
      id: '1',
      email,
      name: email.split('@')[0],
      plan: 'pro',
      tokensUsed: 2450000,
      tokensLimit: 10000000,
      subscription: {
        status: 'active',
        renewsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    };
    
    set({ 
      user: mockUser, 
      isAuthenticated: true, 
      isLoading: false 
    });
  },
  
  register: async (name: string, email: string, password: string) => {
    set({ isLoading: true });
    
    // Simulation d'inscription
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      plan: 'gratuit',
      tokensUsed: 0,
      tokensLimit: 2000000,
      subscription: {
        status: 'active',
        renewsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    };
    
    set({ 
      user: newUser, 
      isAuthenticated: true, 
      isLoading: false 
    });
  },
  
  logout: () => {
    set({ 
      user: null, 
      isAuthenticated: false,
      projects: [],
      currentProject: null,
      currentFile: null,
      chatMessages: []
    });
  },

  // Projects
  projects: [],
  currentProject: null,
  setCurrentProject: (project) => set({ currentProject: project }),
  addProject: (project) => set((state) => ({ 
    projects: [...state.projects, project],
    currentProject: project 
  })),
  updateProject: (projectId, updates) => set((state) => ({
    projects: state.projects.map(p => p.id === projectId ? { ...p, ...updates } : p),
    currentProject: state.currentProject?.id === projectId 
      ? { ...state.currentProject, ...updates } 
      : state.currentProject
  })),
  deleteProject: (projectId) => set((state) => ({
    projects: state.projects.filter(p => p.id !== projectId),
    currentProject: state.currentProject?.id === projectId ? null : state.currentProject
  })),

  // Files
  currentFile: null,
  setCurrentFile: (file) => set({ currentFile: file }),
  updateFileContent: (filePath, content) => set((state) => {
    if (!state.currentProject) return state;
    
    const updateFileInTree = (files: FileNode[]): FileNode[] => {
      return files.map(file => {
        if (file.path === filePath) {
          return { ...file, content };
        }
        if (file.children) {
          return { ...file, children: updateFileInTree(file.children) };
        }
        return file;
      });
    };

    const updatedProject = {
      ...state.currentProject,
      files: updateFileInTree(state.currentProject.files),
      lastModified: new Date()
    };

    return {
      currentProject: updatedProject,
      projects: state.projects.map(p => p.id === updatedProject.id ? updatedProject : p),
      currentFile: state.currentFile?.path === filePath 
        ? { ...state.currentFile, content } 
        : state.currentFile
    };
  }),

  // Chat
  chatMessages: [],
  addChatMessage: (message) => set((state) => ({
    chatMessages: [...state.chatMessages, message]
  })),
  clearChat: () => set({ chatMessages: [] }),

  // UI State
  sidebarCollapsed: false,
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  activeTab: 'editor',
  setActiveTab: (tab) => set({ activeTab: tab }),

  // Deployment
  deploymentStatus: null,
  setDeploymentStatus: (status) => set({ deploymentStatus: status }),

  // Loading
  isGenerating: false,
  setIsGenerating: (generating) => set({ isGenerating: generating })
}));