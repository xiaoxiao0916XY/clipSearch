/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, Filter, Rocket } from 'lucide-react';
import { CreatorCard } from '../components/CreatorCard';
import { MOCK_CREATORS } from '../constants';
import { Creator } from '../types';
import { motion } from 'motion/react';

interface CollectionViewProps {
  onSearch: (creator: Creator) => void;
  onDetail: (creator: Creator) => void;
}

export function CollectionView({ onSearch, onDetail }: CollectionViewProps) {
  return (
    <div className="max-w-6xl mx-auto px-8 py-10">
      <header className="mb-10">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl font-black tracking-tight mb-2 text-on-surface"
        >
          UP主收藏
        </motion.h1>
        <p className="text-on-surface-variant text-base">管理你关注的创作者素材库，实时监控内容更新与解析状态。</p>
      </header>

      <div className="mb-8 flex items-center gap-4">
        <div className="relative flex-1 group">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" />
          <input 
            className="w-full bg-surface-container border border-outline-variant/20 rounded-xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-on-surface-variant/40" 
            placeholder="搜索 UP主名称或 UID…" 
            type="text"
          />
        </div>
        <button className="flex items-center gap-2 px-6 py-4 rounded-xl bg-surface-container text-on-surface font-bold hover:bg-surface-container-high transition-all ghost-border">
          <Filter size={18} />
          <span>筛选</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
        {MOCK_CREATORS.map((creator) => (
          <CreatorCard 
            key={creator.id} 
            creator={creator} 
            onSearch={onSearch}
            onDetail={onDetail}
          />
        ))}
      </div>

      {/* Floating Quota Reminder */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-8 right-8 z-50"
      >
        <div className="glass-panel p-4 rounded-2xl ghost-border flex items-center gap-6 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.6)]">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-black tracking-widest text-on-surface-variant mb-1">当前配额</span>
            <span className="text-sm font-black">3 / 5 <span className="text-on-surface-variant font-medium ml-1">个名额</span></span>
          </div>
          <div className="h-10 w-px bg-outline-variant/30"></div>
          <button className="px-6 py-2.5 bg-gradient-to-r from-primary to-primary-container text-on-primary text-xs font-black rounded-lg shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
            <Rocket size={14} />
            升级解锁更多
          </button>
        </div>
      </motion.div>
    </div>
  );
}
