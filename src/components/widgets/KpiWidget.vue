<script setup lang="ts">
import { TrendingUp, TrendingDown } from 'lucide-vue-next'

const props = defineProps<{
  data?: {
    value: string;
    change: string;
    isNegative?: boolean;
  }
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-2 p-4 text-center w-full">
    <div class="text-4xl font-extrabold tracking-tight text-white mb-1">
      {{ data?.value || '$2,450' }}
    </div>
    <div :class="['flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-bold leading-none', 
      data?.isNegative ? 'bg-red-500/10 text-red-500' : 'bg-emerald-500/10 text-emerald-500']">
      <component :is="data?.isNegative ? TrendingDown : TrendingUp" class="w-3 h-3" />
      {{ data?.change || '+12.5%' }}
    </div>
  </div>
</template>
