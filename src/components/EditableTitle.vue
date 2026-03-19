<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { useDashboardStore } from '../stores/dashboard'

const props = defineProps<{ widgetId: string; title: string }>()

const store = useDashboardStore()
const isEditing = ref(false)
const editedTitle = ref('')
const inputRef = ref<HTMLInputElement | null>(null)

const startEditing = async () => {
  editedTitle.value = props.title
  isEditing.value = true
  await nextTick()
  inputRef.value?.focus()
  inputRef.value?.select()
}

const commitEdit = () => {
  if (editedTitle.value.trim()) {
    store.updateWidgetTitle(props.widgetId, editedTitle.value.trim())
  }
  isEditing.value = false
}

const cancelEdit = () => {
  isEditing.value = false
}
</script>

<template>
  <div class="flex items-center gap-1 min-w-0">
    <input
      v-if="isEditing"
      ref="inputRef"
      v-model="editedTitle"
      @blur="commitEdit"
      @keyup.enter="commitEdit"
      @keyup.escape="cancelEdit"
      class="bg-transparent border-b border-primary text-xs font-bold uppercase tracking-wider text-gray-300 outline-none w-full min-w-0 placeholder:text-gray-600"
      :placeholder="title"
    />
    <span
      v-else
      @dblclick="startEditing"
      class="text-xs font-bold uppercase tracking-wider text-gray-500 truncate cursor-text hover:text-gray-300 transition-colors"
      title="Double-click to rename"
    >
      {{ title }}
    </span>
  </div>
</template>
