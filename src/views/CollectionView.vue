<script setup lang="ts">
import { Search, Filter, LayoutGrid, List, Sparkles } from 'lucide-vue-next';
import CreatorCard from '../components/CreatorCard.vue';
import { MOCK_CREATORS } from '../constants';
import type { Creator } from '../types';

const emit = defineEmits(['search', 'detail']);

const handleSearch = (creator: Creator) => emit('search', creator);
const handleDetail = (creator: Creator) => emit('detail', creator);
</script>

<template>
  <div class="max-w-7xl mx-auto p-6 md:p-10 space-y-10 pb-32">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div class="space-y-1">
        <div class="flex items-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-[10px]">
          <Sparkles :size="12" />
          Workspace
        </div>
        <h2 class="text-3xl font-black text-on-surface tracking-tight">我的 UP 主列表</h2>
        <p class="text-sm text-on-surface-variant font-medium">管理并探索您已收藏的创作者及其 AI 提取素材</p>
      </div>

      <div class="flex items-center gap-3">
        <div class="relative group">
          <Search :size="18" class="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" />
          <input 
            class="bg-surface-container border border-outline-variant/30 rounded-xl py-3 pl-12 pr-4 text-sm text-on-surface focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold placeholder:text-on-surface-variant/30 min-w-[280px]" 
            type="text" 
            placeholder="搜索创作者名称或 UID..." 
          />
        </div>
        <button class="p-3 bg-surface-container rounded-xl ghost-border text-on-surface-variant hover:text-on-surface transition-colors">
          <Filter :size="18" />
        </button>
        <div class="h-6 w-px bg-white/5 mx-1"></div>
        <div class="flex bg-surface-container rounded-xl p-1 ghost-border">
          <button class="p-2 bg-primary text-on-primary rounded-lg shadow-lg shadow-primary/20">
            <LayoutGrid :size="16" />
          </button>
          <button class="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
            <List :size="16" />
          </button>
        </div>
      </div>
    </div>

    <!-- Creator Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <CreatorCard 
        v-for="creator in MOCK_CREATORS" 
        :key="creator.id" 
        :creator="creator"
        @search="handleSearch"
        @detail="handleDetail"
      />
    </div>

    <!-- Quota Reminder -->
    <div class="fixed bottom-10 left-1/2 -translate-x-1/2 z-20">
      <div class="bg-surface-container-high/60 backdrop-blur-2xl px-6 py-4 rounded-2xl ghost-border shadow-2xl flex items-center gap-8">
        <div class="flex items-center gap-4">
          <div class="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
            <div class="relative w-6 h-6">
               <svg class="w-full h-full transform -rotate-90">
                 <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="transparent" class="text-white/5" />
                 <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="transparent" stroke-dasharray="62.8" stroke-dashoffset="25.1" class="text-primary" />
               </svg>
               <span class="absolute inset-0 flex items-center justify-center text-[8px] font-black">3/5</span>
            </div>
          </div>
          <div>
            <p class="text-[10px] font-black text-on-surface uppercase tracking-widest">额度监控</p>
            <p class="text-xs text-on-surface-variant">收藏额度剩余 2 个</p>
          </div>
        </div>
        <button class="bg-primary px-4 py-2 rounded-lg text-[10px] font-black text-on-primary uppercase tracking-widest hover:bg-primary-hover transition-colors">
          提升额度
        </button>
      </div>
    </div>
  </div>
</template>
