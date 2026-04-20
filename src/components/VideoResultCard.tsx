/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Eye, ExternalLink, ChevronDown, MessageSquare, Video } from 'lucide-react';
import { VideoResult } from '../types';
import { motion } from 'motion/react';

interface VideoResultCardProps {
  key?: string | number;
  result: VideoResult;
}

export function VideoResultCard({ result }: VideoResultCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-surface-container rounded-xl ghost-border overflow-hidden group hover:bg-surface-container-high transition-all duration-300"
    >
      <div className="flex flex-col lg:flex-row gap-6 p-6">
        <div className="w-full lg:w-72 shrink-0 aspect-video bg-surface-container-highest rounded-lg overflow-hidden relative border border-white/5">
          <img 
            alt={result.title} 
            src={result.thumbnailUrl} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
          />
          <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/60 backdrop-blur-md rounded text-[10px] font-mono text-white">
            {result.duration}
          </div>
        </div>

        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap justify-between items-start gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-bold tracking-tight text-on-surface group-hover:text-primary transition-colors">
                {result.title}
              </h3>
              <div className="flex items-center gap-3 text-xs text-on-surface-variant font-medium">
                <span>{result.date}</span>
                <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                <span className="flex items-center gap-1">
                  <Eye size={12} /> {result.views}
                </span>
              </div>
            </div>
            <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold whitespace-nowrap">
              {result.matchCount} 个匹配片段
            </span>
          </div>

          <div className="mt-6 space-y-3">
            {result.clips.map((clip) => (
              <div key={clip.id} className="flex items-center gap-4 p-3 bg-surface-container-low rounded-lg ghost-border hover:border-primary/20 transition-colors">
                <span className="px-3 py-1 bg-primary text-on-primary text-xs font-mono font-bold rounded-full">
                  {clip.timestamp}
                </span>
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase ${clip.type === 'voice' ? 'bg-parsing-blue/10 text-parsing-blue' : 'bg-partial-purple/10 text-partial-purple'}`}>
                  {clip.type === 'voice' ? '语音' : '画面'}
                </span>
                <p className="flex-1 text-sm text-on-surface-variant line-clamp-1">
                  {clip.content.split(clip.metadata).map((part, i, arr) => (
                    <React.Fragment key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span className="bg-primary/20 text-primary px-1 rounded mx-0.5">{clip.metadata}</span>
                      )}
                    </React.Fragment>
                  ))}
                </p>
                <a 
                  href="#" 
                  className="flex items-center gap-1 text-xs text-primary font-bold hover:underline whitespace-nowrap"
                >
                  跳转 B站 <ExternalLink size={12} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
      <button className="w-full py-3 border-t border-white/5 text-xs font-bold text-on-surface-variant hover:bg-white/5 transition-colors flex items-center justify-center gap-1">
        查看全部 {result.matchCount} 个片段 <ChevronDown size={14} />
      </button>
    </motion.div>
  );
}
