<template>
  <div 
    class="rounded-xl p-4 animate-fade-in"
    :class="containerClasses"
    role="alert"
  >
    <div class="flex items-start space-x-3">
      <!-- Icon -->
      <div class="flex-shrink-0">
        <svg 
          v-if="type === 'error'" 
          class="w-5 h-5 text-red-500" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <svg 
          v-else-if="type === 'warning'" 
          class="w-5 h-5 text-yellow-500" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <svg 
          v-else-if="type === 'info'" 
          class="w-5 h-5 text-blue-500" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <svg 
          v-else 
          class="w-5 h-5 text-green-500" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>

      <!-- Content -->
      <div class="flex-1 min-w-0">
        <h3 v-if="title" class="text-sm font-medium" :class="titleClasses">
          {{ title }}
        </h3>
        <p class="text-sm" :class="messageClasses">
          {{ message }}
        </p>
        
        <!-- Slot for additional content -->
        <slot></slot>
      </div>

      <!-- Dismiss Button -->
      <button 
        v-if="dismissible"
        @click="$emit('dismiss')"
        class="flex-shrink-0 p-1 rounded-full transition-colors"
        :class="dismissButtonClasses"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Retry Button -->
    <div v-if="showRetry" class="mt-3">
      <button
        @click="$emit('retry')"
        class="text-sm font-medium underline transition-colors"
        :class="retryButtonClasses"
      >
        Try again
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  type: {
    type: String,
    default: 'error',
    validator: (value) => ['error', 'warning', 'info', 'success'].includes(value)
  },
  title: {
    type: String,
    default: ''
  },
  message: {
    type: String,
    required: true
  },
  dismissible: {
    type: Boolean,
    default: true
  },
  showRetry: {
    type: Boolean,
    default: false
  }
})

defineEmits(['dismiss', 'retry'])

const containerClasses = computed(() => {
  const classes = {
    error: 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800',
    warning: 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800',
    info: 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800',
    success: 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
  }
  return classes[props.type]
})

const titleClasses = computed(() => {
  const classes = {
    error: 'text-red-800 dark:text-red-200',
    warning: 'text-yellow-800 dark:text-yellow-200',
    info: 'text-blue-800 dark:text-blue-200',
    success: 'text-green-800 dark:text-green-200'
  }
  return classes[props.type]
})

const messageClasses = computed(() => {
  const classes = {
    error: 'text-red-700 dark:text-red-300',
    warning: 'text-yellow-700 dark:text-yellow-300',
    info: 'text-blue-700 dark:text-blue-300',
    success: 'text-green-700 dark:text-green-300'
  }
  return classes[props.type]
})

const dismissButtonClasses = computed(() => {
  const classes = {
    error: 'text-red-500 hover:bg-red-100 dark:hover:bg-red-800',
    warning: 'text-yellow-500 hover:bg-yellow-100 dark:hover:bg-yellow-800',
    info: 'text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-800',
    success: 'text-green-500 hover:bg-green-100 dark:hover:bg-green-800'
  }
  return classes[props.type]
})

const retryButtonClasses = computed(() => {
  const classes = {
    error: 'text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-200',
    warning: 'text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-200',
    info: 'text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200',
    success: 'text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-200'
  }
  return classes[props.type]
})
</script>
