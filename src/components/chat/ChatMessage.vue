<template>
  <div 
    class="flex"
    :class="[
      isUser ? 'justify-end' : 'justify-start'
    ]"
  >
    <div 
      class="max-w-[85%] animate-slide-up"
      :class="isUser ? 'chat-bubble-user' : 'chat-bubble-ai'"
    >
      <!-- Message Content -->
      <div class="whitespace-pre-wrap break-words text-sm">
        {{ content }}
      </div>

      <!-- Timestamp -->
      <div 
        class="mt-1 text-xs opacity-70"
        :class="isUser ? 'text-right' : 'text-left'"
      >
        {{ formattedTime }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatChatTime } from '@/utils/dateUtils'

const props = defineProps({
  content: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true,
    validator: (value) => ['user', 'assistant'].includes(value)
  },
  timestamp: {
    type: String,
    default: ''
  }
})

const isUser = computed(() => props.role === 'user')
const formattedTime = computed(() => {
  if (!props.timestamp) return ''
  return formatChatTime(props.timestamp)
})
</script>
