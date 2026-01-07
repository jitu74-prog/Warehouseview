<template>
  <div class="min-h-screen bg-terminal-900 text-terminal-100">
    <!-- Header -->
    <header class="bg-terminal-800 border-b border-terminal-700 px-6 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-4">
          <h1 class="text-2xl font-bold text-blue-400">GC Planning UI</h1>
          <span class="text-terminal-400">Terminal Operations</span>
        </div>
        
        <div class="flex items-center space-x-4">
          <!-- View Toggle -->
          <div class="flex bg-terminal-700 rounded-lg p-1">
            <button
              @click="setView('satellite')"
              :class="[
                'px-3 py-1 rounded text-sm font-medium transition-colors',
                currentView === 'satellite' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-terminal-300 hover:text-white'
              ]"
            >
              Satellite
            </button>
            <button
              @click="setView('grid')"
              :class="[
                'px-3 py-1 rounded text-sm font-medium transition-colors',
                currentView === 'grid' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-terminal-300 hover:text-white'
              ]"
            >
              Grid
            </button>
          </div>
          
          <!-- Dark Mode Toggle -->
          <button
            @click="toggleDarkMode"
            class="p-2 rounded-lg bg-terminal-700 hover:bg-terminal-600 transition-colors"
            title="Toggle dark mode"
          >
            <svg v-if="isDarkMode" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"></path>
            </svg>
            <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
            </svg>
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1">
      <!-- Satellite View -->
      <div v-if="currentView === 'satellite'" class="h-screen">
        <SatelliteView />
      </div>
      
      <!-- Grid View -->
      <div v-else-if="currentView === 'grid'" class="p-6">
        <div class="bg-terminal-800 rounded-lg p-8 text-center">
          <h2 class="text-xl font-semibold mb-4">Grid View</h2>
          <p class="text-terminal-400 mb-6">
            Detailed grid view with cell-level interactions will be implemented here.
          </p>
          <div class="grid grid-cols-8 gap-2 max-w-md mx-auto">
            <div
              v-for="i in 32"
              :key="i"
              class="aspect-square bg-terminal-700 border border-terminal-600 rounded hover:bg-terminal-600 transition-colors cursor-pointer flex items-center justify-center text-xs"
              :class="{ 'bg-green-500/20 border-green-500': i % 7 === 0 }"
            >
              {{ i }}
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Status Bar -->
    <footer class="bg-terminal-800 border-t border-terminal-700 px-6 py-2">
      <div class="flex items-center justify-between text-sm text-terminal-400">
        <div class="flex items-center space-x-4">
          <span>Ready</span>
          <span>•</span>
          <span>{{ currentView === 'satellite' ? 'Satellite View' : 'Grid View' }}</span>
        </div>
        <div class="flex items-center space-x-4">
          <span>GC Planning UI v1.0.0</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'
import SatelliteView from '@/components/satellite/SatelliteView.vue'

export default {
  name: 'TerminalView',
  components: {
    SatelliteView
  },
  setup() {
    const store = useStore()

    // Computed properties
    const currentView = computed(() => store.getters['ui/currentView'])
    const isDarkMode = computed(() => store.getters['ui/isDarkMode'])

    // Methods
    const setView = (view) => {
      store.dispatch('ui/setCurrentView', view)
    }

    const toggleDarkMode = () => {
      store.dispatch('ui/toggleDarkMode')
    }

    return {
      currentView,
      isDarkMode,
      setView,
      toggleDarkMode
    }
  }
}
</script>

