<template>
  <div class="flex flex-col items-center justify-center p-8" :class="containerClass">
    <!-- Spinner -->
    <div class="relative">
      <div 
        class="animate-spin rounded-full border-4 border-gray-200 dark:border-gray-700"
        :class="[sizeClasses, spinnerBorderClass]"
      ></div>
      <div 
        class="absolute inset-0 rounded-full border-4 border-transparent"
        :class="[sizeClasses, 'border-t-primary-500 animate-spin']"
        style="animation-duration: 0.8s;"
      ></div>
    </div>

    <!-- Loading Text -->
    <p v-if="text" class="mt-4 text-gray-500 dark:text-gray-400 text-sm animate-pulse">
      {{ text }}
    </p>

    <!-- Slot for additional content -->
    <slot></slot>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value)
  },
  text: {
    type: String,
    default: ''
  },
  fullScreen: {
    type: Boolean,
    default: false
  }
})

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  }
  return sizes[props.size]
})

const spinnerBorderClass = computed(() => {
  const borders = {
    sm: 'border-2',
    md: 'border-4',
    lg: 'border-4',
    xl: 'border-8'
  }
  return borders[props.size]
})

const containerClass = computed(() => {
  if (props.fullScreen) {
    return 'fixed inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50'
  }
  return ''
})
</script>
