import { createStore } from 'vuex'
import ui from './modules/ui.js'

// Create Vuex store with modules
const store = createStore({
  modules: {
    ui
  },
  
  // Global state
  state: {
    version: '1.0.0',
    appName: 'GC Planning UI'
  },
  
  // Global getters
  getters: {
    appVersion: (state) => state.version,
    appName: (state) => state.appName
  },
  
  // Global mutations
  mutations: {
    SET_VERSION(state, version) {
      state.version = version
    }
  },
  
  // Global actions
  actions: {
    async initializeApp({ dispatch }) {
      try {
        // Initialize UI module
        await dispatch('ui/initializeTheme')
        
        // Add other initialization logic here
        console.log('GC Planning UI initialized successfully')
        
        return true
      } catch (error) {
        console.error('Failed to initialize app:', error)
        throw error
      }
    }
  },
  
  // Enable strict mode in development
  strict: import.meta.env.DEV
})

export default store

