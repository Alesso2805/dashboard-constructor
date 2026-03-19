<script setup lang="ts">
import { ref } from 'vue'
import { useDashboardStore } from '../stores/dashboard'
import Sidebar from './Sidebar.vue'
import DashboardGrid from './DashboardGrid.vue'
import { LayoutDashboard, Settings2, Search } from 'lucide-vue-next'

const store = useDashboardStore()
const isSidebarOpen = ref(true)

const toggleSidebar = () => isSidebarOpen.value = !isSidebarOpen.value
</script>

<template>
  <div class="flex h-screen overflow-hidden">
    <!-- Sidebar -->
    <Sidebar v-if="isSidebarOpen" @close="toggleSidebar" />

    <!-- Main Content -->
    <main class="flex-1 flex flex-col min-w-0 bg-[#0a0a0c]">
      <!-- Header -->
      <header class="h-16 flex items-center justify-between px-6 border-b border-white/5 glass">
        <div class="flex items-center gap-4">
          <button @click="toggleSidebar" v-if="!isSidebarOpen" class="p-2 hover:bg-white/5 rounded-lg transition-colors">
            <LayoutDashboard class="w-6 h-6 text-primary" />
          </button>
          <div class="flex items-center gap-2">
            <h1 class="text-xl font-bold gradient-text">Executive Dashboard</h1>
            <span class="text-xs bg-white/5 px-2 py-0.5 rounded-full text-gray-400">Constructor</span>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <div class="flex items-center gap-2 glass-pill bg-white/5">
            <Search class="w-4 h-4 text-gray-400" />
            <span class="text-sm text-gray-500">Search widgets...</span>
          </div>
          <button class="p-2 hover:bg-white/5 rounded-full transition-colors relative">
            <Settings2 class="w-5 h-5 text-gray-400" />
            <span class="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full border-2 border-[#0a0a0c]"></span>
          </button>
        </div>
      </header>

      <!-- Dashboard Grid -->
      <div class="flex-1 overflow-y-auto p-8 relative">
        <div class="max-w-7xl mx-auto h-full">
           <DashboardGrid :widgets="store.widgets" />
        </div>
      </div>
    </main>
  </div>
</template>
