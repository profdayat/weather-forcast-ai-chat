// Google Gemini AI API Service
import { GoogleGenerativeAI } from '@google/generative-ai'
import { CHAT_CONFIG } from '@/utils/constants'

let genAI = null
let chatModel = null

export function initializeGemini() {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY

  if (!apiKey) {
    console.warn('Gemini API key not configured. AI chat will not be available.')
    return false
  }

  try {
    genAI = new GoogleGenerativeAI(apiKey)
    chatModel = genAI.getGenerativeModel({ model: CHAT_CONFIG.aiModel })
    return true
  } catch (error) {
    console.error('Failed to initialize Gemini:', error)
    return false
  }
}

export function isGeminiAvailable() {
  return chatModel !== null
}

/**
 * Send a message using startChat() for proper multi-turn conversation
 * @param {string} message - User message
 * @param {Object} weatherContext - Current weather data for context
 * @param {Array} chatHistory - Previous chat messages [{role, content}]
 * @returns {Promise<Object>} AI response
 */
export async function sendMessage(message, weatherContext = null, chatHistory = []) {
  if (!chatModel) {
    return {
      success: false,
      error: 'AI chat is not available. Please configure your Gemini API key.'
    }
  }

  try {
    // Build system instruction with weather context
    const systemInstruction = buildSystemInstruction(weatherContext)

    // Convert chat history to Gemini format
    const history = chatHistory.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }))

    // Start a chat session with history
    const chat = chatModel.startChat({
      systemInstruction,
      history
    })

    const result = await chat.sendMessage(message)
    const text = result.response.text()

    return {
      success: true,
      data: {
        message: text,
        timestamp: new Date().toISOString()
      }
    }
  } catch (error) {
    console.error('Gemini API Error:', error)

    if (error.message?.includes('API_KEY')) {
      return { success: false, error: 'Invalid API key. Please check your Gemini API key configuration.' }
    }
    if (error.message?.includes('quota') || error.message?.includes('rate')) {
      return { success: false, error: 'API rate limit reached. Please try again later.' }
    }

    return { success: false, error: error.message || 'Failed to get AI response. Please try again.' }
  }
}

function buildSystemInstruction(weatherContext) {
  let instruction = CHAT_CONFIG.systemPrompt

  if (weatherContext) {
    instruction += `\n\nCurrent Weather Information:\nLocation: ${weatherContext.locationName || 'Unknown'}`

    if (weatherContext.current) {
      const c = weatherContext.current
      instruction += `\nTemperature: ${c.temperature}°C (Feels like: ${c.apparentTemperature}°C)`
      instruction += `\nCondition: ${c.condition || 'Unknown'}`
      instruction += `\nHumidity: ${c.humidity}%`
      instruction += `\nWind: ${c.windSpeed} km/h`
    }

    if (weatherContext.daily?.length > 0) {
      instruction += `\n\nForecast Summary:`
      weatherContext.daily.slice(0, 3).forEach((day, i) => {
        const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : day.date
        instruction += `\n${label}: ${day.temperatureMin}°C - ${day.temperatureMax}°C`
      })
    }
  }

  return instruction
}

export async function getWeatherSuggestions(weatherData) {
  if (!chatModel || !weatherData) {
    return { success: false, error: 'Unable to generate suggestions' }
  }

  const prompt = `Based on the following weather conditions, provide 3 brief, practical suggestions for activities or preparations:

Temperature: ${weatherData.current?.temperature}°C
Condition: ${weatherData.current?.weatherCode}
Humidity: ${weatherData.current?.humidity}%
Wind Speed: ${weatherData.current?.windSpeed} km/h

Respond with ONLY a JSON array: ["suggestion 1", "suggestion 2", "suggestion 3"]`

  try {
    const chat = chatModel.startChat()
    const result = await chat.sendMessage(prompt)
    const text = result.response.text().trim()

    // Extract JSON array even if wrapped in markdown
    const match = text.match(/\[[\s\S]*\]/)
    const suggestions = JSON.parse(match ? match[0] : text)

    return { success: true, data: suggestions }
  } catch (error) {
    console.error('Failed to get suggestions:', error)
    return { success: false, error: 'Failed to generate suggestions' }
  }
}

export default {
  initializeGemini,
  isGeminiAvailable,
  sendMessage,
  getWeatherSuggestions
}
