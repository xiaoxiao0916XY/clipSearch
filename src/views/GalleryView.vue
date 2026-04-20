<script setup lang="ts">
import { Search, Filter, Calendar, Info, X, ChevronDown } from 'lucide-vue-next';
import VideoResultCard from '../components/VideoResultCard.vue';
import { MOCK_RESULTS } from '../constants';
import type { Creator } from '../types';

interface GalleryViewProps {
  creator: Creator;
}

const props = defineProps<GalleryViewProps>();
</script>

<template>
  <div class="max-w-6xl mx-auto p-6 md:p-10 space-y-8 pb-32">
    <section class="space-y-6">
      <div class="flex flex-col md:flex-row md:items-center gap-4">
        <div class="flex items-center gap-4 px-4 py-2 bg-surface-container rounded-xl ghost-border shrink-0 hover:bg-surface-container-high cursor-pointer transition-colors group">
          <div class="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 group-hover:scale-105 transition-transform duration-500">
            <img 
              :alt="creator.name" 
              :src="creator.avatarUrl" 
              referrer-policy="no-referrer"
              class="w-full h-full object-cover"
            />
            <span class="absolute bottom-0 right-0 w-3 h-3 bg-ready-green border-2 border-surface-container rounded-full" />
          </div>
          <div>
            <div class="text-on-surface text-sm font-black">{{ creator.name }}</div>
            <div class="text-[10px] text-ready-green font-bold uppercase tracking-widest">已就绪</div>
          </div>
          <Filter :size="16" class="text-on-surface-variant ml-2" />
        </div>

        <div class="relative flex-1 group">
          <Search :size="20" class="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" />
          <input 
            class="w-full bg-surface-container border border-outline-variant/20 rounded-xl py-4 pl-12 pr-4 text-on-surface focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all font-bold placeholder:text-on-surface-variant/30" 
            type="text" 
            defaultValue="唱歌"
          />
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <button class="flex items-center gap-1.5 px-5 py-2.5 bg-surface-container rounded-full text-xs font-bold text-on-surface-variant ghost-border hover:text-on-surface transition-colors">
          全部来源 <ChevronDown :size="14" />
        </button>
        <button class="px-5 py-2.5 bg-surface-container rounded-full text-xs font-bold text-on-surface-variant ghost-border hover:text-on-surface transition-colors">
          游戏
        </button>
        <button class="flex items-center gap-2 px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-xs font-bold text-primary">
          唱歌 <X :size="14" class="cursor-pointer" />
        </button>
        <button class="px-5 py-2.5 bg-surface-container rounded-full text-xs font-bold text-on-surface-variant ghost-border hover:text-on-surface transition-colors">
          聊天
        </button>
        <button class="px-5 py-2.5 bg-surface-container rounded-full text-xs font-bold text-on-surface-variant ghost-border hover:text-on-surface transition-colors">
          吃播
        </button>
        <div class="h-6 w-px bg-white/5 mx-2"></div>
        <button class="flex items-center gap-2 px-5 py-2.5 bg-surface-container rounded-full text-xs font-bold text-on-surface-variant ghost-border hover:text-on-surface transition-colors">
          <Calendar :size="14" />
          时间范围
        </button>
      </div>

      <div 
        class="flex items-center gap-3 px-5 py-4 bg-primary/5 border border-primary/20 rounded-xl"
      >
        <Info :size="18" class="text-primary" />
        <p class="text-sm text-primary-container font-bold italic">解析仍在进行中，搜索结果可能不完整</p>
      </div>

      <div class="text-sm text-on-surface-variant font-medium">
        找到 <span class="text-on-surface font-black">23</span> 个片段，来自 <span class="text-on-surface font-black">8</span> 个视频
      </div>
    </section>

    <section class="space-y-6">
      <VideoResultCard 
        v-for="result in MOCK_RESULTS" 
        :key="result.id" 
        :result="result" 
      />

      <div class="py-12 flex flex-col items-center gap-4">
        <div class="h-px w-32 bg-white/5"></div>
        <p class="text-sm text-on-surface-variant font-bold tracking-widest uppercase">已显示全部 23 个结果</p>
      </div>
    </section>
  </div>
</template>
