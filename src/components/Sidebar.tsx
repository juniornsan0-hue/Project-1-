import React, { useState } from 'react';
import { 
  MessageSquare, 
  Folder, 
  Search,
  ChevronRight,
  ChevronDown,
  File,
  FileText,
  Settings,
  Code,
  Package,
  Globe,
  Database,
  Wrench
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { FileNode } from '../types';

export const Sidebar: React.FC = () => {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['.vany', 'src']));
  const [activeTab, setActiveTab] = useState<'chat' | 'files'>('chat');
  
  const { 
    currentProject, 
    currentFile,
    setCurrentFile,
    chatMessages,
    addChatMessage,
    isGenerating,
    setIsGenerating,
    user,
    isAuthenticated
  } = useStore();

  const [chatInput, setChatInput] = useState('');

  const toggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId);
    } else {
      newExpanded.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  const handleFileSelect = (file: FileNode) => {
    if (file.type === 'file') {
      setCurrentFile(file);
    } else {
      toggleFolder(file.id);
    }
  };

  const getFileIcon = (fileName: string, type: 'file' | 'folder') => {
    if (type === 'folder') {
      return <Folder className="w-4 h-4 text-blue-400" />;
    }
    
    const ext = fileName.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'js':
      case 'jsx':
      case 'ts':
      case 'tsx':
        return <Code className="w-4 h-4 text-yellow-400" />;
      case 'json':
        return <Database className="w-4 h-4 text-green-400" />;
      case 'html':
        return <Globe className="w-4 h-4 text-orange-400" />;
      case 'css':
        return <FileText className="w-4 h-4 text-blue-400" />;
      case 'md':
        return <FileText className="w-4 h-4 text-gray-400" />;
      default:
        return <File className="w-4 h-4 text-gray-400" />;
    }
  };

  const renderFileTree = (files: FileNode[], depth = 0) => {
    return files.map((file) => (
      <div key={file.id}>
        <div
          className={`flex items-center space-x-2 px-2 py-1 rounded cursor-pointer hover:bg-gray-700 ${
            currentFile?.id === file.id ? 'bg-gray-600' : ''
          }`}
          style={{ paddingLeft: `${8 + depth * 16}px` }}
          onClick={() => handleFileSelect(file)}
        >
          {file.type === 'folder' && (
            <div className="w-4 h-4 flex items-center justify-center">
              {expandedFolders.has(file.id) ? (
                <ChevronDown className="w-3 h-3 text-gray-400" />
              ) : (
                <ChevronRight className="w-3 h-3 text-gray-400" />
              )}
            </div>
          )}
          {getFileIcon(file.name, file.type)}
          <span className="text-sm text-gray-300 truncate">{file.name}</span>
        </div>
        {file.type === 'folder' && file.children && expandedFolders.has(file.id) && (
          <div>
            {renderFileTree(file.children, depth + 1)}
          </div>
        )}
      </div>
    ));
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isGenerating || !isAuthenticated) return;

    const userMessage = {
      id: Date.now().toString(),
      type: 'user' as const,
      content: chatInput,
      timestamp: new Date()
    };

    addChatMessage(userMessage);
    setChatInput('');
    setIsGenerating(true);

    // Simulation de réponse IA
    setTimeout(() => {
      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant' as const,
        content: `J'ai importé votre projet dans Vany. Cela peut prendre un moment, le temps que je configure tout. Une fois prêt, vous pourrez explorer et interagir avec votre code.

**Importation du projet Vany**

✅ Importer \`sh-11preedx\`
✅ Installer les dépendances

\`\`\`bash
npm install
\`\`\`

> Démarrer l'application

\`\`\`bash
npm run dev
\`\`\`

J'ai importé votre projet avec succès. Je suis prêt à vous aider à analyser et à améliorer votre code.`,
        timestamp: new Date(),
        tokens: 450
      };
      addChatMessage(assistantMessage);
      setIsGenerating(false);
    }, 3000);
  };

  if (!isAuthenticated) {
    return (
      <div className="w-80 bg-gray-900 border-r border-gray-700 flex items-center justify-center">
        <div className="text-center p-6">
          <MessageSquare className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 text-sm">Connectez-vous pour accéder au chat IA</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-gray-900 border-r border-gray-700 flex flex-col">
      {/* Onglets */}
      <div className="flex border-b border-gray-700">
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-sm ${
            activeTab === 'chat' 
              ? 'text-white border-b-2 border-blue-500' 
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Chat</span>
        </button>
        <button
          onClick={() => setActiveTab('files')}
          className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-sm ${
            activeTab === 'files' 
              ? 'text-white border-b-2 border-blue-500' 
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          <Folder className="w-4 h-4" />
          <span>Fichiers</span>
        </button>
      </div>

      {/* Contenu Chat */}
      {activeTab === 'chat' && (
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400 text-sm mb-4">
                  Comment Vany peut-il vous aider aujourd'hui ?
                </p>
              </div>
            ) : (
              chatMessages.map((message) => (
                <div key={message.id} className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      message.type === 'user' ? 'bg-blue-600' : 'bg-gray-700'
                    }`}>
                      {message.type === 'user' ? (
                        <User className="w-3 h-3 text-white" />
                      ) : (
                        <span className="text-white font-bold text-xs">V</span>
                      )}
                    </div>
                    <span className="text-sm font-medium text-gray-300">
                      {message.type === 'user' ? 'Vous' : 'Vany'}
                    </span>
                  </div>
                  <div className="ml-8 text-sm text-gray-300 whitespace-pre-wrap">
                    {message.content}
                  </div>
                </div>
              ))
            )}
            
            {isGenerating && (
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center">
                    <span className="text-white font-bold text-xs">V</span>
                  </div>
                  <span className="text-sm font-medium text-gray-300">Vany</span>
                </div>
                <div className="ml-8 text-sm text-gray-400">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Chat */}
          <div className="p-4 border-t border-gray-700">
            <form onSubmit={handleChatSubmit}>
              <div className="relative">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Comment Vany peut-il vous aider aujourd'hui ?"
                  className="w-full bg-gray-800 text-white placeholder-gray-400 rounded-lg px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  disabled={isGenerating}
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isGenerating}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Contenu Fichiers */}
      {activeTab === 'files' && (
        <div className="flex-1 flex flex-col">
          {/* Barre de recherche */}
          <div className="p-3 border-b border-gray-700">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Recherche"
                className="w-full bg-gray-800 text-white placeholder-gray-400 rounded px-10 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>

          {/* Arbre de fichiers */}
          <div className="flex-1 overflow-y-auto p-2">
            {currentProject ? (
              <div className="space-y-1">
                {renderFileTree(currentProject.files)}
              </div>
            ) : (
              <div className="text-center py-8">
                <Folder className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">Aucun projet sélectionné</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};