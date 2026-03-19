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
  <div class="w-full h-full overflow-y-auto space-y-3 pr-1">
    <div
      v-for="a in activities"
      :key="a.id"
      class="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 cursor-pointer transition-all group/item"
    >
      <div class="shrink-0 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 group-hover/item:border-white/20 transition-colors">
        <component :is="a.icon" :class="['w-4 h-4', a.color]" />
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-xs font-semibold text-gray-200 truncate leading-tight">{{ a.text }}</p>
        <p class="text-[10px] text-gray-500 font-medium mt-0.5">{{ a.time }}</p>
      </div>
      <ChevronRight class="shrink-0 w-3 h-3 text-gray-600 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 transition-all" />
    </div>
  </div>
</template>
