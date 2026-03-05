<template>
  <div class="weather-icon-wrapper" :class="sizeClasses">
    <!-- Clear Sky / Sunny -->
    <template v-if="icon === 'sun'">
      <svg class="w-full h-full text-weather-sunny" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="5" class="animate-pulse-slow"/>
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>
      </svg>
    </template>

    <!-- Moon / Night Clear -->
    <template v-else-if="icon === 'moon'">
      <svg class="w-full h-full text-gray-300" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
      </svg>
    </template>

    <!-- Partly Cloudy Day -->
    <template v-else-if="icon === 'cloud-sun'">
      <svg class="w-full h-full" viewBox="0 0 24 24">
        <circle cx="8" cy="8" r="4" fill="#fbbf24" class="animate-pulse-slow"/>
        <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" fill="#9ca3af"/>
      </svg>
    </template>

    <!-- Partly Cloudy Night -->
    <template v-else-if="icon === 'cloud-moon'">
      <svg class="w-full h-full" viewBox="0 0 24 24">
        <path d="M12 3a6 6 0 00-5.94 6.9A8 8 0 109 20h9a5 5 0 000-10h-1.26A8.03 8.03 0 0012 3z" fill="#9ca3af"/>
        <path d="M17 5a4 4 0 11-4.56 6.28" stroke="#d1d5db" stroke-width="1.5" fill="none"/>
      </svg>
    </template>

    <!-- Cloud -->
    <template v-else-if="icon === 'cloud'">
      <svg class="w-full h-full text-weather-cloudy" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/>
      </svg>
    </template>

    <!-- Fog / Smog -->
    <template v-else-if="icon === 'smog'">
      <svg class="w-full h-full text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M3 8h18M3 12h18M3 16h18" stroke-linecap="round"/>
      </svg>
    </template>

    <!-- Drizzle -->
    <template v-else-if="icon === 'cloud-drizzle'">
      <svg class="w-full h-full" viewBox="0 0 24 24">
        <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" fill="#9ca3af"/>
        <path d="M8 19v2M12 19v2M16 19v2" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </template>

    <!-- Rain -->
    <template v-else-if="icon === 'cloud-rain'">
      <svg class="w-full h-full" viewBox="0 0 24 24">
        <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" fill="#6b7280"/>
        <path d="M8 19v3M12 17v3M16 19v3" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" class="animate-bounce-slow"/>
      </svg>
    </template>

    <!-- Heavy Rain -->
    <template v-else-if="icon === 'cloud-showers-heavy'">
      <svg class="w-full h-full" viewBox="0 0 24 24">
        <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" fill="#4b5563"/>
        <path d="M7 18v4M10 17v4M13 18v4M16 17v4" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" class="animate-bounce-slow"/>
      </svg>
    </template>

    <!-- Rain with Sun -->
    <template v-else-if="icon === 'cloud-sun-rain'">
      <svg class="w-full h-full" viewBox="0 0 24 24">
        <circle cx="7" cy="6" r="3" fill="#fbbf24"/>
        <path d="M18 12h-1.26A7 7 0 108 19h10a4 4 0 000-8z" fill="#9ca3af"/>
        <path d="M9 20v2M13 20v2" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </template>

    <!-- Rain with Moon -->
    <template v-else-if="icon === 'cloud-moon-rain'">
      <svg class="w-full h-full" viewBox="0 0 24 24">
        <path d="M18 12h-1.26A7 7 0 108 19h10a4 4 0 000-8z" fill="#9ca3af"/>
        <path d="M9 20v2M13 20v2" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </template>

    <!-- Snow -->
    <template v-else-if="icon === 'snowflake'">
      <svg class="w-full h-full text-blue-300" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07l14.14-14.14" stroke="currentColor" stroke-width="2" fill="none"/>
        <circle cx="12" cy="12" r="2" class="animate-pulse"/>
      </svg>
    </template>

    <!-- Thunderstorm -->
    <template v-else-if="icon === 'cloud-bolt'">
      <svg class="w-full h-full" viewBox="0 0 24 24">
        <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" fill="#4b5563"/>
        <path d="M13 11l-2 4h4l-2 5" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" class="animate-pulse"/>
      </svg>
    </template>

    <!-- Default fallback -->
    <template v-else>
      <svg class="w-full h-full text-gray-400" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2" stroke="white" stroke-width="2" stroke-linecap="round" fill="none"/>
      </svg>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  icon: {
    type: String,
    required: true
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['xs', 'sm', 'md', 'lg', 'xl', '2xl'].includes(value)
  }
})

const sizeClasses = computed(() => {
  const sizes = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20',
    '2xl': 'w-24 h-24'
  }
  return sizes[props.size]
})
</script>

<style scoped>
.weather-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
