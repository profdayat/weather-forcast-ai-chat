// Weather Store - Pinia State Management
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { fetchWeatherData } from '@/services/weatherApi'
import { searchLocations, formatLocationName, formatShortLocationName } from '@/services/geocodingApi'
import { getWeatherDescription } from '@/utils/weatherCodes'
import { DEFAULT_LOCATION, STORAGE_KEYS } from '@/utils/constants'

export const useWeatherStore = defineStore('weather', () => {
  // State
  const currentLocation = ref(null)
  const weatherData = ref(null)
  const isLoading = ref(false)
  const error = ref(null)
  const searchResults = ref([])
  const isSearching = ref(false)
  const lastUpdated = ref(null)
  const favoriteLocations = ref([])

  // Getters
  const currentWeather = computed(() => weatherData.value?.current || null)
  const hourlyForecast = computed(() => weatherData.value?.hourly || [])
  const dailyForecast = computed(() => weatherData.value?.daily || [])
  
  const locationName = computed(() => {
    if (!currentLocation.value) return ''
    return formatShortLocationName(currentLocation.value)
  })

  const fullLocationName = computed(() => {
    if (!currentLocation.value) return ''
    return formatLocationName(currentLocation.value)
  })

  const currentCondition = computed(() => {
    if (!currentWeather.value) return ''
    return getWeatherDescription(currentWeather.value.weatherCode)
  })

  const hasWeatherData = computed(() => weatherData.value !== null)
  const hasError = computed(() => error.value !== null)

  // Actions
  async function loadWeatherForLocation(location) {
    if (!location || !location.latitude || !location.longitude) {
      error.value = 'Invalid location'
      return false
    }

    isLoading.value = true
    error.value = null

    try {
      const result = await fetchWeatherData(
        location.latitude,
        location.longitude,
        location.timezone || 'auto'
      )

      if (result.success) {
        weatherData.value = result.data
        currentLocation.value = location
        lastUpdated.value = new Date().toISOString()
        
        // Save to local storage
        saveLastLocation(location)
        
        return true
      } else {
        error.value = result.error
        return false
      }
    } catch (err) {
      console.error('Error loading weather:', err)
      error.value = err.message || 'Failed to load weather data'
      return false
    } finally {
      isLoading.value = false
    }
  }

  async function loadDefaultLocation() {
    // Try to load last saved location
    const savedLocation = loadLastLocation()
    if (savedLocation) {
      return loadWeatherForLocation(savedLocation)
    }
    
    // Fall back to default location
    return loadWeatherForLocation(DEFAULT_LOCATION)
  }

  async function refreshWeather() {
    if (currentLocation.value) {
      return loadWeatherForLocation(currentLocation.value)
    }
    return false
  }

  async function searchLocation(query) {
    if (!query || query.trim().length < 2) {
      searchResults.value = []
      return
    }

    isSearching.value = true

    try {
      const result = await searchLocations(query)
      
      if (result.success) {
        searchResults.value = result.data
      } else {
        searchResults.value = []
      }
    } catch (err) {
      console.error('Search error:', err)
      searchResults.value = []
    } finally {
      isSearching.value = false
    }
  }

  function clearSearchResults() {
    searchResults.value = []
  }

  function clearError() {
    error.value = null
  }

  // Favorites management
  function addToFavorites(location) {
    if (!location) return

    const exists = favoriteLocations.value.some(
      fav => fav.latitude === location.latitude && fav.longitude === location.longitude
    )

    if (!exists) {
      favoriteLocations.value.push(location)
      saveFavorites()
    }
  }

  function removeFromFavorites(location) {
    if (!location) return

    favoriteLocations.value = favoriteLocations.value.filter(
      fav => !(fav.latitude === location.latitude && fav.longitude === location.longitude)
    )
    saveFavorites()
  }

  function isFavorite(location) {
    if (!location) return false
    return favoriteLocations.value.some(
      fav => fav.latitude === location.latitude && fav.longitude === location.longitude
    )
  }

  // Local storage helpers
  function saveLastLocation(location) {
    try {
      localStorage.setItem(STORAGE_KEYS.LAST_LOCATION, JSON.stringify(location))
    } catch (err) {
      console.warn('Failed to save location to storage:', err)
    }
  }

  function loadLastLocation() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LAST_LOCATION)
      return saved ? JSON.parse(saved) : null
    } catch (err) {
      console.warn('Failed to load location from storage:', err)
      return null
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITE_LOCATIONS, JSON.stringify(favoriteLocations.value))
    } catch (err) {
      console.warn('Failed to save favorites to storage:', err)
    }
  }

  function loadFavorites() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FAVORITE_LOCATIONS)
      if (saved) {
        favoriteLocations.value = JSON.parse(saved)
      }
    } catch (err) {
      console.warn('Failed to load favorites from storage:', err)
    }
  }

  // Initialize favorites on store creation
  loadFavorites()

  // Get weather context for AI chat
  function getWeatherContext() {
    if (!weatherData.value) return null

    return {
      locationName: locationName.value,
      current: {
        temperature: currentWeather.value?.temperature,
        apparentTemperature: currentWeather.value?.apparentTemperature,
        condition: currentCondition.value,
        humidity: currentWeather.value?.humidity,
        windSpeed: currentWeather.value?.windSpeed
      },
      daily: dailyForecast.value.slice(0, 3).map(day => ({
        date: day.date,
        temperatureMin: day.temperatureMin,
        temperatureMax: day.temperatureMax
      }))
    }
  }

  return {
    // State
    currentLocation,
    weatherData,
    isLoading,
    error,
    searchResults,
    isSearching,
    lastUpdated,
    favoriteLocations,
    
    // Getters
    currentWeather,
    hourlyForecast,
    dailyForecast,
    locationName,
    fullLocationName,
    currentCondition,
    hasWeatherData,
    hasError,
    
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
    getWeatherContext
  }
})
