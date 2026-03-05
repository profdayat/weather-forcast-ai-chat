// WMO Weather Codes Mapping
// Based on WMO Weather interpretation codes (WW)
// https://open-meteo.com/en/docs

export const weatherCodes = {
  0: {
    description: 'Clear sky',
    icon: 'sun',
    iconNight: 'moon',
    color: 'sunny'
  },
  1: {
    description: 'Mainly clear',
    icon: 'sun',
    iconNight: 'moon',
    color: 'sunny'
  },
  2: {
    description: 'Partly cloudy',
    icon: 'cloud-sun',
    iconNight: 'cloud-moon',
    color: 'cloudy'
  },
  3: {
    description: 'Overcast',
    icon: 'cloud',
    iconNight: 'cloud',
    color: 'cloudy'
  },
  45: {
    description: 'Fog',
    icon: 'smog',
    iconNight: 'smog',
    color: 'cloudy'
  },
  48: {
    description: 'Depositing rime fog',
    icon: 'smog',
    iconNight: 'smog',
    color: 'cloudy'
  },
  51: {
    description: 'Light drizzle',
    icon: 'cloud-drizzle',
    iconNight: 'cloud-drizzle',
    color: 'rainy'
  },
  53: {
    description: 'Moderate drizzle',
    icon: 'cloud-drizzle',
    iconNight: 'cloud-drizzle',
    color: 'rainy'
  },
  55: {
    description: 'Dense drizzle',
    icon: 'cloud-drizzle',
    iconNight: 'cloud-drizzle',
    color: 'rainy'
  },
  56: {
    description: 'Light freezing drizzle',
    icon: 'cloud-drizzle',
    iconNight: 'cloud-drizzle',
    color: 'snowy'
  },
  57: {
    description: 'Dense freezing drizzle',
    icon: 'cloud-drizzle',
    iconNight: 'cloud-drizzle',
    color: 'snowy'
  },
  61: {
    description: 'Slight rain',
    icon: 'cloud-rain',
    iconNight: 'cloud-rain',
    color: 'rainy'
  },
  63: {
    description: 'Moderate rain',
    icon: 'cloud-rain',
    iconNight: 'cloud-rain',
    color: 'rainy'
  },
  65: {
    description: 'Heavy rain',
    icon: 'cloud-showers-heavy',
    iconNight: 'cloud-showers-heavy',
    color: 'rainy'
  },
  66: {
    description: 'Light freezing rain',
    icon: 'cloud-rain',
    iconNight: 'cloud-rain',
    color: 'snowy'
  },
  67: {
    description: 'Heavy freezing rain',
    icon: 'cloud-showers-heavy',
    iconNight: 'cloud-showers-heavy',
    color: 'snowy'
  },
  71: {
    description: 'Slight snow fall',
    icon: 'snowflake',
    iconNight: 'snowflake',
    color: 'snowy'
  },
  73: {
    description: 'Moderate snow fall',
    icon: 'snowflake',
    iconNight: 'snowflake',
    color: 'snowy'
  },
  75: {
    description: 'Heavy snow fall',
    icon: 'snowflake',
    iconNight: 'snowflake',
    color: 'snowy'
  },
  77: {
    description: 'Snow grains',
    icon: 'snowflake',
    iconNight: 'snowflake',
    color: 'snowy'
  },
  80: {
    description: 'Slight rain showers',
    icon: 'cloud-sun-rain',
    iconNight: 'cloud-moon-rain',
    color: 'rainy'
  },
  81: {
    description: 'Moderate rain showers',
    icon: 'cloud-rain',
    iconNight: 'cloud-rain',
    color: 'rainy'
  },
  82: {
    description: 'Violent rain showers',
    icon: 'cloud-showers-heavy',
    iconNight: 'cloud-showers-heavy',
    color: 'rainy'
  },
  85: {
    description: 'Slight snow showers',
    icon: 'snowflake',
    iconNight: 'snowflake',
    color: 'snowy'
  },
  86: {
    description: 'Heavy snow showers',
    icon: 'snowflake',
    iconNight: 'snowflake',
    color: 'snowy'
  },
  95: {
    description: 'Thunderstorm',
    icon: 'cloud-bolt',
    iconNight: 'cloud-bolt',
    color: 'stormy'
  },
  96: {
    description: 'Thunderstorm with slight hail',
    icon: 'cloud-bolt',
    iconNight: 'cloud-bolt',
    color: 'stormy'
  },
  99: {
    description: 'Thunderstorm with heavy hail',
    icon: 'cloud-bolt',
    iconNight: 'cloud-bolt',
    color: 'stormy'
  }
}

/**
 * Get weather info from WMO code
 * @param {number} code - WMO weather code
 * @param {boolean} isDay - Whether it's daytime
 * @returns {Object} Weather information
 */
export function getWeatherInfo(code, isDay = true) {
  const weather = weatherCodes[code] || weatherCodes[0]
  return {
    description: weather.description,
    icon: isDay ? weather.icon : weather.iconNight,
    color: weather.color
  }
}

/**
 * Get weather description from WMO code
 * @param {number} code - WMO weather code
 * @returns {string} Weather description
 */
export function getWeatherDescription(code) {
  return weatherCodes[code]?.description || 'Unknown'
}

/**
 * Get weather icon from WMO code
 * @param {number} code - WMO weather code
 * @param {boolean} isDay - Whether it's daytime
 * @returns {string} Icon name
 */
export function getWeatherIcon(code, isDay = true) {
  const weather = weatherCodes[code] || weatherCodes[0]
  return isDay ? weather.icon : weather.iconNight
}

/**
 * Get wind direction label from degrees
 * @param {number} degrees - Wind direction in degrees
 * @returns {string} Cardinal direction
 */
export function getWindDirection(degrees) {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  const index = Math.round(degrees / 22.5) % 16
  return directions[index]
}

/**
 * Get UV index level description
 * @param {number} uvIndex - UV index value
 * @returns {Object} UV level info
 */
export function getUVLevel(uvIndex) {
  if (uvIndex <= 2) return { level: 'Low', color: 'text-green-500', advice: 'No protection needed' }
  if (uvIndex <= 5) return { level: 'Moderate', color: 'text-yellow-500', advice: 'Wear sunscreen' }
  if (uvIndex <= 7) return { level: 'High', color: 'text-orange-500', advice: 'Reduce sun exposure' }
  if (uvIndex <= 10) return { level: 'Very High', color: 'text-red-500', advice: 'Extra protection needed' }
  return { level: 'Extreme', color: 'text-purple-500', advice: 'Avoid sun exposure' }
}

/**
 * Get air quality description (placeholder for future implementation)
 * @param {number} aqi - Air Quality Index
 * @returns {Object} AQI level info
 */
export function getAQILevel(aqi) {
  if (aqi <= 50) return { level: 'Good', color: 'text-green-500' }
  if (aqi <= 100) return { level: 'Moderate', color: 'text-yellow-500' }
  if (aqi <= 150) return { level: 'Unhealthy for Sensitive', color: 'text-orange-500' }
  if (aqi <= 200) return { level: 'Unhealthy', color: 'text-red-500' }
  if (aqi <= 300) return { level: 'Very Unhealthy', color: 'text-purple-500' }
  return { level: 'Hazardous', color: 'text-rose-900' }
}
