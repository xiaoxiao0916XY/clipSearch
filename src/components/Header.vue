<script setup lang="ts">
import { Bell, History, Settings, ChevronLeft, Menu } from 'lucide-vue-next';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  currentPage?: string;
  quota?: string;
}

const props = withDefaults(defineProps<HeaderProps>(), {
  title: '素材检索',
  currentPage: 'collection'
});

const emit = defineEmits(['back', 'menuToggle']);
</script>

<template>
  <header class="fixed top-0 z-50 h-16 w-full flex justify-between items-center px-6 bg-surface-container-lowest/80 backdrop-blur-xl border-b border-outline-variant/10">
    <div class="flex items-center gap-8">
      <div v-if="showBack" class="flex items-center gap-4">
        <button 
          @click="emit('back')"
          class="p-2 text-on-surface-variant hover:text-on-surface transition-colors rounded-full hover:bg-surface-container"
        >
          <ChevronLeft :size="20" />
        </button>
        <div class="flex items-center gap-2">
          <span class="text-on-surface-variant text-sm font-medium">Library</span>
          <span class="text-outline-variant text-[10px]">/</span>
          <span class="text-primary font-bold text-lg tracking-tight">{{ title }}</span>
        </div>
      </div>
      <template v-else>
        <span class="text-xl font-black tracking-tighter text-primary">{{ title }}</span>
        <nav class="hidden md:flex gap-6">
          <button :class="['text-sm transition-colors', currentPage === 'browse' ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-primary']">浏览</button>
          <button :class="['text-sm transition-colors', currentPage === 'collection' ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-primary']">收藏</button>
          <button :class="['text-sm transition-colors', currentPage === 'tools' ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-primary']">工具箱</button>
        </nav>
      </template>
    </div>

    <div class="flex items-center gap-4">
      <div v-if="quota" class="px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/20 text-[10px] font-bold text-primary tracking-wider uppercase">
        {{ quota }}
      </div>
      <div class="flex items-center gap-1">
        <button class="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors relative">
          <Bell :size="18" />
          <span class="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-failed-red rounded-full"></span>
        </button>
        <button class="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
          <History :size="18" />
        </button>
        <button class="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
          <Settings :size="18" />
        </button>
        <button 
          @click="emit('menuToggle')"
          class="p-2 text-on-surface-variant hover:text-on-surface transition-colors rounded-full hover:bg-surface-container ml-1"
        >
          <Menu :size="20" />
        </button>
      </div>
      <div class="h-8 w-8 rounded-full overflow-hidden border border-outline-variant/30 ml-2">
        <img 
          alt="User Avatar" 
          src="https://picsum.photos/seed/user/100/100" 
          referrer-policy="no-referrer"
          class="w-full h-full object-cover"
        />
      </div>
    </div>
  </header>
</template>
