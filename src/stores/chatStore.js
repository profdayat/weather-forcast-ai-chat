// Chat Store - Pinia State Management for AI Chat
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { sendMessage, initializeGemini, isGeminiAvailable } from '@/services/geminiApi'
import { CHAT_CONFIG, STORAGE_KEYS } from '@/utils/constants'
import { getCurrentTimestamp } from '@/utils/dateUtils'

export const useChatStore = defineStore('chat', () => {
  // State
  const messages = ref([])
  const isTyping = ref(false)
  const error = ref(null)
  const isInitialized = ref(false)
  const isOpen = ref(false)

  // Getters
  const hasMessages = computed(() => messages.value.length > 0)
  const lastMessage = computed(() => messages.value[messages.value.length - 1] || null)
  const isAvailable = computed(() => isGeminiAvailable())
  const messageCount = computed(() => messages.value.length)

  // Initialize Gemini on store creation
  function initialize() {
    if (!isInitialized.value) {
      const success = initializeGemini()
      isInitialized.value = true
      
      // Load saved chat history
      loadChatHistory()

      // Add welcome message if no history
      if (messages.value.length === 0 && success) {
        addWelcomeMessage()
      }
    }
  }

  // Actions
  function addWelcomeMessage() {
    const welcomeMessage = {
      id: generateMessageId(),
      role: 'assistant',
      content: `Hello! I'm your AI weather assistant. I can help you understand weather conditions, suggest activities based on the forecast, or answer any weather-related questions. How can I help you today?`,
      timestamp: getCurrentTimestamp()
    }
    messages.value.push(welcomeMessage)
  }

  async function send(content, weatherContext = null) {
    if (!content || content.trim().length === 0) return false

    // Capture history BEFORE adding the new user message
    const history = messages.value.slice(-10).map(msg => ({
      role: msg.role,
      content: msg.content
    }))

    // Add user message
    const userMessage = {
      id: generateMessageId(),
      role: 'user',
      content: content.trim(),
      timestamp: getCurrentTimestamp()
    }
    messages.value.push(userMessage)

    // Show typing indicator
    isTyping.value = true
    error.value = null

    try {
      // Send to AI
      const result = await sendMessage(content, weatherContext, history)

      if (result.success) {
        // Add AI response
        const aiMessage = {
          id: generateMessageId(),
          role: 'assistant',
          content: result.data.message,
          timestamp: result.data.timestamp
        }
        messages.value.push(aiMessage)
        
        // Trim messages if exceeding limit
        trimMessages()
        
        // Save to local storage
        saveChatHistory()
        
        return true
      } else {
        error.value = result.error
        return false
      }
    } catch (err) {
      console.error('Chat error:', err)
      error.value = err.message || 'Failed to send message'
      return false
    } finally {
      isTyping.value = false
    }
  }

  function clearChat() {
    messages.value = []
    error.value = null
    saveChatHistory()
    
    // Add welcome message again
    if (isGeminiAvailable()) {
      addWelcomeMessage()
    }
  }

  function clearError() {
    error.value = null
  }

  function toggleChat() {
    isOpen.value = !isOpen.value
  }

  function openChat() {
    isOpen.value = true
  }

  function closeChat() {
    isOpen.value = false
  }

  // Helper functions
  function generateMessageId() {
    return `msg_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
  }

  function trimMessages() {
    if (messages.value.length > CHAT_CONFIG.maxMessages) {
      // Keep the welcome message and most recent messages
      const welcomeMsg = messages.value[0]
      const recentMsgs = messages.value.slice(-CHAT_CONFIG.maxMessages + 1)
      messages.value = [welcomeMsg, ...recentMsgs]
    }
  }

  // Local storage
  function saveChatHistory() {
    try {
      // Save only last 20 messages to local storage
      const toSave = messages.value.slice(-20)
      localStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(toSave))
    } catch (err) {
      console.warn('Failed to save chat history:', err)
    }
  }

  function loadChatHistory() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CHAT_HISTORY)
      if (saved) {
        messages.value = JSON.parse(saved)
      }
    } catch (err) {
      console.warn('Failed to load chat history:', err)
    }
  }

  // Quick suggestion messages
  const quickSuggestions = ref([
    "What's the weather like today?",
    "Should I bring an umbrella?",
    "What should I wear today?",
    "Is it good weather for outdoor activities?",
    "What's the forecast for this week?"
  ])

  async function sendQuickSuggestion(suggestion, weatherContext = null) {
    return send(suggestion, weatherContext)
  }

  return {
    // State
    messages,
    isTyping,
    error,
    isInitialized,
    isOpen,
    quickSuggestions,
    
    // Getters
    hasMessages,
    lastMessage,
    isAvailable,
    messageCount,
    
    // Actions
    initialize,
    send,
    clearChat,
    clearError,
    toggleChat,
    openChat,
    closeChat,
    sendQuickSuggestion
  }
})
