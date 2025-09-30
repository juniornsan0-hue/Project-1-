import { useEffect } from 'react';
import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { MainContent } from './components/MainContent';
import { useStore } from './store/useStore';

function App() {
  const { isAuthenticated } = useStore();

  // Initialiser avec un projet de démonstration au premier chargement pour les utilisateurs connectés
  useEffect(() => {
    const { projects, addProject, isAuthenticated } = useStore.getState();
    
    if (isAuthenticated && projects.length === 0) {
      // Créer un projet de démonstration
      const demoProject = {
        id: 'demo-1',
        name: 'Plateforme de développement d\'IA Vany.new',
        framework: {
          id: 'react',
          name: 'React',
          description: 'Une bibliothèque JavaScript pour créer des interfaces utilisateur',
          icon: '⚛️',
          template: {
            files: [],
            dependencies: [],
            scripts: {}
          }
        },
        files: [
          {
            id: '1',
            name: '.vany',
            type: 'folder' as const,
            path: '.vany',
            children: []
          },
          {
            id: '2',
            name: 'src',
            type: 'folder' as const,
            path: 'src',
            children: []
          },
          {
            id: '3',
            name: '.gitignore',
            type: 'file' as const,
            path: '.gitignore',
            language: 'plaintext',
            content: `# Dependencies
node_modules/
.pnp
.pnp.js

# Testing
/coverage

# Production
/build
/dist

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*`
          },
          {
            id: '4',
            name: 'eslint.config.js',
            type: 'file' as const,
            path: 'eslint.config.js',
            language: 'javascript',
            content: `import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  }
);`
          },
          {
            id: '5',
            name: 'index.html',
            type: 'file' as const,
            path: 'index.html',
            language: 'html',
            content: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vite + React + TS</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`
          },
          {
            id: '6',
            name: 'package-lock.json',
            type: 'file' as const,
            path: 'package-lock.json',
            language: 'json',
            content: '{}'
          },
          {
            id: '7',
            name: 'package.json',
            type: 'file' as const,
            path: 'package.json',
            language: 'json',
            content: `{
  "name": "vite-react-typescript-starter",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.66",
    "@types/react-dom": "^18.2.22",
    "@typescript-eslint/eslint-plugin": "^7.2.0",
    "@typescript-eslint/parser": "^7.2.0",
    "@vitejs/plugin-react": "^4.2.1",
    "eslint": "^8.57.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.6",
    "typescript": "^5.2.2",
    "vite": "^5.2.0"
  }
}`
          },
          {
            id: '8',
            name: 'postcss.config.js',
            type: 'file' as const,
            path: 'postcss.config.js',
            language: 'javascript',
            content: `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};`
          },
          {
            id: '9',
            name: 'tailwind.config.js',
            type: 'file' as const,
            path: 'tailwind.config.js',
            language: 'javascript',
            content: `/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
};`
          },
          {
            id: '10',
            name: 'tsconfig.app.json',
            type: 'file' as const,
            path: 'tsconfig.app.json',
            language: 'json',
            content: `{
  "compilerOptions": {
    "composite": true,
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}`
          },
          {
            id: '11',
            name: 'tsconfig.json',
            type: 'file' as const,
            path: 'tsconfig.json',
            language: 'json',
            content: `{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}`
          },
          {
            id: '12',
            name: 'tsconfig.node.json',
            type: 'file' as const,
            path: 'tsconfig.node.json',
            language: 'json',
            content: `{
  "compilerOptions": {
    "composite": true,
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "noEmit": true
  },
  "include": ["vite.config.ts"]
}`
          },
          {
            id: '13',
            name: 'vite.config.ts',
            type: 'file' as const,
            path: 'vite.config.ts',
            language: 'typescript',
            content: `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
})`
          }
        ],
        createdAt: new Date(),
        lastModified: new Date()
      };
      
      addProject(demoProject);
    }
  }, [isAuthenticated]);

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      <TopBar />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <MainContent />
      </div>
    </div>
  );
}

export default App;