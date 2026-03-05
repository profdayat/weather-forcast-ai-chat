<template>
  <div class="weather-card animate-fade-in">
    <!-- Header -->
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white flex items-center space-x-2">
        <svg class="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        <span>Weather Details</span>
      </h3>
    </div>

    <!-- Details Grid -->
    <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
      <!-- UV Index -->
      <div class="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50">
        <div class="flex items-center space-x-2 mb-2">
          <svg class="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <span class="text-sm text-gray-500 dark:text-gray-400">UV Index</span>
        </div>
        <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ uvIndex }}</p>
        <p class="text-xs mt-1" :class="uvLevel.color">{{ uvLevel.level }}</p>
      </div>

      <!-- Pressure -->
      <div class="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50">
        <div class="flex items-center space-x-2 mb-2">
          <svg class="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <span class="text-sm text-gray-500 dark:text-gray-400">Pressure</span>
        </div>
        <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ pressure }}</p>
        <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">hPa</p>
      </div>

      <!-- Wind -->
      <div class="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50">
        <div class="flex items-center space-x-2 mb-2">
          <svg class="w-5 h-5 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
          </svg>
          <span class="text-sm text-gray-500 dark:text-gray-400">Wind</span>
        </div>
        <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ windSpeed }}</p>
        <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">km/h {{ windDirectionLabel }}</p>
      </div>

      <!-- Humidity -->
      <div class="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50">
        <div class="flex items-center space-x-2 mb-2">
          <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
          </svg>
          <span class="text-sm text-gray-500 dark:text-gray-400">Humidity</span>
        </div>
        <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ humidity }}%</p>
        <div class="mt-2 w-full h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
          <div 
            class="h-full bg-blue-500 rounded-full transition-all duration-500"
            :style="{ width: `${humidity}%` }"
          ></div>
        </div>
      </div>

      <!-- Sunrise -->
      <div class="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50">
        <div class="flex items-center space-x-2 mb-2">
          <svg class="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <span class="text-sm text-gray-500 dark:text-gray-400">Sunrise</span>
        </div>
        <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ formattedSunrise }}</p>
        <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Morning</p>
      </div>

      <!-- Sunset -->
      <div class="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50">
        <div class="flex items-center space-x-2 mb-2">
          <svg class="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
          <span class="text-sm text-gray-500 dark:text-gray-400">Sunset</span>
        </div>
        <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ formattedSunset }}</p>
        <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Evening</p>
      </div>

      <!-- Cloud Cover -->
      <div class="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50">
        <div class="flex items-center space-x-2 mb-2">
          <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
          </svg>
          <span class="text-sm text-gray-500 dark:text-gray-400">Cloud Cover</span>
        </div>
        <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ cloudCover }}%</p>
        <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">{{ cloudDescription }}</p>
      </div>

      <!-- Precipitation -->
      <div class="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50">
        <div class="flex items-center space-x-2 mb-2">
          <svg class="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>
          </svg>
          <span class="text-sm text-gray-500 dark:text-gray-400">Precipitation</span>
        </div>
        <p class="text-2xl font-semibold text-gray-900 dark:text-white">{{ precipitation }}</p>
        <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">mm</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getUVLevel, getWindDirection } from '@/utils/weatherCodes'
import { formatTime } from '@/utils/dateUtils'

const props = defineProps({
  uvIndex: {
    type: [Number, String],
    default: 0
  },
  pressure: {
    type: [Number, String],
    default: '--'
  },
  windSpeed: {
    type: [Number, String],
    default: '--'
  },
  windDirection: {
    type: Number,
    default: 0
  },
  humidity: {
    type: [Number, String],
    default: '--'
  },
  sunrise: {
    type: String,
    default: ''
  },
  sunset: {
    type: String,
    default: ''
  },
  cloudCover: {
    type: [Number, String],
    default: '--'
  },
  precipitation: {
    type: [Number, String],
    default: '0'
  }
})

const uvLevel = computed(() => getUVLevel(Number(props.uvIndex) || 0))
const windDirectionLabel = computed(() => getWindDirection(props.windDirection))
const formattedSunrise = computed(() => props.sunrise ? formatTime(props.sunrise) : '--:--')
const formattedSunset = computed(() => props.sunset ? formatTime(props.sunset) : '--:--')

const cloudDescription = computed(() => {
  const cover = Number(props.cloudCover) || 0
  if (cover < 10) return 'Clear'
  if (cover < 30) return 'Few clouds'
  if (cover < 60) return 'Partly cloudy'
  if (cover < 90) return 'Mostly cloudy'
  return 'Overcast'
})
</script>
