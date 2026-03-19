<script setup lang="ts">
import { useDashboardStore } from '../stores/dashboard'
import { Plus, BarChart3, TrendingUp, Activity, X, Github, RotateCcw, Bitcoin } from 'lucide-vue-next'

const store = useDashboardStore()
const emit = defineEmits(['close'])

const widgetTypes = [
  { type: 'KPI', icon: TrendingUp, color: 'text-emerald-400', desc: 'Real-time metrics' },
  { type: 'Chart', icon: BarChart3, color: 'text-blue-400', desc: 'Data visualization' },
  { type: 'Activity', icon: Activity, color: 'text-purple-400', desc: 'System activity' },
  { type: 'Crypto', icon: Bitcoin, color: 'text-yellow-400', desc: 'Live prices · API' },
] as const

const handleAdd = (type: any) => store.addWidget(type)
</script>

<template>
  <aside class="w-72 h-full border-r border-white/5 bg-background flex flex-col relative z-50">
    <div class="p-5 border-b border-white/5 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30">
          <TrendingUp class="w-4 h-4 text-primary" />
        </div>
        <div>
          <h2 class="font-bold text-gray-100 text-sm tracking-tight">Constructor</h2>
          <p class="text-[9px] uppercase font-bold text-primary tracking-widest">v3.0 Pro</p>
        </div>
      </div>
      <button @click="emit('close')" class="p-1.5 hover:bg-white/5 rounded-lg text-gray-500 transition-colors">
        <X class="w-4 h-4" />
      </button>
    </div>

    <div class="flex-1 overflow-y-auto p-5 space-y-6">
      <div>
        <h3 class="text-[10px] uppercase font-bold text-gray-600 tracking-wider mb-3">Add Widget</h3>
        <div class="space-y-1.5">
          <button
            v-for="w in widgetTypes"
            :key="w.type"
            @click="handleAdd(w.type)"
            class="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all group"
          >
            <div class="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
              <component :is="w.icon" :class="['w-4 h-4', w.color]" />
            </div>
            <div class="text-left">
              <span class="block text-xs font-semibold text-gray-300 group-hover:text-white transition-colors">{{ w.type }}</span>
              <span class="block text-[10px] text-gray-600">{{ w.desc }}</span>
            </div>
            <Plus class="w-3.5 h-3.5 ml-auto text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
      </div>

      <div class="border-t border-white/5 pt-6 space-y-3">
        <h3 class="text-[10px] uppercase font-bold text-gray-600 tracking-wider">Settings</h3>

        <button
          @click="store.resetDashboard()"
          class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-500/10 border border-transparent hover:border-red-500/20 text-gray-600 hover:text-red-400 transition-all group"
        >
          <RotateCcw class="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
          <span class="text-xs font-semibold">Reset Layout</span>
        </button>
      </div>
    </div>

    <div class="p-5 border-t border-white/5 flex items-center gap-3">
      <div class="w-7 h-7 rounded-full bg-gradient-to-tr from-primary to-purple-500 shrink-0"></div>
      <div class="min-w-0">
        <p class="text-xs font-semibold text-gray-300 leading-none truncate">Developer Portfolio</p>
        <p class="text-[9px] text-gray-600 mt-0.5">Vue 3 · Pinia · TypeScript</p>
      </div>
      <Github class="w-4 h-4 ml-auto text-gray-600 hover:text-white cursor-pointer shrink-0 transition-colors" />
    </div>
  </aside>
</template>
