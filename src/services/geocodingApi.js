// Open-Meteo Geocoding API Service
import axios from 'axios'
import { GEOCODING_API_BASE } from '@/utils/constants'

// Create axios instance for geocoding API
const geocodingApi = axios.create({
  baseURL: GEOCODING_API_BASE,
  timeout: 10000
})

/**
 * Search for locations by name
 * @param {string} query - Search query
 * @param {number} count - Maximum number of results
 * @param {string} language - Language for results
 * @returns {Promise<Object>} Search results
 */
export async function searchLocations(query, count = 10, language = 'en') {
  if (!query || query.trim().length < 2) {
    return {
      success: true,
      data: []
    }
  }

  try {
    const response = await geocodingApi.get('/search', {
      params: {
        name: query.trim(),
        count,
        language,
        format: 'json'
      }
    })

    const results = response.data.results || []
    
    return {
      success: true,
      data: results.map(processLocation)
    }
  } catch (error) {
    console.error('Geocoding API Error:', error)
    return {
      success: false,
      error: error.response?.data?.reason || error.message || 'Failed to search locations'
    }
  }
}

/**
 * Get location details by coordinates (reverse geocoding)
 * @param {number} latitude - Location latitude
 * @param {number} longitude - Location longitude
 * @returns {Promise<Object>} Location details
 */
export async function reverseGeocode(latitude, longitude) {
  try {
    // Open-Meteo doesn't have reverse geocoding, so we'll use a workaround
    // by searching for the nearest location
    const response = await geocodingApi.get('/search', {
      params: {
        name: `${latitude.toFixed(2)},${longitude.toFixed(2)}`,
        count: 1,
        format: 'json'
      }
    })

    const results = response.data.results || []
    
    if (results.length > 0) {
      return {
        success: true,
        data: processLocation(results[0])
      }
    }

    // Return a generic location if reverse geocoding fails
    return {
      success: true,
      data: {
        id: 'current-location',
        name: 'Current Location',
        country: '',
        countryCode: '',
        admin1: '',
        latitude,
        longitude,
        timezone: 'auto',
        population: null,
        elevation: null
      }
    }
  } catch (error) {
    console.error('Reverse Geocoding Error:', error)
    return {
      success: false,
      error: error.message || 'Failed to get location details'
    }
  }
}

/**
 * Process raw location data from API
 * @param {Object} location - Raw location data
 * @returns {Object} Processed location
 */
function processLocation(location) {
  return {
    id: location.id,
    name: location.name,
    country: location.country || '',
    countryCode: location.country_code || '',
    admin1: location.admin1 || '', // State/Province
    admin2: location.admin2 || '', // County/District
    admin3: location.admin3 || '', // City/Town
    latitude: location.latitude,
    longitude: location.longitude,
    timezone: location.timezone || 'auto',
    population: location.population || null,
    elevation: location.elevation || null,
    featureCode: location.feature_code || ''
  }
}

/**
 * Format location display name
 * @param {Object} location - Processed location object
 * @returns {string} Formatted display name
 */
export function formatLocationName(location) {
  if (!location) return ''
  
  const parts = [location.name]
  
  if (location.admin1 && location.admin1 !== location.name) {
    parts.push(location.admin1)
  }
  
  if (location.country) {
    parts.push(location.country)
  }
  
  return parts.join(', ')
}

/**
 * Format short location name
 * @param {Object} location - Processed location object
 * @returns {string} Short formatted name
 */
export function formatShortLocationName(location) {
  if (!location) return ''
  
  if (location.country) {
    return `${location.name}, ${location.countryCode || location.country}`
  }
  
  return location.name
}

export default {
  searchLocations,
  reverseGeocode,
  formatLocationName,
  formatShortLocationName
}
