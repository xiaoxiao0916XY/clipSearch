/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Video, CheckCircle, FastForward, AlertCircle, RefreshCcw, Link2Off, Puzzle, Network } from 'lucide-react';
import { MOCK_LOGS, MOCK_FAILED_TASKS } from '../constants';
import { Creator } from '../types';
import { motion } from 'motion/react';

interface DetailViewProps {
  creator: Creator;
}

export function DetailView({ creator }: DetailViewProps) {
  return (
    <div className="max-w-7xl mx-auto p-6 md:p-10 space-y-8 pb-32">
      {/* Stats Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: '视频总数', value: '2341', icon: Video, color: 'text-on-surface-variant' },
          { label: '已解析', value: '2198', icon: CheckCircle, color: 'text-ready-green', sub: '93.9% Completion' },
          { label: '已跳过', value: '89', icon: FastForward, color: 'text-pending-yellow', sub: '3.8% Deduplicated' },
          { label: '解析失败', value: '54', icon: AlertCircle, color: 'text-failed-red', sub: '2.3% Errors detected' }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface p-6 rounded-2xl ghost-border transition-all hover:bg-surface-container group cursor-default"
          >
            <div className="flex justify-between items-start mb-4">
              <span className={`text-[10px] font-black tracking-widest uppercase ${stat.color}/80`}>{stat.label}</span>
              <stat.icon size={18} className={stat.color} />
            </div>
            <div className={`text-4xl font-black tracking-tighter ${stat.color.includes('variant') ? 'text-on-surface' : stat.color}`}>{stat.value}</div>
            {stat.sub && <div className={`mt-2 text-[10px] font-bold ${stat.color}/40 uppercase tracking-widest`}>{stat.sub}</div>}
          </motion.div>
        ))}
      </div>

      {/* Master Progress Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-surface p-8 rounded-2xl ghost-border space-y-6"
      >
        <div className="flex justify-between items-end">
          <h2 className="text-xl font-black tracking-tight text-on-surface">解析进度详情</h2>
          <span className="text-[10px] font-black uppercase text-on-surface-variant tracking-[0.2em]">Master Progress</span>
        </div>
        <div className="w-full h-4 bg-surface-container-highest rounded-full overflow-hidden flex">
          <div className="h-full bg-ready-green" style={{ width: '94%' }}></div>
          <div className="h-full bg-failed-red" style={{ width: '2%' }}></div>
          <div className="h-full bg-pending-yellow" style={{ width: '4%' }}></div>
        </div>
        <div className="flex flex-wrap gap-8 pt-2">
          {[
            { label: '成功', value: '2198', color: 'bg-ready-green' },
            { label: '失败', value: '54', color: 'bg-failed-red' },
            { label: '跳过', value: '89', color: 'bg-pending-yellow' },
            { label: '待处理', value: '0', color: 'bg-outline-variant' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className={`w-3 h-3 rounded-sm ${item.color}`} />
              <span className="text-sm font-mono text-on-surface-variant"><span className="text-on-surface font-bold">{item.label}</span> {item.value}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex gap-2 p-1 bg-surface-container rounded-lg w-fit ghost-border">
            <button className="px-6 py-2 rounded-md text-xs font-black bg-primary text-on-primary shadow-lg shadow-primary/20 transition-all uppercase tracking-widest">更新日志</button>
            <button className="px-6 py-2 rounded-md text-xs font-bold text-on-surface-variant hover:text-on-surface transition-all uppercase tracking-widest">已跳过列表</button>
            <button className="px-6 py-2 rounded-md text-xs font-bold text-on-surface-variant hover:text-on-surface transition-all uppercase tracking-widest text-failed-red/60">解析失败</button>
          </div>
          
          <div className="bg-surface rounded-2xl ghost-border overflow-hidden p-1">
            <div className="font-mono text-xs leading-relaxed divide-y divide-outline-variant/10">
              {MOCK_LOGS.map((log) => (
                <div key={log.id} className={`p-5 flex items-start gap-4 ${log.isHighlighted ? 'bg-primary/5' : ''}`}>
                  <span className="text-on-surface-variant/40 whitespace-nowrap">{log.timestamp}</span>
                  <span className="text-outline-variant">·</span>
                  <p className="text-on-surface-variant leading-relaxed">
                    {log.message.includes('新增') ? (
                      <>
                        {log.message.split('新增')[0]}新增 <span className="text-ready-green font-black underline decoration-ready-green/30">3</span> 条视频
                      </>
                    ) : log.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-surface rounded-2xl ghost-border flex flex-col h-full overflow-hidden">
            <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container/30">
              <h3 className="font-black text-lg flex items-center gap-2">
                <AlertCircle size={20} className="text-failed-red" />
                解析失败列表
              </h3>
              <span className="bg-failed-red/10 text-failed-red text-[10px] px-2 py-1 rounded font-black tracking-widest">54 NEW</span>
            </div>
            
            <div className="flex-1 overflow-y-auto max-h-[480px] custom-scrollbar divide-y divide-outline-variant/5">
              {MOCK_FAILED_TASKS.map((task) => (
                <div key={task.id} className="p-5 hover:bg-surface-container transition-all group cursor-pointer">
                  <div className="flex gap-4">
                    <div className="w-16 h-12 bg-surface-container-highest rounded-lg overflow-hidden flex-shrink-0 relative border border-white/5">
                      <img 
                        alt="Thumbnail" 
                        src={task.thumbnailUrl} 
                        className="w-full h-full object-cover opacity-40 grayscale"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Link2Off size={14} className="text-failed-red" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-on-surface truncate group-hover:text-primary transition-colors">{task.title}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] font-black text-failed-red uppercase tracking-widest">{task.errorType}</span>
                        <span className="text-[10px] text-on-surface-variant font-medium">{task.timeAgo}</span>
                      </div>
                    </div>
                    <button className="self-center p-2 rounded-full hover:bg-primary/10 text-primary transition-all opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100">
                      <RefreshCcw size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-6 bg-surface-container-lowest/50 border-t border-outline-variant/10">
              <button className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-4 rounded-xl font-black text-sm flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                <RefreshCcw size={18} />
                全部重试
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
