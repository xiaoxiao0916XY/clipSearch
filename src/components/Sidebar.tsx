/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarItemProps {
  icon: LucideIcon;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  badge?: string;
}

export function SidebarItem({ icon: Icon, label, isActive, onClick, badge }: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-6 py-3 transition-all duration-300 group ${
        isActive 
          ? 'bg-primary/10 text-primary border-l-2 border-primary' 
          : 'text-on-surface-variant hover:bg-surface-container/50 hover:text-on-surface'
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon size={20} className={isActive ? 'fill-primary/20' : ''} />
        <span className="font-medium">{label}</span>
      </div>
      {badge && (
        <span className="px-1.5 py-0.5 rounded bg-failed-red text-white text-[10px] font-bold">
          {badge}
        </span>
      )}
    </button>
  );
}

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  creatorCount?: string;
}

import { LayoutGrid, Bookmark, Home, Settings, Plus, X } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  creatorCount?: string;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ activeTab, onTabChange, creatorCount, isOpen, onClose }: SidebarProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay for mobile/blur effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 lg:bg-transparent lg:backdrop-blur-none"
          />
          
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-64 bg-surface border-l border-outline-variant/20 flex flex-col pt-6 pb-6 z-40 shadow-2xl shadow-black/50"
          >
            <div className="flex items-center justify-between px-6 mb-8">
              <div>
                <h2 className="text-lg font-bold text-primary">我的收藏</h2>
                <p className="text-xs text-on-surface-variant mt-1">Creator List</p>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded-full transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="flex-1 space-y-1">
              <SidebarItem 
                icon={LayoutGrid} 
                label="UP主列表" 
                isActive={activeTab === 'creators'} 
                onClick={() => onTabChange('creators')} 
              />
              <SidebarItem 
                icon={Bookmark} 
                label="收藏片段" 
                isActive={activeTab === 'clips'} 
                onClick={() => onTabChange('clips')} 
              />
              <SidebarItem 
                icon={Home} 
                label="主页" 
                isActive={activeTab === 'home'} 
                onClick={() => onTabChange('home')} 
              />
              <SidebarItem 
                icon={Settings} 
                label="设置" 
                isActive={activeTab === 'settings'} 
                onClick={() => onTabChange('settings')} 
              />
            </nav>

            <div className="px-4 mt-auto">
              <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant/30 text-primary text-sm font-semibold hover:bg-surface-variant transition-colors group">
                <Plus size={16} className="group-hover:rotate-90 transition-transform duration-300" />
                Add Creator
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

import { AnimatePresence } from 'motion/react';
