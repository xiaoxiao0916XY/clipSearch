<script setup lang="ts">
import { Video, CheckCircle, FastForward, AlertCircle, RefreshCcw, Link2Off, Puzzle, Network } from 'lucide-vue-next';
import { MOCK_LOGS, MOCK_FAILED_TASKS } from '../constants';
import type { Creator } from '../types';

interface DetailViewProps {
  creator: Creator;
}

const props = defineProps<DetailViewProps>();
</script>

<template>
  <div class="max-w-6xl mx-auto p-6 md:p-10 space-y-10 pb-32">
    <!-- Macro Stats -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div v-for="(stat, idx) in [
        { label: '已解析素材', value: '4,281', sub: '个切片', color: 'text-primary', icon: Video },
        { label: '解析成功率', value: '98.2', sub: '%', color: 'text-ready-green', icon: CheckCircle },
        { label: '处理吞吐量', value: '1.2', sub: 'Gbps', color: 'text-parsing-blue', icon: FastForward },
        { label: '异常告警', value: '12', sub: '项', color: 'text-failed-red', icon: AlertCircle }
      ]" :key="idx" class="bg-surface-container rounded-2xl p-6 ghost-border space-y-4">
        <div class="flex justify-between items-start">
          <div :class="['p-2 rounded-lg bg-white/5', stat.color]">
            <component :is="stat.icon" :size="18" />
          </div>
        </div>
        <div>
          <p class="text-[10px] text-on-surface-variant font-black uppercase tracking-widest">{{ stat.label }}</p>
          <div class="flex items-baseline gap-1 mt-1">
            <span class="text-3xl font-black text-on-surface">{{ stat.value }}</span>
            <span class="text-xs text-on-surface-variant font-medium">{{ stat.sub }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Activity Logs -->
      <div class="lg:col-span-2 space-y-6">
        <div class="flex items-center justify-between">
          <h3 class="text-xl font-black text-on-surface tracking-tight">解析流水线日志</h3>
          <button class="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">导出报告</button>
        </div>
        
        <div class="bg-surface-container rounded-2xl ghost-border overflow-hidden">
          <div class="divide-y divide-white/5">
            <div 
              v-for="log in MOCK_LOGS" 
              :key="log.id" 
              class="p-4 hover:bg-white/5 transition-colors group"
            >
              <div class="flex gap-4">
                <span class="text-[10px] font-mono text-on-surface-variant mt-1 shrink-0">{{ log.timestamp }}</span>
                <div class="flex-1 min-w-0">
                  <p class="text-sm text-on-surface font-medium leading-relaxed">
                    <span :class="['font-black mr-2 uppercase tracking-tighter', log.type === 'error' ? 'text-failed-red' : 'text-primary']">
                      {{ log.type }}
                    </span>
                    {{ log.message }}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div class="p-4 bg-surface-container-high/50 border-t border-white/5 text-center">
            <button class="text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-2 mx-auto">
              查看更早记录 <RefreshCcw :size="14" />
            </button>
          </div>
        </div>
      </div>

      <!-- Management & Failed Tasks -->
      <div class="space-y-8">
        <div class="space-y-4">
          <h3 class="text-xl font-black text-on-surface tracking-tight">资源管理</h3>
          <div class="bg-surface-container rounded-2xl p-6 ghost-border">
            <div class="space-y-6">
              <div>
                <div class="flex justify-between items-center mb-2">
                  <span class="text-xs font-bold text-on-surface">系统存储占用</span>
                  <span class="text-xs font-mono text-on-surface-variant">128.4 GB</span>
                </div>
                <div class="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                   <div class="h-full bg-primary w-[65%]" />
                </div>
              </div>
              
              <button class="w-full flex items-center justify-center gap-2 py-3 bg-failed-red/10 border border-failed-red/20 rounded-xl text-failed-red text-xs font-black uppercase tracking-widest hover:bg-failed-red/20 transition-colors">
                <RefreshCcw :size="16" />
                全部重试失败任务
              </button>
            </div>
          </div>
        </div>

        <div class="space-y-4">
          <h3 class="text-xl font-black text-on-surface tracking-tight flex items-center justify-between">
            失败任务队列
            <span class="px-2 py-0.5 bg-failed-red text-white text-[10px] rounded-full">12</span>
          </h3>
          <div class="space-y-3">
            <div 
              v-for="task in MOCK_FAILED_TASKS" 
              :key="task.id"
              class="group bg-surface-container hover:bg-surface-container-high rounded-xl p-4 ghost-border transition-all cursor-pointer"
            >
              <div class="flex gap-4">
                <div class="w-16 h-12 bg-surface-container-highest rounded-lg overflow-hidden flex-shrink-0 relative border border-white/5">
                  <img 
                    alt="Thumbnail" 
                    :src="task.thumbnailUrl" 
                    referrer-policy="no-referrer"
                    class="w-full h-full object-cover opacity-40 grayscale"
                  />
                  <div class="absolute inset-0 flex items-center justify-center">
                    <Link2Off :size="14" class="text-failed-red" />
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-bold text-on-surface truncate group-hover:text-primary transition-colors">{{ task.title }}</p>
                  <div class="flex items-center gap-3 mt-1">
                    <span class="text-[10px] font-black text-failed-red uppercase tracking-widest">{{ task.errorType }}</span>
                    <span class="text-[10px] text-on-surface-variant font-medium">{{ task.timeAgo }}</span>
                  </div>
                </div>
                <button class="self-center p-2 rounded-full hover:bg-primary/10 text-primary transition-all opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100">
                  <RefreshCcw :size="16" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
