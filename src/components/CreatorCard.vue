<script setup lang="ts">
import { MoreVertical, Search, ExternalLink } from 'lucide-vue-next';
import type { Creator, Status } from '../types';

interface CreatorCardProps {
  creator: Creator;
}

const props = defineProps<CreatorCardProps>();
const emit = defineEmits(['search', 'detail']);

const statusConfig: Record<Status, { label: string; bg: string; text: string; bar: string }> = {
  ready: { label: '已就绪', bg: 'bg-ready-green/10', text: 'text-ready-green', bar: 'bg-ready-green shadow-[0_0_8px_rgba(16,185,129,0.4)]' },
  parsing: { label: '解析中', bg: 'bg-parsing-blue/10', text: 'text-parsing-blue', bar: 'bg-parsing-blue shadow-[0_0_8px_rgba(96,165,250,0.4)]' },
  pending: { label: '待解析', bg: 'bg-pending-yellow/10', text: 'text-pending-yellow', bar: 'bg-pending-yellow' },
  failed: { label: '解析失败', bg: 'bg-failed-red/10', text: 'text-failed-red', bar: 'bg-failed-red' },
};
</script>

<template>
  <div 
    class="bg-surface-container rounded-2xl ghost-border p-5 group hover:bg-surface-container-high transition-all duration-500 relative"
  >
    <!-- Special UI for Adding Creator -->
    <template v-if="creator.isNew">
      <div class="h-full flex flex-col items-center justify-center py-8 gap-4 border-2 border-dashed border-outline-variant/30 rounded-xl group-hover:border-primary/50 transition-colors">
        <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
          <plus :size="24" />
        </div>
        <div class="text-center">
          <p class="font-bold text-on-surface">添加新创作者</p>
          <p class="text-[10px] text-on-surface-variant uppercase tracking-widest mt-1">Submit Bilibili link</p>
        </div>
      </div>
    </template>

    <template v-else>
      <div class="flex justify-between items-start mb-6">
        <div class="relative group/avatar">
          <div class="w-16 h-16 rounded-full overflow-hidden border-2 border-surface-container-highest shadow-xl">
            <img 
              :alt="creator.name" 
              :src="creator.avatarUrl" 
              referrer-policy="no-referrer"
              class="w-full h-full object-cover group-hover/avatar:scale-110 transition-transform duration-700" 
            />
          </div>
          <span :class="['absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-surface-container', creator.status === 'ready' ? 'bg-ready-green shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-outline-variant']" />
        </div>
        <button class="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
          <MoreVertical :size="18" />
        </button>
      </div>

      <div class="space-y-1 mb-6">
        <h3 class="font-black text-on-surface text-lg tracking-tight truncate group-hover:text-primary transition-colors">{{ creator.name }}</h3>
        <p class="text-xs text-on-surface-variant font-mono">UID: {{ creator.uid }}</p>
      </div>

      <div class="grid grid-cols-2 gap-4 mb-6">
        <div class="bg-surface-container-low rounded-xl p-3 border border-white/5">
          <p class="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider mb-1">素材总量</p>
          <p class="text-sm font-black text-on-surface">{{ creator.videoCount }} <span class="text-[10px] text-on-surface-variant font-normal">Videos</span></p>
        </div>
        <div class="bg-surface-container-low rounded-xl p-3 border border-white/5">
          <p class="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider mb-1">最近更新</p>
          <p class="text-sm font-black text-on-surface">{{ creator.lastUpdated }}</p>
        </div>
      </div>

      <!-- Parsing Progress -->
      <div class="mb-8">
        <div class="flex justify-between items-center mb-2">
          <span :class="['text-[10px] px-2 py-0.5 rounded font-black uppercase tracking-widest', statusConfig[creator.status].bg, statusConfig[creator.status].text]">
            {{ statusConfig[creator.status].label }}
          </span>
          <span class="text-[10px] font-mono text-on-surface-variant">{{ creator.progress }}%</span>
        </div>
        <div class="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
          <div 
            :class="['h-full transition-all duration-1000 ease-out', statusConfig[creator.status].bar]"
            :style="{ width: creator.progress + '%' }"
          />
        </div>
      </div>

      <div class="flex gap-2">
        <button 
          @click="emit('search', creator)"
          class="flex-1 flex items-center justify-center gap-2 py-3 bg-primary rounded-xl text-on-primary text-xs font-black uppercase tracking-widest hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 active:scale-95 duration-150"
        >
          <Search :size="14" />
          去搜索
        </button>
        <button 
          @click="emit('detail', creator)"
          class="px-4 py-3 bg-surface-container-highest border border-outline-variant/30 rounded-xl text-on-surface text-xs font-black uppercase tracking-widest hover:bg-surface-variant transition-colors"
        >
          详情
        </button>
      </div>

      <a 
        href="#" 
        class="absolute top-5 right-12 p-2 text-on-surface-variant/30 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"
      >
        <ExternalLink :size="14" />
      </a>
    </template>
  </div>
</template>
