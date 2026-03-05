// Application Constants

export const APP_NAME = 'Weather Forecast AI'

// Open-Meteo API endpoints
export const WEATHER_API_BASE = 'https://api.open-meteo.com/v1'
export const GEOCODING_API_BASE = 'https://geocoding-api.open-meteo.com/v1'

// Default location (Jakarta, Indonesia)
export const DEFAULT_LOCATION = {
  name: 'Jakarta',
  country: 'Indonesia',
  latitude: -6.2088,
  longitude: 106.8456,
  timezone: 'Asia/Jakarta'
}

// Weather data parameters for API
export const WEATHER_PARAMS = {
  current: [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'is_day',
    'precipitation',
    'rain',
    'weather_code',
    'cloud_cover',
    'pressure_msl',
    'surface_pressure',
    'wind_speed_10m',
    'wind_direction_10m',
    'wind_gusts_10m'
  ],
  hourly: [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'precipitation_probability',
    'precipitation',
    'weather_code',
    'visibility',
    'wind_speed_10m',
    'wind_direction_10m',
    'is_day'
  ],
  daily: [
    'weather_code',
    'temperature_2m_max',
    'temperature_2m_min',
    'apparent_temperature_max',
    'apparent_temperature_min',
    'sunrise',
    'sunset',
    'uv_index_max',
    'precipitation_sum',
    'precipitation_hours',
    'precipitation_probability_max',
    'wind_speed_10m_max',
    'wind_gusts_10m_max',
    'wind_direction_10m_dominant'
  ]
}

// Units configuration
export const UNITS = {
  temperature: '°C',
  windSpeed: 'km/h',
  humidity: '%',
  pressure: 'hPa',
  visibility: 'km',
  precipitation: 'mm',
  uvIndex: ''
}

// Theme modes
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system'
}

// Chat constants
export const CHAT_CONFIG = {
  maxMessages: 50,
  maxInputLength: 500,
  aiModel: 'gemini-2.5-flash',
  systemPrompt: `You are a friendly and knowledgeable weather assistant. You help users understand weather conditions, forecasts, and provide advice based on weather data. You can:
- Explain weather phenomena
- Suggest activities based on weather
- Provide clothing recommendations
- Answer questions about weather patterns
- Give travel weather advice

Always be helpful, concise, and friendly. If you don't have specific real-time data, explain that and provide general guidance.`
}

// Local storage keys
export const STORAGE_KEYS = {
  THEME: 'weather-app-theme',
  LAST_LOCATION: 'weather-app-last-location',
  CHAT_HISTORY: 'weather-app-chat-history',
  FAVORITE_LOCATIONS: 'weather-app-favorites'
}
