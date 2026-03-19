<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ArrowRight, Zap, BarChart3, Lock } from 'lucide-vue-next'

const router = useRouter()

const dashboards = [
  { id: 'executive', label: 'Executive', description: 'KPIs, Growth & Activity', icon: BarChart3, color: 'from-blue-500 to-purple-600' },
  { id: 'crypto', label: 'Crypto Tracker', description: 'Live prices from CoinGecko API', icon: Zap, color: 'from-yellow-500 to-orange-500' },
  { id: 'analytics', label: 'Analytics', description: 'Coming soon', icon: Lock, color: 'from-gray-600 to-gray-700', disabled: true },
]

const goTo = (id: string) => router.push({ name: 'dashboard', params: { id } })
</script>

<template>
  <div class="min-h-screen bg-background flex flex-col items-center justify-center px-6">
    <div class="text-center mb-16">
      <h1 class="text-5xl font-black tracking-tight mb-4">
        <span class="gradient-text">Your Data,</span>
        <br />Your Layout.
      </h1>
      <p class="text-gray-500 max-w-md mx-auto text-sm leading-relaxed">
        A low-code dashboard platform built with Vue 3, Pinia, and real-time API data.
        <br />Drag, drop, and build dashboards that persist across sessions.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl">
      <button
        v-for="d in dashboards"
        :key="d.id"
        @click="!d.disabled && goTo(d.id)"
        :disabled="d.disabled"
        :class="[
          'group relative text-left p-6 rounded-3xl glass border transition-all duration-300 overflow-hidden',
          d.disabled
            ? 'opacity-40 cursor-not-allowed'
            : 'hover:border-white/20 hover:scale-[1.02] cursor-pointer'
        ]"
      >
        <div :class="['w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4 transition-transform group-hover:scale-110', d.color]">
          <component :is="d.icon" class="w-6 h-6 text-white" />
        </div>
        <h3 class="font-bold text-gray-100 mb-1">{{ d.label }}</h3>
        <p class="text-xs text-gray-500">{{ d.description }}</p>
        <ArrowRight v-if="!d.disabled" class="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
        <div :class="['absolute -right-6 -bottom-6 w-20 h-20 rounded-full blur-2xl opacity-20 bg-gradient-to-br transition-opacity group-hover:opacity-40', d.color]"></div>
      </button>
    </div>

    <p class="mt-10 text-[10px] text-gray-700 uppercase tracking-widest">
      Built with Vue 3 · Pinia · Tailwind CSS v4 · TypeScript
    </p>
  </div>
</template>
