import React, { useState } from 'react';
import { 
  Code, 
  Eye, 
  Terminal, 
  Play,
  Square,
  RotateCcw,
  ExternalLink
} from 'lucide-react';
import Editor from '@monaco-editor/react';
import { useStore } from '../store/useStore';

export const MainContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'code' | 'preview'>('code');
  const [terminalTab, setTerminalTab] = useState<'terminal' | 'problems'>('terminal');
  const [isTerminalExpanded, setIsTerminalExpanded] = useState(true);
  
  const { 
    currentFile, 
    updateFileContent,
    isAuthenticated,
    currentProject
  } = useStore();

  const handleEditorChange = (value: string | undefined) => {
    if (currentFile && value !== undefined) {
      updateFileContent(currentFile.path, value);
    }
  };

  const getLanguage = (filename: string): string => {
    const ext = filename.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'tsx':
      case 'ts':
        return 'typescript';
      case 'jsx':
      case 'js':
        return 'javascript';
      case 'vue':
        return 'vue';
      case 'css':
        return 'css';
      case 'html':
        return 'html';
      case 'json':
        return 'json';
      case 'md':
        return 'markdown';
      default:
        return 'plaintext';
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-900">
        <div className="text-center">
          <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-gray-900 font-bold text-xl">V</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Bienvenue sur Vany
          </h2>
          <p className="text-gray-400 mb-6 max-w-md">
            La plateforme IA pour créer des applications web modernes. 
            Connectez-vous pour commencer à développer.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-900">
      {/* Onglets principaux */}
      <div className="flex items-center justify-between bg-gray-800 border-b border-gray-700 px-4 py-2">
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center space-x-2 px-3 py-1 rounded text-sm ${
              activeTab === 'code' 
                ? 'bg-gray-700 text-white' 
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <Code className="w-4 h-4" />
            <span>Code</span>
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex items-center space-x-2 px-3 py-1 rounded text-sm ${
              activeTab === 'preview' 
                ? 'bg-gray-700 text-white' 
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Aperçu</span>
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <button className="p-1 text-gray-400 hover:text-white">
            <RotateCcw className="w-4 h-4" />
          </button>
          <button className="p-1 text-gray-400 hover:text-white">
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col">
        {activeTab === 'code' && (
          <div className="flex-1 flex flex-col">
            {currentFile ? (
              <div className="flex-1 flex flex-col">
                {/* Barre de fichier */}
                <div className="bg-gray-800 border-b border-gray-700 px-4 py-2 flex items-center justify-between">
                  <span className="text-gray-300 text-sm">{currentFile.name}</span>
                  <div className="text-xs text-gray-500">1</div>
                </div>
                
                {/* Éditeur */}
                <div className="flex-1">
                  <Editor
                    height="100%"
                    language={getLanguage(currentFile.name)}
                    value={currentFile.content || ''}
                    onChange={handleEditorChange}
                    theme="vs-dark"
                    options={{
                      minimap: { enabled: false },
                      fontSize: 14,
                      lineNumbers: 'on',
                      roundedSelection: false,
                      scrollBeyondLastLine: false,
                      readOnly: false,
                      automaticLayout: true,
                      wordWrap: 'on',
                      tabSize: 2,
                      insertSpaces: true,
                      folding: true,
                      lineDecorationsWidth: 10,
                      lineNumbersMinChars: 3,
                      glyphMargin: false,
                      scrollbar: {
                        vertical: 'visible',
                        horizontal: 'visible',
                        useShadows: false,
                        verticalHasArrows: false,
                        horizontalHasArrows: false,
                        verticalScrollbarSize: 10,
                        horizontalScrollbarSize: 10
                      }
                    }}
                  />
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <Code className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-300 mb-2">
                    Sélectionnez un fichier
                  </h3>
                  <p className="text-gray-500">
                    Choisissez un fichier dans l'explorateur pour commencer l'édition
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'preview' && (
          <div className="flex-1 bg-white">
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <Eye className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-700 mb-2">
                  Aperçu de l'application
                </h3>
                <p className="text-gray-500">
                  L'aperçu de votre application apparaîtra ici
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Terminal */}
        {isTerminalExpanded && (
          <div className="h-64 bg-gray-900 border-t border-gray-700 flex flex-col">
            {/* Onglets Terminal */}
            <div className="flex items-center justify-between bg-gray-800 border-b border-gray-700 px-4 py-1">
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setTerminalTab('terminal')}
                  className={`flex items-center space-x-2 px-3 py-1 rounded text-sm ${
                    terminalTab === 'terminal' 
                      ? 'bg-gray-700 text-white' 
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  <Terminal className="w-4 h-4" />
                  <span>Terminal</span>
                </button>
                <button
                  onClick={() => setTerminalTab('problems')}
                  className={`flex items-center space-x-2 px-3 py-1 rounded text-sm ${
                    terminalTab === 'problems' 
                      ? 'bg-gray-700 text-white' 
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  <span>Problèmes</span>
                </button>
              </div>
              
              <div className="flex items-center space-x-2">
                <button className="p-1 text-gray-400 hover:text-white">
                  <Play className="w-4 h-4" />
                </button>
                <button className="p-1 text-gray-400 hover:text-white">
                  <Square className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsTerminalExpanded(false)}
                  className="p-1 text-gray-400 hover:text-white"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Contenu Terminal */}
            <div className="flex-1 p-4 font-mono text-sm text-gray-300 overflow-y-auto">
              {terminalTab === 'terminal' && (
                <div className="space-y-1">
                  <div className="text-green-400">→ Browserslist: caniuse-lite is outdated. Please run:</div>
                  <div className="text-gray-400 ml-4">npx update-browserslist-db@latest</div>
                  <div className="text-gray-400 ml-4">Why you should do it regularly: https://github.com/browserslist/update-db#readme</div>
                  <div className="text-blue-400 mt-2">
                    <span className="text-green-400">✓</span> Ready in 1.2s
                  </div>
                  <div className="text-gray-400">
                    <span className="text-blue-400">Local:</span> http://localhost:5173/
                  </div>
                  <div className="text-gray-400">
                    <span className="text-blue-400">Network:</span> use --host to expose
                  </div>
                </div>
              )}
              
              {terminalTab === 'problems' && (
                <div className="text-gray-500">
                  Aucun problème détecté
                </div>
              )}
            </div>
          </div>
        )}

        {!isTerminalExpanded && (
          <div className="bg-gray-800 border-t border-gray-700 px-4 py-2">
            <button
              onClick={() => setIsTerminalExpanded(true)}
              className="flex items-center space-x-2 text-gray-400 hover:text-white text-sm"
            >
              <Terminal className="w-4 h-4" />
              <span>Terminal</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};