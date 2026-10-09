<template>
  <div class="min-h-screen flex flex-col">
    <!-- Header -->
    <AppHeader
      :is-loading="isLoading"
      :is-getting-location="isGettingLocation"
      :is-dark="isDark"
      :has-unread-messages="false"
      @refresh="handleRefresh"
      @get-location="handleGetLocation"
      @toggle-theme="handleToggleTheme"
      @toggle-chat="handleToggleChat"
    />

    <!-- Main Content -->
    <main class="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
      <!-- Error Message -->
      <ErrorMessage
        v-if="hasError"
        :message="error"
        class="mb-6"
        @dismiss="clearError"
        @retry="handleRefresh"
        show-retry
      />

      <!-- Loading State -->
      <LoadingSpinner
        v-if="isLoading && !hasWeatherData"
        size="lg"
        text="Loading weather data..."
        class="py-20"
      />

      <!-- Weather Content -->
      <div v-else-if="hasWeatherData" class="space-y-6">
        <!-- Search Bar -->
        <SearchLocation 
          placeholder="Search for a city..."
          class="max-w-md"
        />

        <!-- Current Weather -->
        <CurrentWeather
          :temperature="temperature"
          :feels-like="feelsLike"
          :high="todayHigh"
          :low="todayLow"
          :humidity="humidity"
          :wind-speed="windSpeed"
          :weather-code="weatherCode"
          :is-day="isDay"
          :location-name="locationName"
        />

        <!-- Forecasts Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Hourly Forecast -->
          <HourlyForecast :hours="hourlyForecast" />

          <!-- Daily Forecast -->
          <DailyForecast :days="dailyForecast" />
        </div>

        <!-- Weather Details -->
        <WeatherDetails
          :uv-index="uvIndex"
          :pressure="pressure"
          :wind-speed="windSpeed"
          :wind-direction="windDirection"
          :humidity="humidity"
          :sunrise="sunrise"
          :sunset="sunset"
          :cloud-cover="cloudCover"
          :precipitation="currentWeather?.precipitation || 0"
        />
      </div>

      <!-- Empty State -->
      <div 
        v-else-if="!isLoading && !hasWeatherData"
        class="text-center py-20"
      >
        <div class="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
          <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
          </svg>
        </div>
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          No Weather Data
        </h2>
        <p class="text-gray-500 dark:text-gray-400 mb-6">
          Search for a location or use your current location to get started.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <SearchLocation 
            placeholder="Search for a city..."
            class="w-full max-w-sm"
          />
          <span class="text-gray-400">or</span>
          <button
            @click="handleGetLocation"
            class="btn-primary flex items-center space-x-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Use My Location</span>
          </button>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <AppFooter :last-updated="lastUpdated" />

    <!-- AI Chat Widget -->
    <AiChatWidget 
      :is-open="isChatOpen"
      @close="isChatOpen = false"
    />

    <!-- Floating Chat Button (when chat is closed) -->
    <Transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <button
        v-if="!isChatOpen"
        @click="isChatOpen = true"
        class="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30 flex items-center justify-center hover:scale-110 transition-transform"
        title="Open AI Chat"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>
    </Transition>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AppHeader from '@/components/common/AppHeader.vue'
import AppFooter from '@/components/common/AppFooter.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import ErrorMessage from '@/components/common/ErrorMessage.vue'
import SearchLocation from '@/components/weather/SearchLocation.vue'
import CurrentWeather from '@/components/weather/CurrentWeather.vue'
import HourlyForecast from '@/components/weather/HourlyForecast.vue'
import DailyForecast from '@/components/weather/DailyForecast.vue'
import WeatherDetails from '@/components/weather/WeatherDetails.vue'
import AiChatWidget from '@/components/chat/AiChatWidget.vue'

import { useWeather } from '@/composables/useWeather'
import { useGeolocation } from '@/composables/useGeolocation'
import { useTheme } from '@/composables/useLocalStorage'
import { reverseGeocode } from '@/services/geocodingApi'

// Composables
const {
  isLoading,
  error,
  hasWeatherData,
  hasError,
  currentWeather,
  hourlyForecast,
  dailyForecast,
  locationName,
  lastUpdated,
  temperature,
  feelsLike,
  humidity,
  windSpeed,
  windDirection,
  pressure,
  cloudCover,
  isDay,
  weatherCode,
  todayHigh,
  todayLow,
  sunrise,
  sunset,
  uvIndex,
  loadDefaultLocation,
  refreshWeather,
  loadWeatherForLocation,
  clearError
} = useWeather()

const { getCurrentPosition, isLoading: isGettingLocation } = useGeolocation()
const { isDark, initTheme, toggleTheme } = useTheme()

// Local state
const isChatOpen = ref(false)

// Initialize app
onMounted(async () => {
  initTheme()
  await loadDefaultLocation()
})

// Event handlers
async function handleRefresh() {
  await refreshWeather()
}

async function handleGetLocation() {
  const coords = await getCurrentPosition()
  if (coords) {
    const geocoded = await reverseGeocode(coords.latitude, coords.longitude)
    const location = geocoded.success ? geocoded.data : {
      name: 'Current Location',
      latitude: coords.latitude,
      longitude: coords.longitude,
      timezone: 'auto'
    }
    await loadWeatherForLocation(location)
  }
}

function handleToggleTheme() {
  toggleTheme()
}

function handleToggleChat() {
  isChatOpen.value = !isChatOpen.value
}
</script>
