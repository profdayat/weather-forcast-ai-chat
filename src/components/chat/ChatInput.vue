<template>
  <div class="relative">
    <form @submit.prevent="handleSubmit" class="flex items-end space-x-2">
      <!-- Text Input -->
      <div class="flex-1 relative">
        <textarea
          ref="inputRef"
          v-model="message"
          :placeholder="placeholder"
          :disabled="disabled"
          rows="1"
          class="input-field pr-12 resize-none min-h-[44px] max-h-32 py-3"
          @keydown.enter.exact.prevent="handleSubmit"
          @input="autoResize"
        ></textarea>
        
        <!-- Character Count -->
        <div 
          v-if="message.length > 0"
          class="absolute right-3 bottom-2 text-xs"
          :class="message.length > maxLength ? 'text-red-500' : 'text-gray-400'"
        >
          {{ message.length }}/{{ maxLength }}
        </div>
      </div>

      <!-- Send Button -->
      <button
        type="submit"
        :disabled="!canSend"
        class="btn-primary h-11 w-11 flex items-center justify-center flex-shrink-0"
        :class="{ 'opacity-50 cursor-not-allowed': !canSend }"
      >
        <svg 
          v-if="!isLoading" 
          class="w-5 h-5" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
        <svg 
          v-else 
          class="w-5 h-5 animate-spin" 
          fill="none" 
          viewBox="0 0 24 24"
        >
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'
import { CHAT_CONFIG } from '@/utils/constants'

const props = defineProps({
  placeholder: {
    type: String,
    default: 'Ask me about the weather...'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  isLoading: {
    type: Boolean,
    default: false
  },
  maxLength: {
    type: Number,
    default: CHAT_CONFIG.maxInputLength
  }
})

const emit = defineEmits(['send'])

const message = ref('')
const inputRef = ref(null)

const canSend = computed(() => {
  return message.value.trim().length > 0 && 
         message.value.length <= props.maxLength && 
         !props.disabled && 
         !props.isLoading
})

function handleSubmit() {
  if (!canSend.value) return

  emit('send', message.value.trim())
  message.value = ''
  
  // Reset textarea height
  nextTick(() => {
    if (inputRef.value) {
      inputRef.value.style.height = 'auto'
    }
  })
}

function autoResize() {
  if (!inputRef.value) return
  
  inputRef.value.style.height = 'auto'
  inputRef.value.style.height = Math.min(inputRef.value.scrollHeight, 128) + 'px'
}

function focus() {
  inputRef.value?.focus()
}

defineExpose({ focus })
</script>
