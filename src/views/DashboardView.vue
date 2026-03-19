<script setup lang="ts">
import { useRoute } from 'vue-router'
import DashboardContainer from '../components/DashboardContainer.vue'

const route = useRoute()
const dashboardId = route.params.id as string
</script>

<template>
  <div class="min-h-screen bg-background text-gray-100">
    <DashboardContainer :dashboard-id="dashboardId" />
  </div>
</template>
