<template>
  <div class="weather-card animate-fade-in">
    <!-- Header -->
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white flex items-center space-x-2">
        <svg class="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span>7-Day Forecast</span>
      </h3>
    </div>

    <!-- Daily Forecast List -->
    <div class="space-y-2">
      <div
        v-for="(day, index) in days"
        :key="day.date"
        class="flex items-center justify-between p-3 rounded-xl transition-all duration-200"
        :class="[
          index === 0 
            ? 'bg-primary-500/10 dark:bg-primary-500/20' 
            : 'hover:bg-gray-100 dark:hover:bg-gray-700/50'
        ]"
      >
        <!-- Day Name -->
        <div class="w-20 flex-shrink-0">
          <p class="font-medium text-gray-900 dark:text-white">
            {{ getDayLabel(day.date, index) }}
          </p>
          <p class="text-xs text-gray-500 dark:text-gray-400">
            {{ formatDate(day.date) }}
          </p>
        </div>

        <!-- Weather Icon & Condition -->
        <div class="flex items-center space-x-3 flex-1 justify-center">
          <WeatherIcon :icon="getIcon(day.weatherCode)" size="sm" />
          <span class="text-sm text-gray-600 dark:text-gray-300 hidden sm:inline">
            {{ getCondition(day.weatherCode) }}
          </span>
        </div>

        <!-- Precipitation -->
        <div class="w-16 text-center hidden sm:block">
          <div 
            v-if="day.precipitationProbabilityMax > 0" 
            class="flex items-center justify-center space-x-1"
          >
            <svg class="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>
            </svg>
            <span class="text-sm text-blue-500">{{ day.precipitationProbabilityMax }}%</span>
          </div>
        </div>

        <!-- Temperature Range -->
        <div class="flex items-center space-x-3">
          <!-- Min Temp -->
          <span class="text-blue-500 font-medium w-10 text-right">
            {{ Math.round(day.temperatureMin) }}°
          </span>

          <!-- Temperature Bar -->
          <div class="w-20 h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden hidden sm:block">
            <div 
              class="h-full bg-gradient-to-r from-blue-400 to-red-400 rounded-full"
              :style="{ width: getTemperatureBarWidth(day.temperatureMin, day.temperatureMax) }"
            ></div>
          </div>

          <!-- Max Temp -->
          <span class="text-red-500 font-medium w-10">
            {{ Math.round(day.temperatureMax) }}°
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import WeatherIcon from './WeatherIcon.vue'
import { getWeatherIcon, getWeatherDescription } from '@/utils/weatherCodes'
import { getRelativeDay, formatDate as formatDateUtil } from '@/utils/dateUtils'

const props = defineProps({
  days: {
    type: Array,
    default: () => []
  }
})

function getDayLabel(dateString, index) {
  return getRelativeDay(dateString)
}

function formatDate(dateString) {
  return formatDateUtil(dateString)
}

function getIcon(weatherCode) {
  return getWeatherIcon(weatherCode, true)
}

function getCondition(weatherCode) {
  return getWeatherDescription(weatherCode)
}

function getTemperatureBarWidth(min, max) {
  // Get min and max temps from all days for normalization
  const allTemps = props.days.flatMap(d => [d.temperatureMin, d.temperatureMax])
  const globalMin = Math.min(...allTemps)
  const globalMax = Math.max(...allTemps)
  const range = globalMax - globalMin
  
  if (range === 0) return '50%'
  
  const dayRange = ((max - min) / range) * 100
  return `${Math.max(20, Math.min(100, dayRange))}%`
}
</script>
