import React, { useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { 
  Play, 
  Download, 
  Share, 
  Globe, 
  Terminal, 
  Eye, 
  Code,
  Maximize2,
  RotateCcw
} from 'lucide-react';
import { useStore } from '../store/useStore';

export const CodeEditor: React.FC = () => {
  const { 
    currentFile, 
    updateFileContent, 
    activeTab, 
    setActiveTab,
    currentProject,
    deploymentStatus,
    setDeploymentStatus,
    isAuthenticated
  } = useStore();

  const handleEditorChange = (value: string | undefined) => {
    if (currentFile && value !== undefined) {
      updateFileContent(currentFile.path, value);
    }
  };

  const handleDeploy = async () => {
    if (!currentProject) return;

    setDeploymentStatus({
      id: Date.now().toString(),
      status: 'pending',
      logs: ['Démarrage du déploiement...']
    });

    // Simulation du processus de déploiement
    setTimeout(() => {
      setDeploymentStatus({
        id: Date.now().toString(),
        status: 'building',
        logs: ['Construction du projet...', 'Installation des dépendances...']
      });
    }, 1000);

    setTimeout(() => {
      setDeploymentStatus({
        id: Date.now().toString(),
        status: 'deployed',
        url: `https://${currentProject.name.toLowerCase().replace(/\s+/g, '-')}-demo.netlify.app`,
        logs: ['Construction terminée !', 'Déployé avec succès !']
      });
    }, 5000);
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
      case 'astro':
        return 'astro';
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
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Code className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Bienvenue sur Vany
          </h2>
          <p className="text-gray-600 mb-6">
            La plateforme IA pour créer des applications web modernes. 
            Connectez-vous pour commencer à développer avec l'assistance de l'intelligence artificielle.
          </p>
          <div className="space-y-3">
            <div className="flex items-center text-sm text-gray-600">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Génération de code IA
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Éditeur intégré
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Déploiement en un clic
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!currentProject) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Code className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Aucun Projet Sélectionné
          </h3>
          <p className="text-gray-600">
            Créez un nouveau projet ou sélectionnez un projet existant pour commencer à coder.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* En-tête */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center space-x-4">
          <h2 className="font-semibold text-gray-900">
            {currentProject.name}
          </h2>
          <div className="flex items-center space-x-1 bg-white rounded-lg p-1 border">
            <button
              onClick={() => setActiveTab('editor')}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                activeTab === 'editor' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Code className="w-4 h-4 inline mr-1" />
              Éditeur
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                activeTab === 'preview' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Eye className="w-4 h-4 inline mr-1" />
              Aperçu
            </button>
            <button
              onClick={() => setActiveTab('terminal')}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                activeTab === 'terminal' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Terminal className="w-4 h-4 inline mr-1" />
              Terminal
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button className="px-3 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors flex items-center space-x-1">
            <Play className="w-4 h-4" />
            <span>Exécuter</span>
          </button>
          <button 
            onClick={handleDeploy}
            disabled={deploymentStatus?.status === 'pending' || deploymentStatus?.status === 'building'}
            className="px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center space-x-1"
          >
            <Globe className="w-4 h-4" />
            <span>
              {deploymentStatus?.status === 'pending' ? 'Déploiement...' : 
               deploymentStatus?.status === 'building' ? 'Construction...' : 'Déployer'}
            </span>
          </button>
          <button className="px-3 py-2 text-sm border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors flex items-center space-x-1">
            <Share className="w-4 h-4" />
            <span>Partager</span>
          </button>
        </div>
      </div>

      {/* Contenu */}
      <div className="flex-1 flex">
        {activeTab === 'editor' && (
          <div className="flex-1">
            {currentFile ? (
              <div className="h-full flex flex-col">
                <div className="px-4 py-2 bg-gray-100 border-b border-gray-200 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    {currentFile.name}
                  </span>
                  <div className="flex items-center space-x-2">
                    <button className="p-1 text-gray-400 hover:text-gray-600">
                      <Maximize2 className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-gray-400 hover:text-gray-600">
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                </div>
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
                      tabSize: 2
                    }}
                  />
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center">
                <div className="text-center">
                  <Code className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">Sélectionnez un fichier pour commencer l'édition</p>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'preview' && (
          <div className="flex-1 bg-white">
            <div className="h-full flex items-center justify-center border-2 border-dashed border-gray-300 m-4 rounded-lg">
              <div className="text-center">
                <Eye className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aperçu en Direct
                </h3>
                <p className="text-gray-600 mb-4">
                  L'aperçu de votre application apparaîtra ici lors de l'exécution.
                </p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  Démarrer l'Aperçu
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'terminal' && (
          <div className="flex-1 bg-gray-900 text-white">
            <div className="p-4 font-mono text-sm">
              <div className="text-green-400 mb-2">$ npm run dev</div>
              <div className="text-gray-300">
                <div>Local:   http://localhost:5173/</div>
                <div>Network: utilisez --host pour exposer</div>
                <div className="text-blue-400 mt-2">
                  prêt en 847ms.
                </div>
              </div>
              
              {deploymentStatus && (
                <div className="mt-4 border-t border-gray-700 pt-4">
                  <div className="text-blue-400 mb-2">Statut du Déploiement :</div>
                  {deploymentStatus.logs.map((log, index) => (
                    <div key={index} className="text-gray-300">
                      {log}
                    </div>
                  ))}
                  {deploymentStatus.status === 'deployed' && deploymentStatus.url && (
                    <div className="mt-2">
                      <span className="text-green-400">✓ Déployé sur : </span>
                      <a 
                        href={deploymentStatus.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline"
                      >
                        {deploymentStatus.url}
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};