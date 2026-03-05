// Open-Meteo Weather API Service
import axios from 'axios'
import { WEATHER_API_BASE, WEATHER_PARAMS } from '@/utils/constants'

// Create axios instance for weather API
const weatherApi = axios.create({
  baseURL: WEATHER_API_BASE,
  timeout: 10000
})

/**
 * Fetch weather data for a location
 * @param {number} latitude - Location latitude
 * @param {number} longitude - Location longitude
 * @param {string} timezone - Timezone identifier
 * @returns {Promise<Object>} Weather data
 */
export async function fetchWeatherData(latitude, longitude, timezone = 'auto') {
  try {
    const response = await weatherApi.get('/forecast', {
      params: {
        latitude,
        longitude,
        timezone,
        current: WEATHER_PARAMS.current.join(','),
        hourly: WEATHER_PARAMS.hourly.join(','),
        daily: WEATHER_PARAMS.daily.join(','),
        forecast_days: 7
      }
    })
    
    return {
      success: true,
      data: processWeatherData(response.data)
    }
  } catch (error) {
    console.error('Weather API Error:', error)
    return {
      success: false,
      error: error.response?.data?.reason || error.message || 'Failed to fetch weather data'
    }
  }
}

/**
 * Process raw weather data from API
 * @param {Object} data - Raw API response
 * @returns {Object} Processed weather data
 */
function processWeatherData(data) {
  return {
    location: {
      latitude: data.latitude,
      longitude: data.longitude,
      timezone: data.timezone,
      timezoneAbbreviation: data.timezone_abbreviation,
      elevation: data.elevation
    },
    current: processCurrentWeather(data.current, data.current_units),
    hourly: processHourlyForecast(data.hourly, data.hourly_units),
    daily: processDailyForecast(data.daily, data.daily_units)
  }
}

/**
 * Process current weather data
 * @param {Object} current - Current weather data
 * @param {Object} units - Units for current weather
 * @returns {Object} Processed current weather
 */
function processCurrentWeather(current, units) {
  return {
    time: current.time,
    temperature: current.temperature_2m,
    temperatureUnit: units.temperature_2m,
    humidity: current.relative_humidity_2m,
    apparentTemperature: current.apparent_temperature,
    isDay: current.is_day === 1,
    precipitation: current.precipitation,
    rain: current.rain,
    weatherCode: current.weather_code,
    cloudCover: current.cloud_cover,
    pressure: current.pressure_msl,
    surfacePressure: current.surface_pressure,
    windSpeed: current.wind_speed_10m,
    windDirection: current.wind_direction_10m,
    windGusts: current.wind_gusts_10m
  }
}

/**
 * Process hourly forecast data
 * @param {Object} hourly - Hourly forecast data
 * @param {Object} units - Units for hourly data
 * @returns {Array} Processed hourly forecast
 */
function processHourlyForecast(hourly, units) {
  const hours = []
  const now = new Date()
  
  for (let i = 0; i < hourly.time.length; i++) {
    const hourTime = new Date(hourly.time[i])
    
    // Only include future hours (next 48 hours)
    if (hourTime >= now && hours.length < 48) {
      hours.push({
        time: hourly.time[i],
        temperature: hourly.temperature_2m[i],
        humidity: hourly.relative_humidity_2m[i],
        apparentTemperature: hourly.apparent_temperature[i],
        precipitationProbability: hourly.precipitation_probability[i],
        precipitation: hourly.precipitation[i],
        weatherCode: hourly.weather_code[i],
        visibility: hourly.visibility[i],
        windSpeed: hourly.wind_speed_10m[i],
        windDirection: hourly.wind_direction_10m[i],
        isDay: hourly.is_day[i] === 1
      })
    }
  }
  
  return hours
}

/**
 * Process daily forecast data
 * @param {Object} daily - Daily forecast data
 * @param {Object} units - Units for daily data
 * @returns {Array} Processed daily forecast
 */
function processDailyForecast(daily, units) {
  const days = []
  
  for (let i = 0; i < daily.time.length; i++) {
    days.push({
      date: daily.time[i],
      weatherCode: daily.weather_code[i],
      temperatureMax: daily.temperature_2m_max[i],
      temperatureMin: daily.temperature_2m_min[i],
      apparentTemperatureMax: daily.apparent_temperature_max[i],
      apparentTemperatureMin: daily.apparent_temperature_min[i],
      sunrise: daily.sunrise[i],
      sunset: daily.sunset[i],
      uvIndexMax: daily.uv_index_max[i],
      precipitationSum: daily.precipitation_sum[i],
      precipitationHours: daily.precipitation_hours[i],
      precipitationProbabilityMax: daily.precipitation_probability_max[i],
      windSpeedMax: daily.wind_speed_10m_max[i],
      windGustsMax: daily.wind_gusts_10m_max[i],
      windDirection: daily.wind_direction_10m_dominant[i]
    })
  }
  
  return days
}

export default {
  fetchWeatherData
}
