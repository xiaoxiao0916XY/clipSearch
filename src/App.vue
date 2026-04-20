<script setup lang="ts">
import { ref } from 'vue';
import Sidebar from './components/Sidebar.vue';
import Header from './components/Header.vue';
import AuthView from './views/AuthView.vue';
import CollectionView from './views/CollectionView.vue';
import GalleryView from './views/GalleryView.vue';
import DetailView from './views/DetailView.vue';
import type { Creator } from './types';

type ViewState = 'auth' | 'collection' | 'gallery' | 'detail';

const view = ref<ViewState>('auth');
const activeTab = ref('creators');
const selectedCreator = ref<Creator | null>(null);
const isSidebarOpen = ref(false);

const handleLogin = () => view.value = 'collection';

const handleCreatorSearch = (creator: Creator) => {
  selectedCreator.value = creator;
  view.value = 'gallery';
};

const handleCreatorDetail = (creator: Creator) => {
  if (creator.isNew) {
    // Mock adding new creator logic
    return;
  }
  selectedCreator.value = creator;
  view.value = 'detail';
};

const handleBack = () => {
  if (view.value === 'gallery' || view.value === 'detail') {
    view.value = 'collection';
  }
};

const handleTabChange = (tab: string) => {
  activeTab.value = tab;
  if (tab === 'creators') view.value = 'collection';
};
</script>

<template>
  <div v-if="view === 'auth'">
    <AuthView @login="handleLogin" />
  </div>

  <div v-else class="flex h-screen overflow-hidden bg-surface-container-lowest relative">
    <div :class="['flex-1 flex flex-col h-full overflow-hidden transition-all duration-500', isSidebarOpen ? 'mr-64' : 'mr-0']">
      <Header 
        :title="selectedCreator ? (view === 'gallery' ? `搜索结果 · ${selectedCreator.name}` : `解析详情 · ${selectedCreator.name}`) : '素材检索'"
        :show-back="view === 'gallery' || view === 'detail'"
        @back="handleBack"
        quota="3 / 5 已收藏"
        @menu-toggle="isSidebarOpen = !isSidebarOpen"
      />

      <main class="flex-1 overflow-y-auto custom-scrollbar pt-16">
        <Transition name="fade" mode="out-in">
          <div :key="view + (selectedCreator?.id || '')" class="h-full">
            <CollectionView 
              v-if="view === 'collection'"
              @search="handleCreatorSearch" 
              @detail="handleCreatorDetail" 
            />
            <GalleryView v-else-if="view === 'gallery' && selectedCreator" :creator="selectedCreator" />
            <DetailView v-else-if="view === 'detail' && selectedCreator" :creator="selectedCreator" />
            
            <!-- Fallback for other tabs -->
            <div v-if="activeTab !== 'creators' && view === 'collection'" class="flex flex-col items-center justify-center h-full opacity-30 gap-4">
              <div class="w-20 h-20 rounded-full border-4 border-dashed border-primary" />
              <p class="font-black uppercase tracking-[0.3em]">{{ activeTab }} tab content coming soon</p>
            </div>
          </div>
        </Transition>
      </main>
    </div>

    <Sidebar 
      :active-tab="activeTab" 
      :is-open="isSidebarOpen"
      @close="isSidebarOpen = false"
      @tab-change="handleTabChange" 
    />
  </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
