import { ChatMessage } from '../types';

// Réponses IA simulées pour différents types de requêtes
const aiResponses = {
  createApp: (framework: string, description: string) => ({
    code: generateAppCode(framework, description),
    explanation: `J'ai créé une application ${framework} basée sur votre description : "${description}". L'application inclut un design moderne avec Tailwind CSS, une mise en page responsive et suit les meilleures pratiques.`,
    tokens: Math.floor(Math.random() * 1000) + 500
  }),
  
  modifyCode: (request: string) => ({
    code: generateModificationCode(request),
    explanation: `J'ai modifié le code selon votre demande : "${request}". Les changements ont été appliqués et l'application a été mise à jour.`,
    tokens: Math.floor(Math.random() * 500) + 200
  }),
  
  fixError: (error: string) => ({
    code: generateFixCode(error),
    explanation: `J'ai identifié et corrigé l'erreur : "${error}". Le problème a été résolu et votre application devrait maintenant fonctionner correctement.`,
    tokens: Math.floor(Math.random() * 300) + 150
  }),
  
  addFeature: (feature: string) => ({
    code: generateFeatureCode(feature),
    explanation: `J'ai ajouté la fonctionnalité demandée : "${feature}". La nouvelle fonctionnalité a été intégrée dans votre application.`,
    tokens: Math.floor(Math.random() * 800) + 400
  })
};

function generateAppCode(framework: string, description: string): string {
  const components = {
    react: `import React, { useState } from 'react';
import { ChevronRight, Star, Users, Code, Zap, Menu, X } from 'lucide-react';

function App() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const features = [
    { icon: Code, title: 'Génération de Code', desc: 'Création de code alimentée par l\'IA' },
    { icon: Zap, title: 'Déploiement Instantané', desc: 'Déploiement en un clic' },
    { icon: Users, title: 'Collaboration', desc: 'Codage d\'équipe en temps réel' },
    { icon: Star, title: 'Qualité Premium', desc: 'Code prêt pour la production' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* En-tête */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ${description || 'Votre App'}
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <nav className="flex space-x-8">
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Fonctionnalités</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Tarifs</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Documentation</a>
              </nav>
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-200 transform hover:scale-105">
                Commencer
              </button>
            </div>

            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Section Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-800 mb-6">
              🚀 Nouveau : IA Avancée disponible
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            ${description || 'Créez des Apps'}
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Extraordinaires
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Découvrez la puissance du développement assisté par IA. Créez, déployez et faites évoluer 
            vos applications avec une rapidité et une qualité sans précédent.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center text-lg font-semibold">
              Commencer Gratuitement <ChevronRight className="ml-2 w-5 h-5" />
            </button>
            <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl hover:bg-gray-50 transition-all duration-200 text-lg font-semibold">
              Voir la Démo
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">10M+</div>
              <div className="text-gray-600">Lignes de code générées</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">50K+</div>
              <div className="text-gray-600">Développeurs actifs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">99.9%</div>
              <div className="text-gray-600">Temps de disponibilité</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">24/7</div>
              <div className="text-gray-600">Support disponible</div>
            </div>
          </div>
        </div>
      </section>

      {/* Fonctionnalités */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Fonctionnalités Puissantes
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tout ce dont vous avez besoin pour créer des applications modernes
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group p-8 rounded-2xl border border-gray-200 hover:shadow-xl hover:border-blue-300 transition-all duration-300 cursor-pointer bg-gradient-to-br from-white to-gray-50"
                onClick={() => setActiveFeature(index)}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Prêt à Révolutionner Votre Développement ?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Rejoignez des milliers de développeurs qui utilisent déjà notre plateforme
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-200 transform hover:scale-105 text-lg font-semibold">
            Commencer Maintenant
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg"></div>
                <span className="text-xl font-bold">Vany</span>
              </div>
              <p className="text-gray-400">
                La plateforme IA pour le développement moderne
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produit</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Fonctionnalités</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tarifs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">À propos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carrières</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Centre d'aide</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Statut</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>© 2025 Vany. Créé avec l'assistance de l'IA.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;`,
    
    vue: `<template>
  <div class="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
    <!-- En-tête -->
    <header class="bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 bg-gradient-to-r from-green-600 to-blue-600 rounded-xl flex items-center justify-center">
              <span class="text-white font-bold text-lg">V</span>
            </div>
            <span class="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              App Vue
            </span>
          </div>
          <button class="bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-200 transform hover:scale-105">
            Commencer
          </button>
        </div>
      </div>
    </header>

    <!-- Section Hero -->
    <section class="py-20 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto text-center">
        <h1 class="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          {{ title }}
        </h1>
        <p class="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
          Créé avec Vue.js et la puissance de l'IA. Découvrez des applications réactives et performantes.
        </p>
        <button 
          @click="startBuilding"
          class="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-200 transform hover:scale-105 text-lg font-semibold"
        >
          Commencer à Créer
        </button>
      </div>
    </section>

    <!-- Fonctionnalités -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl font-bold text-center text-gray-900 mb-16">
          Fonctionnalités Vue.js
        </h2>
        <div class="grid md:grid-cols-3 gap-8">
          <div v-for="feature in features" :key="feature.title" class="text-center p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-300">
            <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span class="text-3xl">{{ feature.icon }}</span>
            </div>
            <h3 class="text-2xl font-semibold text-gray-900 mb-4">{{ feature.title }}</h3>
            <p class="text-gray-600 leading-relaxed">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const title = ref('${description || 'Application Vue.js'}')

const features = ref([
  {
    icon: '⚡',
    title: 'Réactif',
    description: 'Liaison de données réactive efficace'
  },
  {
    icon: '🎯',
    title: 'Basé sur les Composants',
    description: 'Architecture de composants réutilisables'
  },
  {
    icon: '🔧',
    title: 'Flexible',
    description: 'Adaptable à tout type de projet'
  }
])

const startBuilding = () => {
  alert('Créons quelque chose d\\'extraordinaire avec Vue !')
}
</script>`
  };

  return components[framework] || components.react;
}

