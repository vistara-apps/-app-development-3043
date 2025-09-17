import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Map, List, MessageCircle } from 'lucide-react';

const AppShell = ({ children, activeView, onViewChange }) => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-surface shadow-card border-b border-gray-200">
        <div className="w-full px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <h1 className="text-lg font-semibold text-foreground">GigDrop</h1>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Bottom Navigation */}
      {onViewChange && (
        <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200 shadow-modal">
          <div className="flex">
            <button
              onClick={() => onViewChange('map')}
              className={`flex-1 py-3 px-4 text-center transition-colors duration-200 ${
                activeView === 'map' 
                  ? 'text-primary bg-blue-50' 
                  : 'text-muted hover:text-foreground'
              }`}
            >
              <Map className="w-5 h-5 mx-auto mb-1" />
              <span className="text-xs font-medium">Map</span>
            </button>
            <button
              onClick={() => onViewChange('list')}
              className={`flex-1 py-3 px-4 text-center transition-colors duration-200 ${
                activeView === 'list' 
                  ? 'text-primary bg-blue-50' 
                  : 'text-muted hover:text-foreground'
              }`}
            >
              <List className="w-5 h-5 mx-auto mb-1" />
              <span className="text-xs font-medium">List</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
};

export default AppShell;