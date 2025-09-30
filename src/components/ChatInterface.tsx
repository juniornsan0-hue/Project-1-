import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader, Zap, Code, Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';
import { AIService } from '../services/aiService';
import { frameworks } from '../data/frameworks';

export const ChatInterface: React.FC = () => {
  const [input, setInput] = useState('');
  const [selectedFramework, setSelectedFramework] = useState('react');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { 
    chatMessages, 
    addChatMessage, 
    isGenerating, 
    setIsGenerating,
    currentProject,
    addProject,
    updateFileContent,
    currentFile,
    user,
    setUser,
    isAuthenticated
  } = useStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isGenerating || !isAuthenticated) return;

    const userMessage = {
      id: Date.now().toString(),
      type: 'user' as const,
      content: input,
      timestamp: new Date()
    };

    addChatMessage(userMessage);
    setInput('');
    setIsGenerating(true);

    try {
      const response = await AIService.generateCode(input, selectedFramework);
      
      // Mettre à jour les jetons utilisés
      if (user) {
        setUser({
          ...user,
          tokensUsed: user.tokensUsed + response.tokens
        });
      }

      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant' as const,
        content: response.explanation,
        timestamp: new Date(),
        tokens: response.tokens
      };

      addChatMessage(assistantMessage);

      // Si c'est une demande de création de nouveau projet
      if (input.toLowerCase().includes('créer') || input.toLowerCase().includes('construire')) {
        const framework = frameworks.find(f => f.id === selectedFramework) || frameworks[0];
        
        // Créer un nouveau projet
        const newProject = {
          id: Date.now().toString(),
          name: extractProjectName(input) || `App ${framework.name}`,
          framework,
          files: framework.template.files.map(file => ({
            ...file,
            content: file.name === 'App.tsx' || file.name === 'App.vue' || file.name === 'index.tsx' 
              ? response.code 
              : file.content
          })),
          createdAt: new Date(),
          lastModified: new Date()
        };
        
        addProject(newProject);
      } 
      // Si modification du fichier existant
      else if (currentFile && currentProject) {
        updateFileContent(currentFile.path, response.code);
      }

    } catch (error) {
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant' as const,
        content: 'Désolé, j\'ai rencontré une erreur lors du traitement de votre demande. Veuillez réessayer.',
        timestamp: new Date()
      };
      addChatMessage(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  const extractProjectName = (prompt: string): string | null => {
    const matches = prompt.match(/(?:créer|construire|faire)\s+(?:une?|un)?\s*([^.!?]+)/i);
    return matches ? matches[1].trim() : null;
  };

  const quickPrompts = [
    "Créer une page d'accueil moderne avec React",
    "Construire une app todo avec Vue.js",
    "Faire un tableau de bord avec Next.js",
    "Créer un blog avec Astro"
  ];

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
      {/* En-tête */}
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <h2 className="font-semibold text-gray-900">Assistant IA</h2>
        </div>
        
        {/* Sélecteur de Framework */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">
            Framework
          </label>
          <select
            value={selectedFramework}
            onChange={(e) => setSelectedFramework(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {frameworks.map((framework) => (
              <option key={framework.id} value={framework.id}>
                {framework.icon} {framework.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatMessages.length === 0 ? (
          <div className="text-center py-8">
            <Bot className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Commencez à Créer avec l'IA
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Décrivez ce que vous voulez construire et je générerai le code pour vous.
            </p>
            
            {/* Suggestions Rapides */}
            <div className="space-y-2">
              <p className="text-xs text-gray-500 font-medium">Essayez ceci :</p>
              {quickPrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => setInput(prompt)}
                  className="block w-full text-left px-3 py-2 text-xs bg-gray-50 hover:bg-gray-100 rounded-md text-gray-700 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          chatMessages.map((message) => (
            <div key={message.id} className="flex space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.type === 'user' 
                  ? 'bg-blue-100' 
                  : 'bg-gradient-to-r from-purple-100 to-blue-100'
              }`}>
                {message.type === 'user' ? (
                  <User className="w-4 h-4 text-blue-600" />
                ) : (
                  <Bot className="w-4 h-4 text-purple-600" />
                )}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-900">
                    {message.type === 'user' ? 'Vous' : 'Assistant IA'}
                  </span>
                  {message.tokens && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                      <Zap className="w-3 h-3 mr-1" />
                      {message.tokens} jetons
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-700 whitespace-pre-wrap">
                  {message.content}
                </div>
                <div className="text-xs text-gray-500">
                  {message.timestamp.toLocaleTimeString('fr-FR')}
                </div>
              </div>
            </div>
          ))
        )}
        
        {isGenerating && (
          <div className="flex space-x-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 flex items-center justify-center">
              <Bot className="w-4 h-4 text-purple-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-sm font-medium text-gray-900">Assistant IA</span>
                <Loader className="w-4 h-4 animate-spin text-blue-600" />
              </div>
              <div className="text-sm text-gray-600">
                Génération du code en cours...
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Saisie */}
      <div className="p-4 border-t border-gray-200">
        <form onSubmit={handleSubmit} className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Décrivez ce que vous voulez construire..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            disabled={isGenerating}
          />
          <button
            type="submit"
            disabled={!input.trim() || isGenerating}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isGenerating ? (
              <Loader className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </form>
        
        <div className="mt-2 text-xs text-gray-500 text-center">
          {user && (
            <span>
              {(user.tokensLimit - user.tokensUsed).toLocaleString()} jetons restants
            </span>
          )}
        </div>
      </div>
    </div>
  );
};