<script setup lang="ts">
import { LayoutGrid, Bookmark, Home, Settings, Plus, X } from 'lucide-vue-next';

interface SidebarItemProps {
  icon: any;
  label: string;
  isActive?: boolean;
  badge?: string;
}

const props = defineProps<SidebarProps>();
const emit = defineEmits(['tabChange', 'close']);

interface SidebarProps {
  activeTab: string;
  isOpen: boolean;
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div v-if="isOpen" @click="emit('close')" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 lg:bg-transparent lg:backdrop-blur-none" />
  </Transition>

  <Transition
    enter-active-class="transition duration-500 ease-spring"
    enter-from-class="translate-x-full"
    enter-to-class="translate-x-0"
    leave-active-class="transition duration-400 ease-in"
    leave-from-class="translate-x-0"
    leave-to-class="translate-x-full"
    style="--transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1);"
  >
    <aside v-if="isOpen" class="fixed right-0 top-0 h-full w-64 bg-surface border-l border-outline-variant/20 flex flex-col pt-6 pb-6 z-40 shadow-2xl shadow-black/50">
      <div class="flex items-center justify-between px-6 mb-8">
        <div>
          <h2 class="text-lg font-bold text-primary">我的收藏</h2>
          <p class="text-xs text-on-surface-variant mt-1">Creator List</p>
        </div>
        <button 
          @click="emit('close')"
          class="p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded-full transition-colors"
        >
          <X :size="18" />
        </button>
      </div>

      <nav class="flex-1 space-y-1">
        <button
          v-for="item in [
            { id: 'creators', label: 'UP主列表', icon: LayoutGrid },
            { id: 'clips', label: '收藏片段', icon: Bookmark },
            { id: 'home', label: '主页', icon: Home },
            { id: 'settings', label: '设置', icon: Settings },
          ]"
          :key="item.id"
          @click="emit('tabChange', item.id)"
          :class="[
            'w-full flex items-center justify-between px-6 py-3 transition-all duration-300 group',
            activeTab === item.id 
              ? 'bg-primary/10 text-primary border-r-2 border-primary' 
              : 'text-on-surface-variant hover:bg-surface-container/50 hover:text-on-surface'
          ]"
        >
          <div class="flex items-center gap-3">
            <component :is="item.icon" :size="20" :class="{ 'fill-primary/20': activeTab === item.id }" />
            <span class="font-medium">{{ item.label }}</span>
          </div>
        </button>
      </nav>

      <div class="px-4 mt-auto">
        <button class="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant/30 text-primary text-sm font-semibold hover:bg-surface-variant transition-colors group">
          <Plus :size="16" class="group-hover:rotate-90 transition-transform duration-300" />
          Add Creator
        </button>
      </div>
    </aside>
  </Transition>
</template>
