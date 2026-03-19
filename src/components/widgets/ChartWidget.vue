<script setup lang="ts">
const generateChartData = () => {
  return Array.from({ length: 12 }, () => ({
    val: Math.floor(Math.random() * 60) + 20,
    h: `${Math.floor(Math.random() * 80) + 20}%`
  }))
}

const data = generateChartData()
</script>

<template>
  <div class="w-full h-full flex flex-col pt-4">
    <div class="flex-1 flex items-end justify-between gap-1 group/bars">
      <div v-for="(item, i) in data" :key="i" 
        class="flex-1 bg-primary/20 hover:bg-primary/60 transition-all rounded-t-sm relative group/bar cursor-help"
        :style="{ height: item.h }">
        <div class="absolute -top-6 left-1/2 -translate-x-1/2 bg-white text-[10px] text-black px-1.5 py-0.5 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap font-bold">
          {{ item.val }}k
        </div>
      </div>
    </div>
    <div class="flex justify-between mt-3 text-[10px] text-gray-500 font-bold uppercase tracking-widest px-1">
      <span>Jan</span>
      <span>JUN</span>
      <span>DEC</span>
    </div>
  </div>
</template>
