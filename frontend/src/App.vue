<template>
  <div 
    id="app" 
    :class="[
      'min-h-screen transition-colors duration-300',
      isDarkMode ? 'dark bg-terminal-900' : 'bg-terminal-50'
    ]"
  >
    <!-- Global Loading Overlay -->
    <div 
      v-if="isLoading" 
      class="fixed inset-0 bg-terminal-900/80 backdrop-blur-sm z-50 flex items-center justify-center"
    >
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p class="text-terminal-200">{{ loadingMessage }}</p>
      </div>
    </div>

    <!-- Global Message Notifications -->
    <div class="fixed top-4 right-4 z-40 space-y-2">
      <div
        v-for="message in messages"
        :key="message.id"
        :class="[
          'px-4 py-3 rounded-lg shadow-lg transform transition-all duration-300',
          'animate-slide-down',
          {
            'bg-green-500 text-white': message.type === 'success',
            'bg-red-500 text-white': message.type === 'error',
            'bg-blue-500 text-white': message.type === 'info',
            'bg-yellow-500 text-black': message.type === 'warning'
          }
        ]"
      >
        <div class="flex items-center justify-between">
          <span>{{ message.message }}</span>
          <button
            @click="dismissMessage(message.id)"
            class="ml-3 text-current opacity-70 hover:opacity-100"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Main Application Content -->
    <router-view />
  </div>
</template>

<script>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'

export default {
  name: 'App',
  setup() {
    const store = useStore()

    // Computed properties
    const isDarkMode = computed(() => store.getters['ui/isDarkMode'])
    const isLoading = computed(() => store.getters['ui/isLoading'])
    const loadingMessage = computed(() => store.getters['ui/loadingMessage'])
    const messages = computed(() => store.getters['ui/messages'])

    // Methods
    const dismissMessage = (messageId) => {
      store.dispatch('ui/dismissMessage', messageId)
    }

    // Initialize app
    onMounted(() => {
      // Initialize theme from localStorage
      store.dispatch('ui/initializeTheme')
      
      // Initialize app data
      store.dispatch('ui/showMessage', {
        type: 'info',
        message: 'GC Planning UI initialized successfully',
        duration: 3000
      })
    })

    return {
      isDarkMode,
      isLoading,
      loadingMessage,
      messages,
      dismissMessage
    }
  }
}
</script>

<style>
/* Global styles are imported in main.js */

/* Ensure smooth transitions */
* {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

/* Custom scrollbar for webkit browsers */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  @apply bg-terminal-800;
}

::-webkit-scrollbar-thumb {
  @apply bg-terminal-600 rounded-full;
}

::-webkit-scrollbar-thumb:hover {
  @apply bg-terminal-500;
}

/* Focus styles for accessibility */
*:focus {
  outline: 2px solid theme('colors.blue.500');
  outline-offset: 2px;
}

/* Print styles */
@media print {
  .no-print {
    display: none !important;
  }
}
</style>

