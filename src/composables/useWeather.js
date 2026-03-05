// useWeather Composable - Weather data management
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useWeatherStore } from '@/stores/weatherStore'

export function useWeather() {
  const store = useWeatherStore()

  // Destructure reactive refs from store
  const {
    currentLocation,
    weatherData,
    isLoading,
    error,
    searchResults,
    isSearching,
    lastUpdated,
    favoriteLocations,
    currentWeather,
    hourlyForecast,
    dailyForecast,
    locationName,
    fullLocationName,
    currentCondition,
    hasWeatherData,
    hasError
  } = storeToRefs(store)

  // Actions (not refs, just functions)
  const {
    loadWeatherForLocation,
    loadDefaultLocation,
    refreshWeather,
    searchLocation,
    clearSearchResults,
    clearError,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    getWeatherContext
  } = store

  // Computed helpers
  const temperature = computed(() => {
    if (!currentWeather.value) return null
    return Math.round(currentWeather.value.temperature)
  })

  const feelsLike = computed(() => {
    if (!currentWeather.value) return null
    return Math.round(currentWeather.value.apparentTemperature)
  })

  const humidity = computed(() => currentWeather.value?.humidity || null)
  const windSpeed = computed(() => currentWeather.value?.windSpeed || null)
  const windDirection = computed(() => currentWeather.value?.windDirection || null)
  const pressure = computed(() => currentWeather.value?.pressure || null)
  const cloudCover = computed(() => currentWeather.value?.cloudCover || null)
  const isDay = computed(() => currentWeather.value?.isDay ?? true)
  const weatherCode = computed(() => currentWeather.value?.weatherCode || 0)

  // Today's high and low from daily forecast
  const todayHigh = computed(() => {
    if (!dailyForecast.value || dailyForecast.value.length === 0) return null
    return Math.round(dailyForecast.value[0].temperatureMax)
  })

  const todayLow = computed(() => {
    if (!dailyForecast.value || dailyForecast.value.length === 0) return null
    return Math.round(dailyForecast.value[0].temperatureMin)
  })

  const sunrise = computed(() => {
    if (!dailyForecast.value || dailyForecast.value.length === 0) return null
    return dailyForecast.value[0].sunrise
  })

  const sunset = computed(() => {
    if (!dailyForecast.value || dailyForecast.value.length === 0) return null
    return dailyForecast.value[0].sunset
  })

  const uvIndex = computed(() => {
    if (!dailyForecast.value || dailyForecast.value.length === 0) return null
    return dailyForecast.value[0].uvIndexMax
  })

  // Initialize weather on mount (optional)
  function initializeWeather() {
    if (!hasWeatherData.value) {
      loadDefaultLocation()
    }
  }

  return {
    // Store state
    currentLocation,
    weatherData,
    isLoading,
    error,
    searchResults,
    isSearching,
    lastUpdated,
    favoriteLocations,
    currentWeather,
    hourlyForecast,
    dailyForecast,
    locationName,
    fullLocationName,
    currentCondition,
    hasWeatherData,
    hasError,

    // Computed helpers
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

    // Actions
    loadWeatherForLocation,
    loadDefaultLocation,
    refreshWeather,
    searchLocation,
    clearSearchResults,
    clearError,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    getWeatherContext,
    initializeWeather
  }
}

export default useWeather
