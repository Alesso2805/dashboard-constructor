<script setup lang="ts">
import { useDashboardStore } from '../stores/dashboard'
import { Plus, BarChart3, TrendingUp, Activity, X, Github } from 'lucide-vue-next'

const store = useDashboardStore()
const emit = defineEmits(['close'])

const widgetTypes = [
  { type: 'KPI', icon: TrendingUp, color: 'text-emerald-400', desc: 'Real-time metrics' },
  { type: 'Chart', icon: BarChart3, color: 'text-blue-400', desc: 'Data visualization' },
  { type: 'Activity', icon: Activity, color: 'text-purple-400', desc: 'System activity' },
] as const

const handleAdd = (type: any) => store.addWidget(type)
</script>

<template>
  <aside class="w-80 h-full border-r border-white/5 bg-[#0a0a0c] flex flex-col relative z-50">
    <div class="p-6 border-b border-white/5 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30">
          <TrendingUp class="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 class="font-bold text-gray-100 tracking-tight">Constructor</h2>
          <p class="text-[10px] uppercase font-bold text-primary tracking-widest">v2.4 Engine</p>
        </div>
      </div>
      <button @click="emit('close')" class="p-2 hover:bg-white/5 rounded-lg text-gray-400 transition-colors md:hidden">
        <X class="w-5 h-5" />
      </button>
    </div>

    <div class="flex-1 overflow-y-auto p-6 space-y-8">
      <div>
        <h3 class="text-xs uppercase font-semibold text-gray-500 tracking-wider mb-4 px-2">Widgets</h3>
        <div class="space-y-2">
          <button v-for="w in widgetTypes" :key="w.type" @click="handleAdd(w.type)" 
            class="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 border border-white/0 hover:border-white/5 transition-all group">
            <div class="w-10 h-10 rounded-lg bg-surface/80 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
              <component :is="w.icon" :class="['w-5 h-5', w.color]" />
            </div>
            <div class="text-left">
              <span class="block text-sm font-semibold text-gray-200 group-hover:text-primary transition-colors">{{ w.type }}</span>
              <span class="block text-[11px] text-gray-500">{{ w.desc }}</span>
            </div>
            <Plus class="w-4 h-4 ml-auto text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
      </div>

      <div class="pt-8 border-t border-white/5">
        <h3 class="text-xs uppercase font-semibold text-gray-500 tracking-wider mb-4 px-2">Settings</h3>
        <!-- Additional settings can go here -->
        <div class="glass p-4 rounded-2xl relative overflow-hidden group">
          <div class="relative z-10">
            <p class="text-sm font-semibold text-gray-200 mb-1">Expert Mode</p>
            <p class="text-[11px] text-gray-500">Enable advanced features and custom JSON themes.</p>
          </div>
          <div class="absolute -right-4 -bottom-4 w-16 h-16 bg-primary/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
        </div>
      </div>
    </div>

    <div class="p-6 border-t border-white/5 flex items-center gap-3">
      <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-purple-500"></div>
      <div>
        <p class="text-xs font-semibold text-gray-200 leading-none">Developer</p>
        <p class="text-[10px] text-gray-500 mt-1">Status: Active</p>
      </div>
      <Github class="w-4 h-4 ml-auto text-gray-600 hover:text-white cursor-pointer" />
    </div>
  </aside>
</template>
