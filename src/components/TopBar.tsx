import React, { useState } from 'react';
import { 
  Settings, 
  Download, 
  Share2,
  ChevronDown,
  LogOut,
  User,
  Crown
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { AuthModal } from './AuthModal';

export const TopBar: React.FC = () => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  const { user, isAuthenticated, logout } = useStore();

  const handleAuthClick = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
  };

  return (
    <>
      <div className="h-12 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4">
        {/* Section Gauche */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
              <span className="text-black font-bold text-sm">V</span>
            </div>
            <span className="text-white font-semibold">vany</span>
          </div>
          
          {isAuthenticated && (
            <div className="text-gray-300 text-sm">
              Plateforme de développement d'IA Vany.new
            </div>
          )}
        </div>

        {/* Section Droite */}
        <div className="flex items-center space-x-2">
          {!isAuthenticated ? (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleAuthClick('login')}
                className="px-3 py-1 text-gray-300 hover:text-white text-sm transition-colors"
              >
                Se connecter
              </button>
              <button
                onClick={() => handleAuthClick('register')}
                className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
              >
                S'inscrire
              </button>
            </div>
          ) : (
            <>
              <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors">
                <Settings className="w-4 h-4" />
              </button>
              
              <button className="flex items-center space-x-1 px-3 py-1 text-gray-300 hover:text-white hover:bg-gray-700 rounded text-sm transition-colors">
                <Download className="w-4 h-4" />
                <span>Exporter</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              
              <button className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                <Share2 className="w-4 h-4" />
                <span>Déployer</span>
              </button>

              {/* Menu Utilisateur */}
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-1 text-gray-300 hover:bg-gray-700 rounded transition-colors"
                >
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-3 h-3 text-white" />
                  </div>
                  <ChevronDown className="w-3 h-3" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg border border-gray-700 py-2 z-50">
                    <div className="px-3 py-2 border-b border-gray-700">
                      <div className="text-sm font-medium text-white">{user?.name}</div>
                      <div className="text-xs text-gray-400 flex items-center">
                        {user?.plan === 'pro' && <Crown className="w-3 h-3 mr-1 text-yellow-500" />}
                        Plan {user?.plan}
                      </div>
                    </div>
                    
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-red-400 hover:bg-gray-700"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Se déconnecter</span>
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </>
  );
};