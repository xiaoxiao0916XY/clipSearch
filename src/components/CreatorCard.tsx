/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MoreVertical, Search, ExternalLink } from 'lucide-react';
import { Creator, Status } from '../types';
import { motion } from 'motion/react';

interface CreatorCardProps {
  key?: string | number;
  creator: Creator;
  onSearch?: (creator: Creator) => void;
  onDetail?: (creator: Creator) => void;
}

const statusConfig: Record<Status, { label: string; bg: string; text: string; bar: string }> = {
  ready: { label: '已就绪', bg: 'bg-ready-green/10', text: 'text-ready-green', bar: 'bg-ready-green shadow-[0_0_8px_rgba(16,185,129,0.4)]' },
  parsing: { label: '解析中', bg: 'bg-parsing-blue/10', text: 'text-parsing-blue', bar: 'bg-parsing-blue shadow-[0_0_8px_rgba(96,165,250,0.4)]' },
  pending: { label: '待解析', bg: 'bg-pending-yellow/10', text: 'text-pending-yellow', bar: 'bg-pending-yellow' },
  failed: { label: '解析失败', bg: 'bg-failed-red/10', text: 'text-failed-red', bar: 'bg-failed-red' }
};

export function CreatorCard({ creator, onSearch, onDetail }: CreatorCardProps) {
  if (creator.isNew) {
    return (
      <button 
        onClick={() => onDetail?.(creator)}
        className="bg-transparent border-2 border-dashed border-outline-variant/30 rounded-xl flex flex-col items-center justify-center p-6 min-h-[340px] hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group"
      >
        <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-500">
          <MoreVertical className="text-primary rotate-90" />
        </div>
        <h3 className="text-lg font-bold text-on-surface mb-1">收藏新 UP主</h3>
        <p className="text-sm text-on-surface-variant">输入主页链接或 UID 快速添加</p>
      </button>
    );
  }

  const { label, bg, text, bar } = statusConfig[creator.status];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className={`bg-surface rounded-xl p-6 ghost-border hover:bg-surface-container transition-all group relative overflow-hidden ${creator.status === 'pending' ? 'opacity-70 grayscale-[0.5] hover:opacity-100' : ''}`}
    >
      <div className="flex items-start justify-between mb-6">
        <div className="flex gap-4">
          <div className={`w-14 h-14 rounded-full border-2 p-0.5 ${text.replace('text', 'border')}/30`}>
            <img 
              alt={creator.name} 
              src={creator.avatarUrl} 
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold">{creator.name}</h3>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${bg} ${text} uppercase tracking-wider`}>
                {label}
              </span>
            </div>
            <p className="text-xs text-on-surface-variant font-mono mt-0.5">UID: {creator.uid}</p>
          </div>
        </div>
        <button className="text-on-surface-variant hover:text-on-surface transition-colors">
          <MoreVertical size={20} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-surface-container-lowest/50 p-3 rounded-lg border border-outline-variant/10">
          <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mb-1">视频总数</p>
          <p className="text-xl font-bold">{creator.videoCount}</p>
        </div>
        <div className="bg-surface-container-lowest/50 p-3 rounded-lg border border-outline-variant/10">
          <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mb-1">最后更新</p>
          <p className="text-sm font-medium">{creator.lastUpdated}</p>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2 text-on-surface-variant">
          <span>解析进度</span>
          <span>{creator.status === 'pending' ? '队列中' : `${creator.progress}%`}</span>
        </div>
        <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${creator.progress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className={`h-full rounded-full ${bar}`}
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button 
          onClick={() => onSearch?.(creator)}
          disabled={creator.status === 'pending'}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded border text-sm font-bold transition-all ${
            creator.status === 'pending' 
              ? 'border-outline-variant text-on-surface-variant cursor-not-allowed' 
              : 'border-primary text-primary hover:bg-primary/5'
          }`}
        >
          <Search size={14} />
          去搜索
        </button>
        <button 
          onClick={() => onDetail?.(creator)}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded bg-surface-container-highest text-on-surface text-sm font-bold hover:bg-surface-container-high transition-colors"
        >
          详情
        </button>
      </div>
    </motion.div>
  );
}
