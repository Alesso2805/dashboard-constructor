import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface WidgetConfig {
  id: string
  type: 'Chart' | 'KPI' | 'Activity' | 'Search' | 'Settings'
  title: string
  x: number
  y: number
  w: number
  h: number
  data?: any
}

export const useDashboardStore = defineStore('dashboard', () => {
  const widgets = ref<WidgetConfig[]>([
    { id: 'w1', type: 'KPI', title: 'Total Revenue', x: 0, y: 0, w: 1, h: 1, data: { value: '$12,450', change: '+12.5%' } },
    { id: 'w2', type: 'KPI', title: 'Active Users', x: 1, y: 0, w: 1, h: 1, data: { value: '1,284', change: '+5.2%' } },
    { id: 'w3', type: 'Chart', title: 'User Growth', x: 0, y: 1, w: 2, h: 2 },
    { id: 'w4', type: 'Activity', title: 'Recent Events', x: 2, y: 0, w: 1, h: 3 },
  ])

  const addWidget = (type: WidgetConfig['type']) => {
    const id = `w${Date.now()}`
    widgets.value.push({
      id,
      type,
      title: `New ${type}`,
      x: 0,
      y: 0,
      w: type === 'Chart' ? 2 : 1,
      h: type === 'Chart' ? 2 : 1,
    })
  }

  const removeWidget = (id: string) => {
    widgets.value = widgets.value.filter(w => w.id !== id)
  }

  const updateWidgetPosition = (id: string, x: number, y: number) => {
    const widget = widgets.value.find(w => w.id === id)
    if (widget) {
      widget.x = x
      widget.y = y
    }
  }

  return {
    widgets,
    addWidget,
    removeWidget,
    updateWidgetPosition
  }
})
