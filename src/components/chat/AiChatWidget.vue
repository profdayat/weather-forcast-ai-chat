<template>
  <!-- Chat Widget -->
  <Transition
    enter-active-class="transition ease-out duration-300"
    enter-from-class="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
    enter-to-class="opacity-100 translate-y-0 sm:scale-100"
    leave-active-class="transition ease-in duration-200"
    leave-from-class="opacity-100 translate-y-0 sm:scale-100"
    leave-to-class="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
  >
    <div
      v-if="isOpen"
      class="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100%-2rem)] sm:w-full max-w-md"
    >
      <div class="glass-card overflow-hidden shadow-2xl flex flex-col max-h-[80vh] sm:max-h-[600px]">
        <!-- Header -->
        <div class="p-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 class="font-semibold">AI Weather Assistant</h3>
                <p class="text-xs text-white/80">Powered by Gemini</p>
              </div>
            </div>

            <div class="flex items-center space-x-2">
              <!-- Clear Chat -->
              <button
                @click="handleClearChat"
                class="p-2 rounded-full hover:bg-white/20 transition-colors"
                title="Clear chat"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>

              <!-- Close -->
              <button
                @click="$emit('close')"
                class="p-2 rounded-full hover:bg-white/20 transition-colors"
                title="Close"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Messages Container -->
        <div 
          ref="messagesContainer"
          class="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900/50"
        >
          <!-- API Key Warning -->
          <div 
            v-if="!isAvailable"
            class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4 text-sm"
          >
            <div class="flex items-start space-x-3">
              <svg class="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <p class="font-medium text-yellow-800 dark:text-yellow-200">API Key Required</p>
                <p class="text-yellow-700 dark:text-yellow-300 mt-1">
                  To use AI chat, please add your Gemini API key to the .env file:
                </p>
                <code class="block mt-2 text-xs bg-yellow-100 dark:bg-yellow-900/40 p-2 rounded">
                  VITE_GEMINI_API_KEY=your_api_key_here
                </code>
              </div>
            </div>
          </div>

          <!-- Messages -->
          <ChatMessage
            v-for="message in messages"
            :key="message.id"
            :content="message.content"
            :role="message.role"
            :timestamp="message.timestamp"
          />

          <!-- Typing Indicator -->
          <div v-if="isTyping" class="flex justify-start">
            <div class="chat-bubble-ai">
              <div class="flex space-x-1">
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0ms;"></div>
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 150ms;"></div>
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 300ms;"></div>
              </div>
            </div>
          </div>

          <!-- Error Message -->
          <div 
            v-if="error"
            class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3 text-sm text-red-700 dark:text-red-300"
          >
            {{ error }}
          </div>
        </div>

        <!-- Quick Suggestions -->
        <div 
          v-if="isAvailable && messages.length <= 1"
          class="p-3 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700"
        >
          <p class="text-xs text-gray-500 dark:text-gray-400 mb-2">Quick questions:</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="suggestion in quickSuggestions.slice(0, 3)"
              :key="suggestion"
              @click="handleQuickSuggestion(suggestion)"
              class="text-xs px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              {{ suggestion }}
            </button>
          </div>
        </div>

        <!-- Input -->
        <div class="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <ChatInput
            ref="chatInput"
            :disabled="!isAvailable"
            :is-loading="isTyping"
            @send="handleSend"
          />
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, watch, nextTick, onMounted } from 'vue'
import ChatMessage from './ChatMessage.vue'
import ChatInput from './ChatInput.vue'
import { useGemini } from '@/composables/useGemini'

defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

defineEmits(['close'])

const {
  messages,
  isTyping,
  error,
  isAvailable,
  quickSuggestions,
  initialize,
  sendMessage,
  sendQuickSuggestion,
  clearChat
} = useGemini()

const messagesContainer = ref(null)
const chatInput = ref(null)

// Initialize on mount
onMounted(() => {
  initialize()
})

// Auto-scroll to bottom when new messages arrive
watch(messages, () => {
  nextTick(() => {
    scrollToBottom()
  })
}, { deep: true })

watch(isTyping, () => {
  nextTick(() => {
    scrollToBottom()
  })
})

function scrollToBottom() {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

async function handleSend(message) {
  await sendMessage(message)
  scrollToBottom()
}

async function handleQuickSuggestion(suggestion) {
  await sendQuickSuggestion(suggestion)
  scrollToBottom()
}

function handleClearChat() {
  clearChat()
}
</script>
