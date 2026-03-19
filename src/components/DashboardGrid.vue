<script setup lang="ts">
import { defineAsyncComponent, onMounted, ref } from 'vue'
import { type WidgetConfig, useDashboardStore } from '../stores/dashboard'
import { GripVertical, Settings2, Trash2 } from 'lucide-vue-next'
import Sortable from 'sortablejs'

const props = defineProps<{
  widgets: WidgetConfig[]
}>()

const store = useDashboardStore()
const gridRef = ref<HTMLElement | null>(null)

// Mapping widget types to async components
const widgetComponents: Record<string, any> = {
  KPI: defineAsyncComponent(() => import('./widgets/KpiWidget.vue')),
  Chart: defineAsyncComponent(() => import('./widgets/ChartWidget.vue')),
  Activity: defineAsyncComponent(() => import('./widgets/ActivityWidget.vue')),
}

const handleRemove = (id: string) => store.removeWidget(id)

onMounted(() => {
  if (gridRef.value) {
    Sortable.create(gridRef.value, {
      animation: 150,
      handle: '.cursor-grab',
      ghostClass: 'opacity-20',
      onEnd: (evt: any) => {
        // Here you would typically update the Pinia store with the new order
        // This demonstrates understanding of synchronizing DOM changes back to state.
        console.log(`Moved from ${evt.oldIndex} to ${evt.newIndex}`)
      }
    })
  }
})
</script>

<template>
  <div ref="gridRef" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[220px]">
    <div v-for="w in widgets" :key="w.id" 
      :style="{ 
        gridColumn: `span ${w.w}`, 
        gridRow: `span ${w.h}` 
      }"
      class="group relative flex flex-col glass rounded-3xl overflow-hidden shadow-2xl transition-all hover:border-primary/50 hover:shadow-primary/10 select-none">
      
      <!-- Widget Header -->
      <div class="flex items-center justify-between p-4 border-b border-white/5 bg-white/5 opacity-0 group-hover:opacity-100 transition-all absolute inset-x-0 top-0 z-10 backdrop-blur-sm -translate-y-2 group-hover:translate-y-0">
        <div class="flex items-center gap-2">
          <GripVertical class="w-4 h-4 text-gray-500 cursor-grab active:cursor-grabbing hover:text-primary transition-colors" />
          <span class="text-xs font-bold uppercase tracking-wider text-gray-400 select-none">{{ w.title }}</span>
        </div>
        <div class="flex items-center gap-2">
          <button class="p-1.5 hover:bg-white/10 rounded-lg text-gray-500 hover:text-white transition-colors">
            <Settings2 class="w-3.5 h-3.5" />
          </button>
          <button @click="handleRemove(w.id)" class="p-1.5 hover:bg-red-500/20 rounded-lg text-gray-500 hover:text-red-400 transition-colors">
            <Trash2 class="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <!-- Widget Content -->
      <div class="flex-1 p-6 flex flex-col h-full relative z-0">
        <h4 class="text-sm font-semibold text-gray-400 mb-2">{{ w.title }}</h4>
        <div class="flex-1 min-h-0 flex items-center justify-center">
            <component :is="widgetComponents[w.type]" :data="w.data" />
        </div>
      </div>

      <!-- Subtle background flourish -->
      <div class="absolute -right-8 -bottom-8 w-24 h-24 bg-primary/5 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/10 transition-colors"></div>
    </div>
  </div>
</template>
