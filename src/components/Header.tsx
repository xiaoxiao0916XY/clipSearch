/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Bell, Search, History, Settings, ChevronLeft, Menu } from 'lucide-react';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  currentPage?: string;
  quota?: string;
  onMenuToggle?: () => void;
}

export function Header({ title = '素材检索', showBack, onBack, currentPage = 'collection', quota, onMenuToggle }: HeaderProps) {
  return (
    <header className="fixed top-0 z-50 h-16 w-full flex justify-between items-center px-6 bg-surface-container-lowest/80 backdrop-blur-xl border-b border-outline-variant/10">
      <div className="flex items-center gap-8">
        {showBack ? (
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="p-2 text-on-surface-variant hover:text-on-surface transition-colors rounded-full hover:bg-surface-container"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-2">
              <span className="text-on-surface-variant text-sm font-medium">Library</span>
              <span className="text-outline-variant text-[10px]">/</span>
              <span className="text-primary font-bold text-lg tracking-tight">{title}</span>
            </div>
          </div>
        ) : (
          <>
            <span className="text-xl font-black tracking-tighter text-primary">{title}</span>
            <nav className="hidden md:flex gap-6">
              <button className={`text-sm transition-colors ${currentPage === 'browse' ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-primary'}`}>浏览</button>
              <button className={`text-sm transition-colors ${currentPage === 'collection' ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-primary'}`}>收藏</button>
              <button className={`text-sm transition-colors ${currentPage === 'tools' ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-primary'}`}>工具箱</button>
            </nav>
          </>
        )}
      </div>

      <div className="flex items-center gap-4">
        {quota && (
          <div className="px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/20 text-[10px] font-bold text-primary tracking-wider uppercase">
            {quota}
          </div>
        )}
        <div className="flex items-center gap-1">
          <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors relative">
            <Bell size={18} />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-failed-red rounded-full"></span>
          </button>
          <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
            <History size={18} />
          </button>
          <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
            <Settings size={18} />
          </button>
          <button 
            onClick={onMenuToggle}
            className="p-2 text-on-surface-variant hover:text-on-surface transition-colors rounded-full hover:bg-surface-container ml-1"
          >
            <Menu size={20} />
          </button>
        </div>
        <div className="h-8 w-8 rounded-full overflow-hidden border border-outline-variant/30 ml-2">
          <img 
            alt="User Avatar" 
            src="https://picsum.photos/seed/user/100/100" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}
