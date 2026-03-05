<template>
  <div class="weather-card animate-fade-in">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
      <!-- Left: Main Temperature Display -->
      <div class="flex items-center space-x-6">
        <!-- Weather Icon -->
        <div class="animate-float">
          <WeatherIcon :icon="weatherIcon" size="2xl" />
        </div>

        <!-- Temperature & Location -->
        <div>
          <!-- Location -->
          <div class="flex items-center space-x-2 mb-2">
            <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span class="text-gray-600 dark:text-gray-300 text-sm font-medium">
              {{ locationName }}
            </span>
          </div>

          <!-- Temperature -->
          <div class="flex items-baseline">
            <span class="text-6xl md:text-7xl font-light text-gray-900 dark:text-white text-shadow">
              {{ temperature }}
            </span>
            <span class="text-3xl text-gray-400 ml-1">°C</span>
          </div>

          <!-- Condition -->
          <p class="text-lg text-gray-600 dark:text-gray-300 mt-1">
            {{ condition }}
          </p>
        </div>
      </div>

      <!-- Right: Additional Info -->
      <div class="grid grid-cols-2 gap-4 md:gap-6">
        <!-- Feels Like -->
        <div class="text-center md:text-right">
          <p class="text-sm text-gray-500 dark:text-gray-400">Feels like</p>
          <p class="text-2xl font-semibold text-gray-900 dark:text-white">
            {{ feelsLike }}°
          </p>
        </div>

        <!-- High / Low -->
        <div class="text-center md:text-right">
          <p class="text-sm text-gray-500 dark:text-gray-400">High / Low</p>
          <p class="text-2xl font-semibold text-gray-900 dark:text-white">
            <span class="text-red-500">{{ high }}°</span>
            <span class="text-gray-400 mx-1">/</span>
            <span class="text-blue-500">{{ low }}°</span>
          </p>
        </div>

        <!-- Humidity -->
        <div class="text-center md:text-right">
          <p class="text-sm text-gray-500 dark:text-gray-400">Humidity</p>
          <p class="text-2xl font-semibold text-gray-900 dark:text-white">
            {{ humidity }}%
          </p>
        </div>

        <!-- Wind -->
        <div class="text-center md:text-right">
          <p class="text-sm text-gray-500 dark:text-gray-400">Wind</p>
          <p class="text-2xl font-semibold text-gray-900 dark:text-white">
            {{ windSpeed }} km/h
          </p>
        </div>
      </div>
    </div>

    <!-- Date & Time -->
    <div class="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
      <span>{{ currentDate }}</span>
      <span>{{ greeting }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import WeatherIcon from './WeatherIcon.vue'
import { getWeatherIcon, getWeatherDescription } from '@/utils/weatherCodes'
import { formatFullDate, getGreeting } from '@/utils/dateUtils'

const props = defineProps({
  temperature: {
    type: [Number, String],
    default: '--'
  },
  feelsLike: {
    type: [Number, String],
    default: '--'
  },
  high: {
    type: [Number, String],
    default: '--'
  },
  low: {
    type: [Number, String],
    default: '--'
  },
  humidity: {
    type: [Number, String],
    default: '--'
  },
  windSpeed: {
    type: [Number, String],
    default: '--'
  },
  weatherCode: {
    type: Number,
    default: 0
  },
  isDay: {
    type: Boolean,
    default: true
  },
  locationName: {
    type: String,
    default: 'Unknown Location'
  }
})

const weatherIcon = computed(() => getWeatherIcon(props.weatherCode, props.isDay))
const condition = computed(() => getWeatherDescription(props.weatherCode))
const currentDate = computed(() => formatFullDate(new Date().toISOString()))
const greeting = computed(() => getGreeting())
</script>
