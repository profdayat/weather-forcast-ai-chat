<template>
  <footer class="mt-auto py-6 text-center text-sm text-gray-500 dark:text-gray-400">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
        <!-- Credits -->
        <div class="flex items-center space-x-2">
          <span>Powered by</span>
          <a 
            href="https://open-meteo.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            class="text-primary-500 hover:text-primary-600 transition-colors"
          >
            Open-Meteo
          </a>
          <span>&</span>
          <a 
            href="https://ai.google.dev/" 
            target="_blank" 
            rel="noopener noreferrer"
            class="text-primary-500 hover:text-primary-600 transition-colors"
          >
            Google Gemini
          </a>
        </div>

        <!-- Last Updated -->
        <div v-if="lastUpdated" class="text-xs">
          Last updated: {{ formattedLastUpdated }}
        </div>
      </div>

      <!-- Copyright -->
      <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 text-center">
        <p>&copy; {{ currentYear }} Weather AI. All rights reserved.</p>
        <p class="mt-1">
          Developed by 
          <a 
            href="https://github.com/profdayat" 
            target="_blank" 
            rel="noopener noreferrer"
            class="text-primary-500 hover:text-primary-600 transition-colors font-medium"
          >Dayat</a>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { formatTime } from '@/utils/dateUtils'

const props = defineProps({
  lastUpdated: {
    type: String,
    default: null
  }
})

const currentYear = new Date().getFullYear()

const formattedLastUpdated = computed(() => {
  if (!props.lastUpdated) return ''
  return formatTime(props.lastUpdated)
})
</script>
