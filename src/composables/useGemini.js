// useGemini Composable - AI Chat management
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useChatStore } from '@/stores/chatStore'
import { useWeatherStore } from '@/stores/weatherStore'

export function useGemini() {
  const chatStore = useChatStore()
  const weatherStore = useWeatherStore()

  // Destructure reactive refs from chat store
  const {
    messages,
    isTyping,
    error,
    isInitialized,
    isOpen,
    quickSuggestions,
    hasMessages,
    lastMessage,
    isAvailable,
    messageCount
  } = storeToRefs(chatStore)

  // Actions from chat store
  const {
    initialize,
    clearChat,
    clearError,
    toggleChat,
    openChat,
    closeChat
  } = chatStore

  /**
   * Send a message with weather context
   * @param {string} message - User message
   * @returns {Promise<boolean>} Success status
   */
  async function sendMessage(message) {
    // Get current weather context
    const weatherContext = weatherStore.getWeatherContext()
    return chatStore.send(message, weatherContext)
  }

  /**
   * Send a quick suggestion message
   * @param {string} suggestion - Quick suggestion text
   * @returns {Promise<boolean>} Success status
   */
  async function sendQuickSuggestion(suggestion) {
    const weatherContext = weatherStore.getWeatherContext()
    return chatStore.sendQuickSuggestion(suggestion, weatherContext)
  }

  // Computed helpers
  const userMessages = computed(() => 
    messages.value.filter(msg => msg.role === 'user')
  )

  const assistantMessages = computed(() => 
    messages.value.filter(msg => msg.role === 'assistant')
  )

  const lastUserMessage = computed(() => {
    const userMsgs = userMessages.value
    return userMsgs.length > 0 ? userMsgs[userMsgs.length - 1] : null
  })

  const lastAssistantMessage = computed(() => {
    const assistantMsgs = assistantMessages.value
    return assistantMsgs.length > 0 ? assistantMsgs[assistantMsgs.length - 1] : null
  })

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
    userMessages,
    assistantMessages,
    lastUserMessage,
    lastAssistantMessage,
    
    // Actions
    initialize,
    sendMessage,
    sendQuickSuggestion,
    clearChat,
    clearError,
    toggleChat,
    openChat,
    closeChat
  }
}

export default useGemini
