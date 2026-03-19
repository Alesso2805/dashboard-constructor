<script setup lang="ts">
import { ChevronRight, Zap, Target, Layers } from 'lucide-vue-next'

const activities = [
  { id: 1, type: 'Event', icon: Zap, text: 'Deploy to Vercel', time: '2m ago', color: 'text-yellow-400' },
  { id: 2, type: 'Action', icon: Target, text: 'User reached goal', time: '14m ago', color: 'text-emerald-400' },
  { id: 3, type: 'Update', icon: Layers, text: 'Metadata enriched', time: '1h ago', color: 'text-blue-400' },
  { id: 4, type: 'Event', icon: Zap, text: 'API Cache hit', time: '3h ago', color: 'text-yellow-400' },
]
</script>

<template>
  <div class="w-full flex-1 min-h-0 overflow-y-auto space-y-4 px-1 pr-2">
    <div v-for="a in activities" :key="a.id" 
      class="flex items-center gap-4 group/item cursor-pointer hover:translate-x-1 transition-transform">
      <div class="w-8 h-8 rounded-lg bg-surface flex items-center justify-center border border-white/5 transition-colors group-hover/item:border-white/20">
        <component :is="a.icon" :class="['w-4 h-4', a.color]" />
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-xs font-semibold text-gray-200 truncate">{{ a.text }}</p>
        <p class="text-[10px] text-gray-500 font-medium">{{ a.time }}</p>
      </div>
      <ChevronRight class="w-3.5 h-3.5 text-gray-700 opacity-0 group-hover/item:opacity-100 transition-opacity" />
    </div>
  </div>
</template>
