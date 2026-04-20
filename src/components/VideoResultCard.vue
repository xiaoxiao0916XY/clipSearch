<script setup lang="ts">
import { Eye, ExternalLink, ChevronDown, MessageSquare, Video } from 'lucide-vue-next';
import type { VideoResult } from '../types';

interface VideoResultCardProps {
  result: VideoResult;
}

const props = defineProps<VideoResultCardProps>();
</script>

<template>
  <div 
    class="bg-surface-container rounded-xl ghost-border overflow-hidden group hover:bg-surface-container-high transition-all duration-300"
  >
    <div class="flex flex-col md:flex-row h-full">
      <!-- Thumbnail Section -->
      <div class="relative w-full md:w-80 h-48 md:h-auto overflow-hidden shrink-0">
        <img 
          :alt="result.title" 
          :src="result.thumbnailUrl" 
          referrer-policy="no-referrer"
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        <div class="absolute bottom-3 left-3 flex items-center gap-2">
          <span class="px-2 py-0.5 bg-black/60 backdrop-blur-md rounded text-[10px] font-bold text-white">{{ result.duration }}</span>
          <span class="px-2 py-0.5 bg-primary/80 backdrop-blur-md rounded text-[10px] font-bold text-white">{{ result.clips.length }} Clips</span>
        </div>
        <button class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-[2px]">
          <div class="w-12 h-12 rounded-full bg-white/20 border border-white/40 flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-transform">
            <Video :size="24" />
          </div>
        </button>
      </div>

      <!-- Content Section -->
      <div class="flex-1 p-5 flex flex-col justify-between min-w-0">
        <div>
          <div class="flex items-start justify-between gap-4 mb-2">
            <h4 class="text-on-surface font-black leading-tight truncate group-hover:text-primary transition-colors cursor-pointer">{{ result.title }}</h4>
            <a href="#" class="text-on-surface-variant hover:text-primary transition-colors flex-shrink-0">
              <ExternalLink :size="16" />
            </a>
          </div>
          
          <div class="flex items-center gap-4 text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-4">
            <span class="flex items-center gap-1"><Eye :size="12" /> {{ result.views }} Views</span>
            <span>{{ result.date }}</span>
          </div>

          <!-- Matched Clips -->
          <div class="space-y-2">
            <div 
              v-for="(clip, idx) in result.clips" 
              :key="idx"
              class="flex items-center gap-3 p-2 rounded-lg bg-surface-container-highest/30 border border-white/5 hover:bg-surface-container-highest transition-colors cursor-pointer group/clip"
            >
              <div class="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(var(--color-primary-rgb),0.5)]"></div>
              <div class="flex-1 flex items-center justify-between min-w-0">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="text-[10px] font-mono text-primary">{{ clip.timestamp }}</span>
                  <p class="text-xs text-on-surface font-medium truncate">
                    <span v-if="clip.type === 'voice'" class="bg-primary/10 text-primary px-1 rounded mr-1">Voice</span>
                    {{ clip.content }}
                  </p>
                </div>
                <div class="flex items-center gap-1 opacity-0 group-hover/clip:opacity-100 transition-opacity shrink-0">
                   <span class="text-[10px] text-on-surface-variant mr-1">{{ clip.metadata }}</span>
                   <ChevronDown :size="12" class="text-on-surface-variant" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="flex -space-x-2">
              <div v-for="i in 3" :key="i" class="w-6 h-6 rounded-full border-2 border-surface-container overflow-hidden">
                <img :src="`https://picsum.photos/seed/face${i}/50/50`" alt="User" referrer-policy="no-referrer" />
              </div>
            </div>
            <span class="text-[10px] text-on-surface-variant font-medium">8 people discussed this</span>
          </div>
          <button class="flex items-center gap-1 text-[10px] font-black uppercase text-primary tracking-widest hover:underline">
            跳转 B站
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
