/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { AuthView } from './views/AuthView';
import { CollectionView } from './views/CollectionView';
import { GalleryView } from './views/GalleryView';
import { DetailView } from './views/DetailView';
import { Creator } from './types';
import { motion, AnimatePresence } from 'motion/react';

type ViewState = 'auth' | 'collection' | 'gallery' | 'detail';

export default function App() {
  const [view, setView] = React.useState<ViewState>('auth');
  const [activeTab, setActiveTab] = React.useState('creators');
  const [selectedCreator, setSelectedCreator] = React.useState<Creator | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const handleLogin = () => setView('collection');
  
  const handleCreatorSearch = (creator: Creator) => {
    setSelectedCreator(creator);
    setView('gallery');
  };

  const handleCreatorDetail = (creator: Creator) => {
    if (creator.isNew) {
      // Mock adding new creator logic
      return;
    }
    setSelectedCreator(creator);
    setView('detail');
  };

  const handleBack = () => {
    if (view === 'gallery' || view === 'detail') {
      setView('collection');
    }
  };

  if (view === 'auth') {
    return <AuthView onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-surface-container-lowest relative">
      <div className={`flex-1 flex flex-col h-full overflow-hidden transition-all duration-500 ${isSidebarOpen ? 'mr-64' : 'mr-0'}`}>
        <Header 
          title={selectedCreator ? (view === 'gallery' ? `搜索结果 · ${selectedCreator.name}` : `解析详情 · ${selectedCreator.name}`) : '素材检索'}
          showBack={view === 'gallery' || view === 'detail'}
          onBack={handleBack}
          quota="3 / 5 已收藏"
          onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        <main className="flex-1 overflow-y-auto custom-scrollbar pt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={view + (selectedCreator?.id || '')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {view === 'collection' && (
                <CollectionView 
                  onSearch={handleCreatorSearch} 
                  onDetail={handleCreatorDetail} 
                />
              )}
              {view === 'gallery' && selectedCreator && (
                <GalleryView creator={selectedCreator} />
              )}
              {view === 'detail' && selectedCreator && (
                <DetailView creator={selectedCreator} />
              )}
              {/* Fallback for other tabs */}
              {activeTab !== 'creators' && view === 'collection' && (
                <div className="flex flex-col items-center justify-center h-full opacity-30 gap-4">
                  <div className="w-20 h-20 rounded-full border-4 border-dashed border-primary" />
                  <p className="font-black uppercase tracking-[0.3em]">{activeTab} tab content coming soon</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <Sidebar 
        activeTab={activeTab} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onTabChange={(tab) => {
          setActiveTab(tab);
          if (tab === 'creators') setView('collection');
          // Other tabs would be implemented here
        }} 
      />
    </div>
  );
}