function generateModificationCode(request: string): string {
  if (request.toLowerCase().includes('couleur') || request.toLowerCase().includes('thème')) {
    return `// Modification de couleur/thème appliquée
const theme = {
  primary: '#3B82F6',
  secondary: '#8B5CF6',
  accent: '#10B981',
  background: '#F8FAFC'
};

// Composant mis à jour avec les nouvelles couleurs
className="bg-gradient-to-r from-blue-500 to-purple-600 text-white"`;
  }
  
  if (request.toLowerCase().includes('bouton') || request.toLowerCase().includes('clic')) {
    return `// Fonctionnalité de bouton ajoutée
const handleClick = () => {
  console.log('Bouton cliqué !');
  // Ajoutez votre logique personnalisée ici
};

<button 
  onClick={handleClick}
  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors"
>
  Cliquez-moi
</button>`;
  }

  return `// Modification du code appliquée basée sur : "${request}"
// Les changements ont été implémentés avec succès`;
}

function generateFixCode(error: string): string {
  return `// Correction d'erreur appliquée pour : "${error}"
// Corrections courantes :
// - Ajout des imports manquants
// - Correction des erreurs de syntaxe  
// - Résolution des problèmes de types
// - Mise à jour des dépendances

// L'erreur a été résolue`;
}

function generateFeatureCode(feature: string): string {
  if (feature.toLowerCase().includes('formulaire')) {
    return `// Fonctionnalité de formulaire ajoutée
import { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulaire soumis:', formData);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Nom
        </label>
        <input
          type="text"
          value={formData.nom}
          onChange={(e) => setFormData({...formData, nom: e.target.value})}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
        />
      </div>
      <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Envoyer
      </button>
    </form>
  );
};`;
  }

  return `// Fonctionnalité "${feature}" a été ajoutée
// Détails d'implémentation générés selon votre demande`;
}

export class AIService {
  static async generateCode(prompt: string, framework: string = 'react'): Promise<{
    code: string;
    explanation: string;
    tokens: number;
  }> {
    // Simulation du délai de l'API
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000));

    // Déterminer le type de requête
    if (prompt.toLowerCase().includes('créer') || prompt.toLowerCase().includes('construire') || prompt.toLowerCase().includes('app')) {
      return aiResponses.createApp(framework, prompt);
    } else if (prompt.toLowerCase().includes('corriger') || prompt.toLowerCase().includes('erreur')) {
      return aiResponses.fixError(prompt);
    } else if (prompt.toLowerCase().includes('ajouter') || prompt.toLowerCase().includes('fonctionnalité')) {
      return aiResponses.addFeature(prompt);
    } else {
      return aiResponses.modifyCode(prompt);
    }
  }

  static async analyzeCode(code: string): Promise<{
    suggestions: string[];
    errors: string[];
    quality: number;
  }> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      suggestions: [
        'Considérez ajouter la gestion d\'erreurs pour une meilleure expérience utilisateur',
        'Extrayez les styles répétés dans des classes CSS ou des constantes',
        'Ajoutez des types TypeScript pour une meilleure sécurité de type',
        'Implémentez des états de chargement pour les opérations asynchrones'
      ],
      errors: [],
      quality: Math.floor(Math.random() * 30) + 70 // 70-100
    };
  }

  static async optimizeCode(code: string): Promise<{
    optimizedCode: string;
    improvements: string[];
    tokens: number;
  }> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return {
      optimizedCode: code + '\n\n// Le code a été optimisé pour les performances et la maintenabilité',
      improvements: [
        'Réduction de la taille du bundle de 15%',
        'Amélioration des performances de rendu',
        'Ajout de la mémorisation pour les opérations coûteuses',
        'Optimisation des re-rendus de composants'
      ],
      tokens: 300
    };
  }
}