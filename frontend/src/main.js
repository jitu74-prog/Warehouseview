import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import store from './store'
import App from './App.vue'

// Import global styles
import './styles/main.css'

// Import OpenLayers CSS
import 'ol/ol.css'

// Lazy-loaded route components
const TerminalView = () => import('./views/TerminalView.vue')

// Router configuration
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Terminal',
      component: TerminalView,
      meta: {
        title: 'Terminal Operations - GC Planning'
      }
    },
    {
      path: '/satellite',
      name: 'Satellite',
      component: TerminalView,
      meta: {
        title: 'Satellite View - GC Planning'
      }
    },
    {
      path: '/grid/:blockId?',
      name: 'Grid',
      component: TerminalView,
      meta: {
        title: 'Grid View - GC Planning'
      }
    }
  ]
})

// Global navigation guard for page titles
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'GC Planning UI'
  next()
})

// Create Vue app
const app = createApp(App)

// Use plugins
app.use(store)
app.use(router)

// Global error handler
app.config.errorHandler = (err, vm, info) => {
  console.error('Global error:', err)
  console.error('Component info:', info)
  
  // Send error to store for user notification
  if (store) {
    store.dispatch('ui/showMessage', {
      type: 'error',
      message: 'An unexpected error occurred. Please refresh the page.',
      duration: 5000
    })
  }
}

// Global warning handler
app.config.warnHandler = (msg, vm, trace) => {
  console.warn('Vue warning:', msg)
  console.warn('Component trace:', trace)
}

// Mount app
app.mount('#app')

// Register service worker in production
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registered: ', registration)
      })
      .catch((registrationError) => {
        console.log('SW registration failed: ', registrationError)
      })
  })
}

export default app

