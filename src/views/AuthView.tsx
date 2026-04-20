/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Database, Mic, BarChart, Zap, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';

interface AuthViewProps {
  onLogin: () => void;
}

export function AuthView({ onLogin }: AuthViewProps) {
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLogin, setIsLogin] = React.useState(true);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-surface-container-lowest relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#C0C1FF 0.5px, transparent 0.5px)', backgroundSize: '32px 32px' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <header className="mb-10 text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-3 mb-3"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-container rounded-xl flex items-center justify-center shadow-2xl shadow-primary/20">
            <Database size={24} className="text-on-primary fill-on-primary/20" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-primary">素材检索平台</h1>
        </motion.div>
        <p className="text-on-surface-variant/70 text-sm tracking-widest font-bold uppercase">为直播二创团队打造的视频素材引擎</p>
      </header>

      <motion.main 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="w-full max-w-[420px] bg-surface rounded-2xl ghost-border shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] overflow-hidden mb-16 relative z-10"
      >
        <nav className="flex border-b border-outline-variant/10">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-4 text-sm font-bold transition-all relative ${isLogin ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            登录
            {isLogin && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-4 text-sm font-bold transition-all relative ${!isLogin ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            注册
            {!isLogin && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
          </button>
        </nav>

        <div className="p-8">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div className="space-y-2">
              <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant">邮箱</label>
              <input 
                className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-on-surface-variant/30" 
                placeholder="your@email.com" 
                type="email"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant">密码</label>
              <div className="relative">
                <input 
                  className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-on-surface-variant/30" 
                  placeholder="••••••••" 
                  type={showPassword ? "text" : "password"}
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60 hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer group text-on-surface-variant/80">
                <input type="checkbox" className="w-4 h-4 rounded border-outline-variant/40 bg-surface-container-low text-primary focus:ring-primary/20 transition-all" />
                <span className="group-hover:text-on-surface transition-colors">记住我</span>
              </label>
              <a href="#" className="text-primary hover:text-primary-container transition-colors font-bold">忘记密码?</a>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary font-black rounded-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {isLogin ? '登录' : '注册并开始'}
            </button>
          </form>

          <div className="mt-8 space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-outline-variant/10"></div>
              <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-black">或</span>
              <div className="h-px flex-1 bg-outline-variant/10"></div>
            </div>
            <p className="text-center text-sm text-on-surface-variant">
              {isLogin ? '还没有账号？' : '已经有账号？'}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary hover:underline font-bold ml-1"
              >
                {isLogin ? '免费注册' : '立即登录'}
              </button>
            </p>
          </div>
        </div>
      </motion.main>

      <section className="grid grid-cols-3 gap-12 w-full max-w-2xl px-4 relative z-10">
        {[
          { icon: Mic, label: 'AI 语音识别' },
          { icon: BarChart, label: '画面内容分析' },
          { icon: Zap, label: '秒级检索跳转' }
        ].map((feature, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="flex flex-col items-center text-center gap-4 group cursor-default"
          >
            <div className="w-14 h-14 rounded-full bg-surface-container-highest flex items-center justify-center ghost-border group-hover:bg-primary/10 transition-all duration-500">
              <feature.icon size={24} className="text-primary-container group-hover:scale-110 group-hover:rotate-6 transition-all duration-500" />
            </div>
            <span className="text-[10px] font-black text-on-surface-variant tracking-widest uppercase">{feature.label}</span>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
