<script setup lang="ts">
import { ref } from 'vue';
import { ArrowRight, Github, Chrome, Cpu, Sparkles, Layers, ShieldCheck } from 'lucide-vue-next';

const emit = defineEmits(['login']);
const email = ref('');
const password = ref('');
const isHovered = ref(false);

const handleLogin = (e: Event) => {
  e.preventDefault();
  emit('login');
};
</script>

<template>
  <div class="min-h-screen bg-surface-container-lowest flex items-center justify-center p-6 relative overflow-hidden">
    <!-- Abstract Background Ornaments -->
    <div class="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
      <div class="absolute top-20 right-20 w-96 h-96 border-[40px] border-primary rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute bottom-40 right-40 w-64 h-64 bg-indigo-500 rounded-full blur-[100px]"></div>
    </div>
    
    <div class="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-surface rounded-[40px] ghost-border overflow-hidden shadow-2xl relative z-10">
      <!-- Left side: Features & Aesthetic -->
      <div class="hidden lg:flex flex-col p-12 bg-gradient-to-br from-primary/10 via-surface-container/50 to-surface justify-between relative overflow-hidden">
        <div class="absolute inset-0 opacity-10 pointer-events-none">
           <div class="absolute top-0 left-0 w-full h-full" style="background-image: radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0); background-size: 24px 24px;"></div>
        </div>
        
        <div class="relative">
          <div class="flex items-center gap-3 mb-12">
            <div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
              <Sparkles :size="20" />
            </div>
            <span class="text-2xl font-black tracking-tighter text-on-surface">Archive.</span>
          </div>
          
          <h1 class="text-5xl font-black text-on-surface leading-[1.1] tracking-tight mb-8">
            下一代剪辑师<br />
            <span class="text-primary italic">AI 素材工作站</span>
          </h1>
          
          <div class="space-y-6">
            <div 
              v-for="(feature, idx) in [
                { icon: Cpu, title: 'AI 自动切片', desc: '基于多模态大模型的视频语义解析' },
                { icon: Layers, title: '海量创作者库', desc: '一键收藏各平台创作者，实时监控更新' },
                { icon: ShieldCheck, title: '版权安全保障', desc: '合规素材引用，智能识别潜在风险' }
              ]" 
              :key="idx"
              class="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors group cursor-default"
            >
              <div class="p-3 bg-surface-container rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <component :is="feature.icon" :size="20" />
              </div>
              <div>
                <h3 class="font-bold text-on-surface">{{ feature.title }}</h3>
                <p class="text-sm text-on-surface-variant leading-relaxed">{{ feature.desc }}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="relative pt-12 border-t border-white/5">
          <div class="flex items-center gap-4">
             <div class="flex -space-x-3">
               <div v-for="i in 4" :key="i" class="w-8 h-8 rounded-full border-2 border-surface overflow-hidden">
                 <img :src="`https://picsum.photos/seed/face${i}/100/100`" alt="User" referrer-policy="no-referrer" />
               </div>
             </div>
             <p class="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">+1,200 Creative users joined this week</p>
          </div>
        </div>
      </div>

      <!-- Right side: Login Form -->
      <div class="p-8 lg:p-16 flex flex-col justify-center">
        <div class="max-w-md mx-auto w-full">
          <div class="mb-10 text-center lg:text-left">
            <h2 class="text-3xl font-black text-on-surface mb-2">欢迎回来</h2>
            <p class="text-on-surface-variant font-medium">请登录您的专业工作站账户</p>
          </div>

          <form @submit="handleLogin" class="space-y-5">
            <div class="space-y-1">
              <label class="text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-1">Email Address</label>
              <input 
                v-model="email"
                type="email" 
                placeholder="name@studio.com"
                class="w-full bg-surface-container border border-outline-variant/30 rounded-xl py-4 px-5 text-on-surface focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold placeholder:text-on-surface-variant/30"
                required
              />
            </div>
            
            <div class="space-y-1">
              <div class="flex justify-between items-center px-1">
                <label class="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Password</label>
                <a href="#" class="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">Forgot?</a>
              </div>
              <input 
                v-model="password"
                type="password" 
                placeholder="••••••••"
                class="w-full bg-surface-container border border-outline-variant/30 rounded-xl py-4 px-5 text-on-surface focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold placeholder:text-on-surface-variant/30"
                required
              />
            </div>

            <button 
              type="submit"
              @mouseenter="isHovered = true"
              @mouseleave="isHovered = false"
              class="w-full bg-primary py-5 rounded-2xl text-on-primary font-black uppercase tracking-[0.2em] relative overflow-hidden group shadow-xl shadow-primary/30 active:scale-95 transition-all duration-200"
            >
              <div :class="['flex items-center justify-center gap-2 transition-transform duration-300', isHovered ? '-translate-x-2' : '']">
                <span>进入工作站</span>
                <ArrowRight :size="18" :class="['transition-all duration-300', isHovered ? 'translate-x-2' : '']" />
              </div>
              <div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </button>
          </form>

          <div class="relative my-10">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-outline-variant/20"></div>
            </div>
            <div class="relative flex justify-center text-[10px] uppercase font-black tracking-widest">
              <span class="bg-surface px-4 text-on-surface-variant">Or continue with</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <button class="flex items-center justify-center gap-3 py-4 rounded-xl ghost-border bg-surface-container-high hover:bg-surface-variant transition-colors group">
              <Github :size="18" class="text-on-surface-variant group-hover:text-on-surface" />
              <span class="text-xs font-black text-on-surface">Github</span>
            </button>
            <button class="flex items-center justify-center gap-3 py-4 rounded-xl ghost-border bg-surface-container-high hover:bg-surface-variant transition-colors group">
               <Chrome :size="18" class="text-on-surface-variant group-hover:text-on-surface" />
              <span class="text-xs font-black text-on-surface">Google</span>
            </button>
          </div>

          <p class="mt-10 text-center text-xs font-medium text-on-surface-variant">
            还没有账户？ 
            <a href="#" class="text-primary font-black uppercase tracking-widest hover:underline ml-2">立即申请内测资格</a>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
