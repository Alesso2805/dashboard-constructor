<script setup lang="ts">
import { useCryptoData } from '../../composables/useCryptoData'
import { RefreshCw, TrendingUp, TrendingDown } from 'lucide-vue-next'

const { prices, isLoading, error, refresh } = useCryptoData()

const formatPrice = (price: string) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: Number(price) > 1000 ? 0 : 2,
  }).format(Number(price))

const isPositive = (change: string) => Number(change) >= 0
</script>

<template>
  <div class="w-full h-full flex flex-col gap-1.5 overflow-hidden">
    <div v-if="isLoading" class="flex-1 flex items-center justify-center gap-2 text-gray-600">
      <RefreshCw class="w-4 h-4 animate-spin text-primary" />
      <span class="text-xs">Fetching live prices...</span>
    </div>

    <div v-else-if="error" class="flex-1 flex flex-col items-center justify-center gap-2">
      <p class="text-xs text-red-400/80 font-semibold">{{ error }}</p>
      <button
        @click="refresh"
        class="text-[10px] px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 transition-colors flex items-center gap-1.5"
      >
        <RefreshCw class="w-3 h-3" /> Retry
      </button>
    </div>

    <template v-else>
      <div
        v-for="coin in prices"
        :key="coin.id"
        class="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/5 transition-colors group"
      >
        <div class="w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center shrink-0 group-hover:border-white/10 transition-colors">
          <span class="text-[10px] font-black text-gray-300 uppercase">{{ coin.symbol.slice(0, 3) }}</span>
        </div>

        <div class="flex-1 min-w-0">
          <p class="text-xs font-bold text-gray-200 leading-none">{{ coin.name }}</p>
          <p class="text-[11px] font-mono text-gray-400 mt-0.5">{{ formatPrice(coin.priceUsd) }}</p>
        </div>

        <div
          :class="[
            'flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full shrink-0',
            isPositive(coin.changePercent24Hr)
              ? 'bg-emerald-500/15 text-emerald-400'
              : 'bg-red-500/15 text-red-400'
          ]"
        >
          <component
            :is="isPositive(coin.changePercent24Hr) ? TrendingUp : TrendingDown"
            class="w-2.5 h-2.5"
          />
          {{ Math.abs(Number(coin.changePercent24Hr)).toFixed(2) }}%
        </div>
      </div>

      <div class="mt-auto pt-2 border-t border-white/5 flex items-center justify-between px-1">
        <span class="text-[9px] text-gray-700 uppercase tracking-wider font-semibold">Live · CoinCap API</span>
        <button
          @click="refresh"
          class="p-1 hover:bg-white/5 rounded-md text-gray-600 hover:text-primary transition-colors"
          title="Refresh"
        >
          <RefreshCw class="w-3 h-3" />
        </button>
      </div>
    </template>
  </div>
</template>
