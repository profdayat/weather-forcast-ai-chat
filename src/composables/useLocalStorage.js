// useLocalStorage Composable - Persistent storage with reactivity
import { ref, watch, readonly } from 'vue'

/**
 * Create a reactive localStorage value
 * @param {string} key - Storage key
 * @param {*} defaultValue - Default value if not found
 * @returns {Object} Reactive value and methods
 */
export function useLocalStorage(key, defaultValue = null) {
  // Initialize with stored value or default
  const storedValue = getStoredValue(key, defaultValue)
  const value = ref(storedValue)
  const error = ref(null)

  // Watch for changes and persist
  watch(
    value,
    (newValue) => {
      try {
        if (newValue === null || newValue === undefined) {
          localStorage.removeItem(key)
        } else {
          localStorage.setItem(key, JSON.stringify(newValue))
        }
        error.value = null
      } catch (err) {
        console.warn(`Failed to save to localStorage [${key}]:`, err)
        error.value = err.message
      }
    },
    { deep: true }
  )

  /**
   * Get value from storage
   * @param {string} key - Storage key
   * @param {*} defaultValue - Default if not found
   * @returns {*} Stored or default value
   */
  function getStoredValue(key, defaultValue) {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (err) {
      console.warn(`Failed to read from localStorage [${key}]:`, err)
      return defaultValue
    }
  }

  /**
   * Set new value
   * @param {*} newValue - New value to store
   */
  function setValue(newValue) {
    value.value = newValue
  }

  /**
   * Remove from storage
   */
  function remove() {
    value.value = null
    try {
      localStorage.removeItem(key)
    } catch (err) {
      console.warn(`Failed to remove from localStorage [${key}]:`, err)
    }
  }

  /**
   * Refresh from storage
   */
  function refresh() {
    value.value = getStoredValue(key, defaultValue)
  }

  return {
    value,
    error: readonly(error),
    setValue,
    remove,
    refresh
  }
}

/**
 * Theme management composable
 */
export function useTheme() {
  const STORAGE_KEY = 'weather-app-theme'
  const { value: theme, setValue: setStoredTheme } = useLocalStorage(STORAGE_KEY, 'system')

  const isDark = ref(false)

  /**
   * Initialize theme from storage or system preference
   */
  function initTheme() {
    const savedTheme = theme.value
    
    if (savedTheme === 'dark') {
      enableDarkMode()
    } else if (savedTheme === 'light') {
      disableDarkMode()
    } else {
      // System preference
      applySystemTheme()
      watchSystemTheme()
    }
  }

  /**
   * Set theme
   * @param {'light' | 'dark' | 'system'} newTheme - Theme to set
   */
  function setTheme(newTheme) {
    setStoredTheme(newTheme)
    
    if (newTheme === 'dark') {
      enableDarkMode()
    } else if (newTheme === 'light') {
      disableDarkMode()
    } else {
      applySystemTheme()
    }
  }

  /**
   * Toggle between light and dark
   */
  function toggleTheme() {
    if (isDark.value) {
      setTheme('light')
    } else {
      setTheme('dark')
    }
  }

  /**
   * Apply system theme preference
   */
  function applySystemTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    if (prefersDark) {
      enableDarkMode()
    } else {
      disableDarkMode()
    }
  }

  /**
   * Watch for system theme changes
   */
  function watchSystemTheme() {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (theme.value === 'system') {
        if (e.matches) {
          enableDarkMode()
        } else {
          disableDarkMode()
        }
      }
    })
  }

  /**
   * Enable dark mode
   */
  function enableDarkMode() {
    document.documentElement.classList.add('dark')
    isDark.value = true
  }

  /**
   * Disable dark mode
   */
  function disableDarkMode() {
    document.documentElement.classList.remove('dark')
    isDark.value = false
  }

  return {
    theme,
    isDark,
    initTheme,
    setTheme,
    toggleTheme
  }
}

export default useLocalStorage
