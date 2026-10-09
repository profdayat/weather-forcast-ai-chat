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
 * Get location details by coordinates (reverse geocoding via Nominatim)
 * @param {number} latitude - Location latitude
 * @param {number} longitude - Location longitude
 * @returns {Promise<Object>} Location details
 */
export async function reverseGeocode(latitude, longitude) {
  try {
    const response = await axios.get('https://nominatim.openstreetmap.org/reverse', {
      params: {
        lat: latitude,
        lon: longitude,
        format: 'json',
        zoom: 10
      },
      headers: { 'Accept-Language': 'en' },
      timeout: 10000
    })

    const data = response.data
    const address = data.address || {}
    const name = address.city || address.town || address.village || address.county || data.name || 'Current Location'
    const country = address.country || ''
    const countryCode = (address.country_code || '').toUpperCase()
    const admin1 = address.state || address.region || ''

    return {
      success: true,
      data: {
        id: 'current-location',
        name,
        country,
        countryCode,
        admin1,
        admin2: '',
        admin3: '',
        latitude,
        longitude,
        timezone: 'auto',
        population: null,
        elevation: null,
        featureCode: ''
      }
    }
  } catch (error) {
    console.error('Reverse Geocoding Error:', error)
    return {
      success: true,
      data: {
        id: 'current-location',
        name: 'Current Location',
        country: '',
        countryCode: '',
        admin1: '',
        admin2: '',
        admin3: '',
        latitude,
        longitude,
        timezone: 'auto',
        population: null,
        elevation: null,
        featureCode: ''
      }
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
