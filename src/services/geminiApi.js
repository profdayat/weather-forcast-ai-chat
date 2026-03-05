// Google Gemini AI API Service
import { GoogleGenerativeAI } from '@google/generative-ai'
import { CHAT_CONFIG } from '@/utils/constants'

// Initialize Gemini API
let genAI = null
let chatModel = null

/**
 * Initialize the Gemini API with API key
 * @returns {boolean} Whether initialization was successful
 */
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

/**
 * Check if Gemini is available
 * @returns {boolean} Whether Gemini is initialized
 */
export function isGeminiAvailable() {
  return chatModel !== null
}

/**
 * Send a message to Gemini and get a response
 * @param {string} message - User message
 * @param {Object} weatherContext - Current weather data for context
 * @param {Array} chatHistory - Previous chat messages for context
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
    // Build context-aware prompt
    const contextPrompt = buildContextPrompt(message, weatherContext, chatHistory)
    
    // Generate response
    const result = await chatModel.generateContent(contextPrompt)
    const response = await result.response
    const text = response.text()

    return {
      success: true,
      data: {
        message: text,
        timestamp: new Date().toISOString()
      }
    }
  } catch (error) {
    console.error('Gemini API Error:', error)
    
    // Handle specific error types
    if (error.message?.includes('API_KEY')) {
      return {
        success: false,
        error: 'Invalid API key. Please check your Gemini API key configuration.'
      }
    }
    
    if (error.message?.includes('quota') || error.message?.includes('rate')) {
      return {
        success: false,
        error: 'API rate limit reached. Please try again later.'
      }
    }

    return {
      success: false,
      error: error.message || 'Failed to get AI response. Please try again.'
    }
  }
}

/**
 * Build context-aware prompt for the AI
 * @param {string} message - User message
 * @param {Object} weatherContext - Current weather data
 * @param {Array} chatHistory - Previous messages
 * @returns {string} Context-aware prompt
 */
function buildContextPrompt(message, weatherContext, chatHistory) {
  let prompt = CHAT_CONFIG.systemPrompt + '\n\n'

  // Add weather context if available
  if (weatherContext) {
    prompt += `Current Weather Information:\n`
    prompt += `Location: ${weatherContext.locationName || 'Unknown'}\n`
    
    if (weatherContext.current) {
      prompt += `Temperature: ${weatherContext.current.temperature}°C (Feels like: ${weatherContext.current.apparentTemperature}°C)\n`
      prompt += `Condition: ${weatherContext.current.condition || 'Unknown'}\n`
      prompt += `Humidity: ${weatherContext.current.humidity}%\n`
      prompt += `Wind: ${weatherContext.current.windSpeed} km/h\n`
    }

    if (weatherContext.daily && weatherContext.daily.length > 0) {
      prompt += `\nForecast Summary:\n`
      weatherContext.daily.slice(0, 3).forEach((day, index) => {
        const dayLabel = index === 0 ? 'Today' : index === 1 ? 'Tomorrow' : day.date
        prompt += `${dayLabel}: ${day.temperatureMin}°C - ${day.temperatureMax}°C\n`
      })
    }
    
    prompt += '\n'
  }

  // Add recent chat history for context (last 5 messages)
  if (chatHistory.length > 0) {
    prompt += `Recent Conversation:\n`
    chatHistory.slice(-5).forEach(msg => {
      const role = msg.role === 'user' ? 'User' : 'Assistant'
      prompt += `${role}: ${msg.content}\n`
    })
    prompt += '\n'
  }

  // Add the current user message
  prompt += `User's Question: ${message}\n\n`
  prompt += `Please provide a helpful, friendly, and concise response about the weather or related topics. If the question is not about weather, politely redirect the conversation to weather-related topics.`

  return prompt
}

/**
 * Get weather-related suggestions based on current conditions
 * @param {Object} weatherData - Current weather data
 * @returns {Promise<Object>} Suggestions from AI
 */
export async function getWeatherSuggestions(weatherData) {
  if (!chatModel || !weatherData) {
    return {
      success: false,
      error: 'Unable to generate suggestions'
    }
  }

  const prompt = `Based on the following weather conditions, provide 3 brief, practical suggestions for activities or preparations:

Temperature: ${weatherData.current?.temperature}°C
Condition: ${weatherData.current?.weatherCode}
Humidity: ${weatherData.current?.humidity}%
Wind Speed: ${weatherData.current?.windSpeed} km/h

Provide suggestions in a JSON array format like: ["suggestion 1", "suggestion 2", "suggestion 3"]
Only respond with the JSON array, no other text.`

  try {
    const result = await chatModel.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    // Parse JSON response
    const suggestions = JSON.parse(text.trim())
    
    return {
      success: true,
      data: suggestions
    }
  } catch (error) {
    console.error('Failed to get suggestions:', error)
    return {
      success: false,
      error: 'Failed to generate suggestions'
    }
  }
}

export default {
  initializeGemini,
  isGeminiAvailable,
  sendMessage,
  getWeatherSuggestions
}
