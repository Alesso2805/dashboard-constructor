<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useDashboardStore } from '../stores/dashboard'
import Sidebar from './Sidebar.vue'
import DashboardGrid from './DashboardGrid.vue'
import { LayoutDashboard, Settings2, Search, ArrowLeft } from 'lucide-vue-next'

const props = defineProps<{ dashboardId: string }>()
const router = useRouter()
const store = useDashboardStore()
const isSidebarOpen = ref(true)

onMounted(() => store.loadDashboard(props.dashboardId))

const toggleSidebar = () => isSidebarOpen.value = !isSidebarOpen.value
</script>

<template>
  <div class="flex h-screen overflow-hidden">
    <Sidebar v-if="isSidebarOpen" @close="toggleSidebar" />

    <main class="flex-1 flex flex-col min-w-0 bg-background">
      <header class="h-16 flex items-center justify-between px-6 border-b border-white/5 glass shrink-0">
        <div class="flex items-center gap-3">
          <button @click="router.push('/')" class="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-500 hover:text-white">
            <ArrowLeft class="w-4 h-4" />
          </button>
          <button v-if="!isSidebarOpen" @click="toggleSidebar" class="p-2 hover:bg-white/5 rounded-lg transition-colors">
            <LayoutDashboard class="w-5 h-5 text-primary" />
          </button>
          <div>
            <h1 class="text-base font-bold gradient-text leading-none capitalize">{{ dashboardId }} Dashboard</h1>
            <p class="text-[10px] text-gray-600 mt-0.5 uppercase tracking-wider">Constructor</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <div class="flex items-center gap-2 glass-pill">
            <Search class="w-3.5 h-3.5 text-gray-500" />
            <span class="text-xs text-gray-600">Search...</span>
          </div>
          <button class="p-2 hover:bg-white/5 rounded-full transition-colors relative">
            <Settings2 class="w-4 h-4 text-gray-500" />
            <span class="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full"></span>
          </button>
        </div>
      </header>

      <div class="flex-1 overflow-y-auto p-6">
        <div class="max-w-7xl mx-auto">
          <DashboardGrid :widgets="store.widgets" />
        </div>
      </div>
    </main>
  </div>
</template>
