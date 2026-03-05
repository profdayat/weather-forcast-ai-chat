// useGeolocation Composable - Browser geolocation
import { ref, readonly } from 'vue'

export function useGeolocation(options = {}) {
  const {
    enableHighAccuracy = true,
    maximumAge = 30000,
    timeout = 10000
  } = options

  // State
  const coordinates = ref(null)
  const error = ref(null)
  const isLoading = ref(false)
  const isSupported = ref('geolocation' in navigator)

  /**
   * Get current position
   * @returns {Promise<Object>} Coordinates object
   */
  async function getCurrentPosition() {
    if (!isSupported.value) {
      error.value = 'Geolocation is not supported by your browser'
      return null
    }

    isLoading.value = true
    error.value = null

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            altitude: position.coords.altitude,
            altitudeAccuracy: position.coords.altitudeAccuracy,
            heading: position.coords.heading,
            speed: position.coords.speed,
            timestamp: position.timestamp
          }
          coordinates.value = coords
          isLoading.value = false
          resolve(coords)
        },
        (err) => {
          error.value = getErrorMessage(err)
          isLoading.value = false
          resolve(null)
        },
        {
          enableHighAccuracy,
          maximumAge,
          timeout
        }
      )
    })
  }

  /**
   * Get human-readable error message
   * @param {GeolocationPositionError} err - Geolocation error
   * @returns {string} Error message
   */
  function getErrorMessage(err) {
    switch (err.code) {
      case err.PERMISSION_DENIED:
        return 'Location access was denied. Please enable location permissions in your browser settings.'
      case err.POSITION_UNAVAILABLE:
        return 'Location information is unavailable. Please try again.'
      case err.TIMEOUT:
        return 'Location request timed out. Please try again.'
      default:
        return 'An unknown error occurred while getting your location.'
    }
  }

  /**
   * Clear error state
   */
  function clearError() {
    error.value = null
  }

  /**
   * Clear coordinates
   */
  function clearCoordinates() {
    coordinates.value = null
  }

  /**
   * Check if coordinates are available
   */
  function hasCoordinates() {
    return coordinates.value !== null
  }

  return {
    // State (readonly to prevent external mutations)
    coordinates: readonly(coordinates),
    error: readonly(error),
    isLoading: readonly(isLoading),
    isSupported: readonly(isSupported),

    // Actions
    getCurrentPosition,
    clearError,
    clearCoordinates,
    hasCoordinates
  }
}

export default useGeolocation
