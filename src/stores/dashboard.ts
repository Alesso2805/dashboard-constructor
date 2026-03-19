import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export interface WidgetConfig {
  id: string
  type: 'Chart' | 'KPI' | 'Activity' | 'Crypto' | 'Settings'
  title: string
  x: number
  y: number
  w: number
  h: number
  data?: any
}

const STORAGE_KEY = 'dashboard-widgets'

export const DEFAULT_WIDGETS: WidgetConfig[] = [
  { id: 'w1', type: 'KPI', title: 'Total Revenue', x: 0, y: 0, w: 1, h: 1, data: { value: '$12,450', change: '+12.5%' } },
  { id: 'w2', type: 'KPI', title: 'Active Users', x: 1, y: 0, w: 1, h: 1, data: { value: '1,284', change: '+5.2%' } },
  { id: 'w3', type: 'Chart', title: 'User Growth', x: 0, y: 1, w: 2, h: 2 },
  { id: 'w4', type: 'Activity', title: 'Recent Events', x: 2, y: 0, w: 1, h: 3 },
]

export const CRYPTO_WIDGETS: WidgetConfig[] = [
  { id: 'c1', type: 'Crypto', title: 'Live Prices', x: 0, y: 0, w: 2, h: 2 },
  { id: 'c2', type: 'KPI', title: 'BTC Dominance', x: 2, y: 0, w: 1, h: 1, data: { value: '52.4%', change: '+1.3%' } },
  { id: 'c3', type: 'Activity', title: 'Market Events', x: 2, y: 1, w: 1, h: 1 },
]

function loadFromStorage(key: string, defaults: WidgetConfig[]): WidgetConfig[] {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : defaults
  } catch {
    return defaults
  }
}

export const useDashboardStore = defineStore('dashboard', () => {
  const widgets = ref<WidgetConfig[]>(loadFromStorage(STORAGE_KEY, DEFAULT_WIDGETS))

  watch(widgets, (newWidgets) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newWidgets))
  }, { deep: true })

  const loadDashboard = (id: string) => {
    if (id === 'crypto') {
      const key = `dashboard-${id}`
      widgets.value = loadFromStorage(key, CRYPTO_WIDGETS)
      watch(widgets, (v) => localStorage.setItem(key, JSON.stringify(v)), { deep: true })
    } else {
      widgets.value = loadFromStorage(STORAGE_KEY, DEFAULT_WIDGETS)
    }
  }

  const addWidget = (type: WidgetConfig['type']) => {
    widgets.value.push({
      id: `w${Date.now()}`,
      type,
      title: `New ${type}`,
      x: 0, y: 0,
      w: type === 'Chart' || type === 'Crypto' ? 2 : 1,
      h: type === 'Activity' || type === 'Crypto' ? 2 : 1,
    })
  }

  const removeWidget = (id: string) => {
    widgets.value = widgets.value.filter(w => w.id !== id)
  }

  const updateWidgetTitle = (id: string, title: string) => {
    const w = widgets.value.find(w => w.id === id)
    if (w) w.title = title
  }

  const reorderWidgets = (oldIndex: number, newIndex: number) => {
    const updated = [...widgets.value]
    const [moved] = updated.splice(oldIndex, 1)
    updated.splice(newIndex, 0, moved)
    widgets.value = updated
  }

  const resetDashboard = () => {
    widgets.value = [...DEFAULT_WIDGETS]
  }

  return {
    widgets,
    loadDashboard,
    addWidget,
    removeWidget,
    updateWidgetTitle,
    reorderWidgets,
    resetDashboard,
  }
})
