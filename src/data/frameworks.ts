import { Framework } from '../types';

export const frameworks: Framework[] = [
  {
    id: 'react',
    name: 'React',
    description: 'Une bibliothèque JavaScript pour créer des interfaces utilisateur',
    icon: '⚛️',
    template: {
      files: [
        {
          id: '1',
          name: 'src',
          type: 'folder',
          path: 'src',
          children: [
            {
              id: '2',
              name: 'App.tsx',
              type: 'file',
              language: 'typescript',
              path: 'src/App.tsx',
              content: `import React from 'react';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Bienvenue sur React !
        </h1>
        <p className="text-gray-600">
          Votre application a été générée avec succès. Commencez à éditer pour voir les changements.
        </p>
      </div>
    </div>
  );
}

export default App;`
            },
            {
              id: '3',
              name: 'main.tsx',
              type: 'file',
              language: 'typescript',
              path: 'src/main.tsx',
              content: `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);`
            },
            {
              id: '4',
              name: 'index.css',
              type: 'file',
              language: 'css',
              path: 'src/index.css',
              content: `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

* {
  box-sizing: border-box;
}`
            }
          ]
        },
        {
          id: '5',
          name: 'package.json',
          type: 'file',
          language: 'json',
          path: 'package.json',
          content: `{
  "name": "react-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "tailwindcss": "^3.4.1",
    "autoprefixer": "^10.4.18",
    "postcss": "^8.4.35",
    "vite": "^5.4.2",
    "typescript": "^5.5.3"
  }
}`
        }
      ],
      dependencies: ['react', 'react-dom', '@vitejs/plugin-react'],
      scripts: {
        'dev': 'vite',
        'build': 'vite build',
        'preview': 'vite preview'
      }
    }
  },
  {
    id: 'vue',
    name: 'Vue.js',
    description: 'Le framework JavaScript progressif',
    icon: '🟢',
    template: {
      files: [
        {
          id: '1',
          name: 'src',
          type: 'folder',
          path: 'src',
          children: [
            {
              id: '2',
              name: 'App.vue',
              type: 'file',
              language: 'vue',
              path: 'src/App.vue',
              content: `<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <div class="bg-white p-8 rounded-lg shadow-md">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">
        Bienvenue sur Vue.js !
      </h1>
      <p class="text-gray-600">
        Votre application a été générée avec succès. Commencez à éditer pour voir les changements.
      </p>
    </div>
  </div>
</template>

<script setup>
// Votre logique Vue.js ici
</script>

<style scoped>
/* Styles du composant */
</style>`
            }
          ]
        }
      ],
      dependencies: ['vue'],
      scripts: {
        'dev': 'vite',
        'build': 'vite build',
        'preview': 'vite preview'
      }
    }
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    description: 'Le framework React pour la production',
    icon: '▲',
    template: {
      files: [
        {
          id: '1',
          name: 'pages',
          type: 'folder',
          path: 'pages',
          children: [
            {
              id: '2',
              name: 'index.tsx',
              type: 'file',
              language: 'typescript',
              path: 'pages/index.tsx',
              content: `import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Application Next.js</title>
        <meta name="description" content="Généré par Vany" />
      </Head>

      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Bienvenue sur Next.js !
          </h1>
          <p className="text-gray-600">
            Votre application a été générée avec succès. Commencez à éditer pour voir les changements.
          </p>
        </div>
      </div>
    </>
  );
}`
            }
          ]
        }
      ],
      dependencies: ['next', 'react', 'react-dom'],
      scripts: {
        'dev': 'next dev',
        'build': 'next build',
        'start': 'next start'
      }
    }
  },
  {
    id: 'astro',
    name: 'Astro',
    description: 'Créez des sites web plus rapides avec moins de JavaScript côté client',
    icon: '🚀',
    template: {
      files: [
        {
          id: '1',
          name: 'src',
          type: 'folder',
          path: 'src',
          children: [
            {
              id: '2',
              name: 'pages',
              type: 'folder',
              path: 'src/pages',
              children: [
                {
                  id: '3',
                  name: 'index.astro',
                  type: 'file',
                  language: 'astro',
                  path: 'src/pages/index.astro',
                  content: `---
// Script du composant (s'exécute au moment de la construction)
const title = 'Bienvenue sur Astro !';
---

<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width" />
    <meta name="generator" content={Astro.generator} />
    <title>{title}</title>
  </head>
  <body>
    <div class="min-h-screen bg-gray-100 flex items-center justify-center">
      <div class="bg-white p-8 rounded-lg shadow-md">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">
          {title}
        </h1>
        <p class="text-gray-600">
          Votre application a été générée avec succès. Commencez à éditer pour voir les changements.
        </p>
      </div>
    </div>
  </body>
</html>`
                }
              ]
            }
          ]
        }
      ],
      dependencies: ['astro'],
      scripts: {
        'dev': 'astro dev',
        'build': 'astro build',
        'preview': 'astro preview'
      }
    }
  }
];