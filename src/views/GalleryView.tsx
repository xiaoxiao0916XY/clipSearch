/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, Filter, Calendar, Info, X, ChevronDown } from 'lucide-react';
import { VideoResultCard } from '../components/VideoResultCard';
import { MOCK_RESULTS } from '../constants';
import { Creator } from '../types';
import { motion } from 'motion/react';

interface GalleryViewProps {
  creator: Creator;
}

export function GalleryView({ creator }: GalleryViewProps) {
  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10 space-y-8 pb-32">
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-center gap-4 px-4 py-2 bg-surface-container rounded-xl ghost-border shrink-0 hover:bg-surface-container-high cursor-pointer transition-colors group">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 group-hover:scale-105 transition-transform duration-500">
              <img 
                alt={creator.name} 
                src={creator.avatarUrl} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-ready-green border-2 border-surface-container rounded-full" />
            </div>
            <div>
              <div className="text-on-surface text-sm font-black">{creator.name}</div>
              <div className="text-[10px] text-ready-green font-bold uppercase tracking-widest">已就绪</div>
            </div>
            <Filter size={16} className="text-on-surface-variant ml-2" />
          </div>

          <div className="relative flex-1 group">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" />
            <input 
              className="w-full bg-surface-container border border-outline-variant/20 rounded-xl py-4 pl-12 pr-4 text-on-surface focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all font-bold placeholder:text-on-surface-variant/30" 
              type="text" 
              defaultValue="唱歌"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-1.5 px-5 py-2.5 bg-surface-container rounded-full text-xs font-bold text-on-surface-variant ghost-border hover:text-on-surface transition-colors">
            全部来源 <ChevronDown size={14} />
          </button>
          <button className="px-5 py-2.5 bg-surface-container rounded-full text-xs font-bold text-on-surface-variant ghost-border hover:text-on-surface transition-colors">
            游戏
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-xs font-bold text-primary">
            唱歌 <X size={14} className="cursor-pointer" />
          </button>
          <button className="px-5 py-2.5 bg-surface-container rounded-full text-xs font-bold text-on-surface-variant ghost-border hover:text-on-surface transition-colors">
            聊天
          </button>
          <button className="px-5 py-2.5 bg-surface-container rounded-full text-xs font-bold text-on-surface-variant ghost-border hover:text-on-surface transition-colors">
            吃播
          </button>
          <div className="h-6 w-px bg-white/5 mx-2"></div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-surface-container rounded-full text-xs font-bold text-on-surface-variant ghost-border hover:text-on-surface transition-colors">
            <Calendar size={14} />
            时间范围
          </button>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 px-5 py-4 bg-primary/5 border border-primary/20 rounded-xl"
        >
          <Info size={18} className="text-primary" />
          <p className="text-sm text-primary-container font-bold italic">解析仍在进行中，搜索结果可能不完整</p>
        </motion.div>

        <div className="text-sm text-on-surface-variant font-medium">
          找到 <span className="text-on-surface font-black">23</span> 个片段，来自 <span className="text-on-surface font-black">8</span> 个视频
        </div>
      </section>

      <section className="space-y-6">
        {MOCK_RESULTS.map((result) => (
          <VideoResultCard key={result.id} result={result} />
        ))}

        <div className="py-12 flex flex-col items-center gap-4">
          <div className="h-px w-32 bg-white/5"></div>
          <p className="text-sm text-on-surface-variant font-bold tracking-widest uppercase">已显示全部 23 个结果</p>
        </div>
      </section>
    </div>
  );
}
