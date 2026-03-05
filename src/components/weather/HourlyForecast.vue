<template>
  <div class="weather-card animate-fade-in">
    <!-- Header -->
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white flex items-center space-x-2">
        <svg class="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>Hourly Forecast</span>
      </h3>
      <span class="text-sm text-gray-500 dark:text-gray-400">Next 24 hours</span>
    </div>

    <!-- Horizontal Scrollable Forecast -->
    <div class="relative">
      <!-- Scroll Container -->
      <div 
        ref="scrollContainer"
        class="flex space-x-4 overflow-x-auto pb-2 hide-scrollbar scroll-smooth"
      >
        <div
          v-for="(hour, index) in displayHours"
          :key="hour.time"
          class="flex-shrink-0 w-20 text-center p-3 rounded-xl transition-all duration-200"
          :class="[
            index === 0 
              ? 'bg-primary-500/10 dark:bg-primary-500/20 ring-1 ring-primary-500/30' 
              : 'hover:bg-gray-100 dark:hover:bg-gray-700/50'
          ]"
        >
          <!-- Time -->
          <p class="text-sm font-medium text-gray-600 dark:text-gray-300">
            {{ index === 0 ? 'Now' : formatHour(hour.time) }}
          </p>

          <!-- Icon -->
          <div class="my-2 flex justify-center">
            <WeatherIcon :icon="getIcon(hour.weatherCode, hour.isDay)" size="sm" />
          </div>

          <!-- Temperature -->
          <p class="text-lg font-semibold text-gray-900 dark:text-white">
            {{ Math.round(hour.temperature) }}°
          </p>

          <!-- Precipitation Probability -->
          <div 
            v-if="hour.precipitationProbability > 0" 
            class="mt-1 flex items-center justify-center space-x-1"
          >
            <svg class="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>
            </svg>
            <span class="text-xs text-blue-500">{{ hour.precipitationProbability }}%</span>
          </div>
        </div>
      </div>

      <!-- Scroll Indicators (optional) -->
      <div class="absolute right-0 top-0 bottom-2 w-8 bg-gradient-to-l from-white dark:from-gray-800 to-transparent pointer-events-none"></div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import WeatherIcon from './WeatherIcon.vue'
import { getWeatherIcon } from '@/utils/weatherCodes'
import { getHour } from '@/utils/dateUtils'

const props = defineProps({
  hours: {
    type: Array,
    default: () => []
  }
})

const scrollContainer = ref(null)

const displayHours = computed(() => {
  // Show first 24 hours
  return props.hours.slice(0, 24)
})

function formatHour(timeString) {
  return getHour(timeString)
}

function getIcon(weatherCode, isDay) {
  return getWeatherIcon(weatherCode, isDay)
}
</script>
