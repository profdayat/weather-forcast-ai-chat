<template>
  <div class="relative">
    <!-- Search Input -->
    <div class="relative">
      <input
        v-model="searchQuery"
        type="text"
        :placeholder="placeholder"
        class="input-field pl-10 pr-10"
        @input="handleInput"
        @focus="showResults = true"
        @blur="handleBlur"
        @keydown.enter="selectFirstResult"
        @keydown.escape="clearSearch"
      />
      
      <!-- Search Icon -->
      <div class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      <!-- Loading / Clear Button -->
      <div class="absolute right-3 top-1/2 -translate-y-1/2">
        <svg 
          v-if="isSearching" 
          class="w-5 h-5 text-gray-400 animate-spin" 
          fill="none" 
          viewBox="0 0 24 24"
        >
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <button 
          v-else-if="searchQuery"
          @click="clearSearch"
          class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Search Results Dropdown -->
    <Transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0 translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-1"
    >
      <div
        v-if="showResults && (results.length > 0 || searchQuery.length >= 2)"
        class="absolute z-50 mt-2 w-full glass-card overflow-hidden"
      >
        <!-- No Results -->
        <div 
          v-if="results.length === 0 && !isSearching && searchQuery.length >= 2"
          class="px-4 py-3 text-sm text-gray-500 dark:text-gray-400"
        >
          No locations found for "{{ searchQuery }}"
        </div>

        <!-- Results List -->
        <ul v-else class="max-h-64 overflow-y-auto">
          <li
            v-for="(result, index) in results"
            :key="result.id || index"
            @mousedown.prevent="selectLocation(result)"
            class="px-4 py-3 cursor-pointer transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 border-b border-gray-100 dark:border-gray-700 last:border-0"
          >
            <div class="flex items-center space-x-3">
              <!-- Location Icon -->
              <svg class="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>

              <!-- Location Info -->
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {{ result.name }}
                </p>
                <p class="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {{ formatLocationSubtitle(result) }}
                </p>
              </div>

              <!-- Country Flag (if available) -->
              <span v-if="result.countryCode" class="text-lg">
                {{ getCountryFlag(result.countryCode) }}
              </span>
            </div>
          </li>
        </ul>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useWeather } from '@/composables/useWeather'

const props = defineProps({
  placeholder: {
    type: String,
    default: 'Search for a city...'
  }
})

const emit = defineEmits(['select'])

const { searchLocation, searchResults, isSearching, clearSearchResults, loadWeatherForLocation } = useWeather()

const searchQuery = ref('')
const showResults = ref(false)

// Computed
const results = ref([])

// Watch search results from store
watch(searchResults, (newResults) => {
  results.value = newResults
})

// Debounced search
let searchTimeout = null
function handleInput() {
  clearTimeout(searchTimeout)
  
  if (searchQuery.value.length < 2) {
    results.value = []
    return
  }

  searchTimeout = setTimeout(() => {
    searchLocation(searchQuery.value)
  }, 300)
}

function handleBlur() {
  // Delay hiding results to allow click events
  setTimeout(() => {
    showResults.value = false
  }, 200)
}

function selectLocation(location) {
  searchQuery.value = location.name
  showResults.value = false
  clearSearchResults()
  loadWeatherForLocation(location)
  emit('select', location)
}

function selectFirstResult() {
  if (results.value.length > 0) {
    selectLocation(results.value[0])
  }
}

function clearSearch() {
  searchQuery.value = ''
  results.value = []
  showResults.value = false
  clearSearchResults()
}

function formatLocationSubtitle(location) {
  const parts = []
  if (location.admin1) parts.push(location.admin1)
  if (location.country) parts.push(location.country)
  return parts.join(', ')
}

function getCountryFlag(countryCode) {
  if (!countryCode) return ''
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0))
  return String.fromCodePoint(...codePoints)
}
</script>
