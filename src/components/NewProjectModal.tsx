import React, { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { frameworks } from '../data/frameworks';
import { useStore } from '../store/useStore';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewProjectModal: React.FC<NewProjectModalProps> = ({ isOpen, onClose }) => {
  const [projectName, setProjectName] = useState('');
  const [selectedFramework, setSelectedFramework] = useState(frameworks[0].id);
  const [description, setDescription] = useState('');
  const { addProject } = useStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const framework = frameworks.find(f => f.id === selectedFramework) || frameworks[0];
    
    const newProject = {
      id: Date.now().toString(),
      name: projectName || `App ${framework.name}`,
      framework,
      files: framework.template.files,
      createdAt: new Date(),
      lastModified: new Date()
    };
    
    addProject(newProject);
    onClose();
    
    // Réinitialiser le formulaire
    setProjectName('');
    setSelectedFramework(frameworks[0].id);
    setDescription('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Créer un Nouveau Projet</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom du Projet
            </label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="Mon App Géniale"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Choisir un Framework
            </label>
            <div className="grid grid-cols-2 gap-3">
              {frameworks.map((framework) => (
                <label
                  key={framework.id}
                  className={`relative flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedFramework === framework.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    value={framework.id}
                    checked={selectedFramework === framework.id}
                    onChange={(e) => setSelectedFramework(e.target.value)}
                    className="sr-only"
                  />
                  <span className="text-2xl">{framework.icon}</span>
                  <div>
                    <div className="font-medium text-gray-900">{framework.name}</div>
                    <div className="text-sm text-gray-600">{framework.description}</div>
                  </div>
                  {selectedFramework === framework.id && (
                    <div className="absolute top-2 right-2 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  )}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description (Optionnel)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Décrivez ce que vous voulez construire..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Créer le Projet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};