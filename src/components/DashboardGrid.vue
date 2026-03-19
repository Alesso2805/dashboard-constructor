<script setup lang="ts">
import { defineAsyncComponent, onMounted, ref } from 'vue'
import { type WidgetConfig, useDashboardStore } from '../stores/dashboard'
import { GripVertical, Settings2, Trash2 } from 'lucide-vue-next'
import Sortable from 'sortablejs'
import EditableTitle from './EditableTitle.vue'

const props = defineProps<{ widgets: WidgetConfig[] }>()

const store = useDashboardStore()
const gridRef = ref<HTMLElement | null>(null)

const widgetComponents: Record<string, any> = {
  KPI: defineAsyncComponent(() => import('./widgets/KpiWidget.vue')),
  Chart: defineAsyncComponent(() => import('./widgets/ChartWidget.vue')),
  Activity: defineAsyncComponent(() => import('./widgets/ActivityWidget.vue')),
  Crypto: defineAsyncComponent(() => import('./widgets/CryptoWidget.vue')),
}

const handleRemove = (id: string) => store.removeWidget(id)

onMounted(() => {
  if (gridRef.value) {
    Sortable.create(gridRef.value, {
      animation: 150,
      handle: '.drag-handle',
      ghostClass: 'opacity-20',
      onEnd: (evt: any) => {
        if (evt.oldIndex !== undefined && evt.newIndex !== undefined) {
          store.reorderWidgets(evt.oldIndex, evt.newIndex)
        }
      },
    })
  }
})
</script>

<template>
  <div ref="gridRef" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 auto-rows-[220px]">
    <div
      v-for="w in widgets"
      :key="w.id"
      :style="{ gridColumn: `span ${w.w}`, gridRow: `span ${w.h}` }"
      class="group relative flex flex-col glass rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 hover:border-primary/40 hover:shadow-primary/10 select-none"
    >
      <div class="flex items-center justify-between px-3 py-2 opacity-0 group-hover:opacity-100 transition-all duration-200 absolute inset-x-0 top-0 z-20 bg-black/50 backdrop-blur-sm rounded-t-3xl -translate-y-1 group-hover:translate-y-0">
        <div class="flex items-center gap-2 flex-1 min-w-0">
          <GripVertical class="drag-handle shrink-0 w-3.5 h-3.5 text-gray-600 cursor-grab active:cursor-grabbing hover:text-primary transition-colors" />
        </div>
        <div class="flex items-center gap-1">
          <button class="p-1 hover:bg-white/10 rounded-md text-gray-600 hover:text-white transition-colors">
            <Settings2 class="w-3 h-3" />
          </button>
          <button @click="handleRemove(w.id)" class="p-1 hover:bg-red-500/20 rounded-md text-gray-600 hover:text-red-400 transition-colors">
            <Trash2 class="w-3 h-3" />
          </button>
        </div>
      </div>

      <div class="flex-1 min-h-0 flex flex-col p-5 pt-5 overflow-hidden">
        <EditableTitle :widget-id="w.id" :title="w.title" class="mb-3 shrink-0" />
        <div class="flex-1 min-h-0 w-full">
          <component :is="widgetComponents[w.type]" :data="w.data" />
        </div>
      </div>

      <div class="absolute -right-8 -bottom-8 w-24 h-24 bg-primary/5 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/10 transition-colors"></div>
    </div>
  </div>
</template>
