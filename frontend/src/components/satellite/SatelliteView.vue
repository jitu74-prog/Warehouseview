<template>
  <div class="satellite-view-container h-full w-full relative">
    <!-- OpenLayers Map Container -->
    <div 
      ref="mapContainer" 
      class="w-full h-full bg-terminal-100 dark:bg-terminal-900"
    />
    
    <!-- Map Controls -->
    <div class="absolute top-4 left-4 z-10">
      <div class="bg-white dark:bg-terminal-800 rounded-lg shadow-lg p-3 space-y-2">
        <button class="p-2 rounded-md bg-terminal-100 dark:bg-terminal-700 hover:bg-terminal-200 dark:hover:bg-terminal-600 transition-colors">
          <span class="text-terminal-700 dark:text-terminal-300">+</span>
        </button>
        <button class="p-2 rounded-md bg-terminal-100 dark:bg-terminal-700 hover:bg-terminal-200 dark:hover:bg-terminal-600 transition-colors">
          <span class="text-terminal-700 dark:text-terminal-300">-</span>
        </button>
      </div>
    </div>
    
    <!-- Block Info Panel -->
    <div 
      v-if="selectedBlock" 
      class="absolute top-4 right-4 z-10 bg-white dark:bg-terminal-800 rounded-lg shadow-lg p-4 min-w-64"
    >
      <h3 class="text-lg font-semibold text-terminal-900 dark:text-terminal-100 mb-2">
        {{ selectedBlock.name }}
      </h3>
      <p class="text-sm text-terminal-600 dark:text-terminal-400">
        Type: {{ selectedBlock.type }}
      </p>
      <p class="text-sm text-terminal-600 dark:text-terminal-400">
        Occupancy: {{ Math.round(selectedBlock.occupancyRate * 100) }}%
      </p>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {
  name: 'SatelliteView',
  setup() {
    const mapContainer = ref(null)
    const selectedBlock = ref(null)
    
    onMounted(() => {
      // Initialize OpenLayers map here
      console.log('Initializing OpenLayers satellite view...')
      
      // Mock selected block for demo
      selectedBlock.value = {
        name: 'Bulk1',
        type: 'Warehouse',
        occupancyRate: 0.65
      }
    })
    
    return {
      mapContainer,
      selectedBlock
    }
  }
}
</script>

<style scoped>
.satellite-view-container {
  font-family: 'Inter', sans-serif;
}
</style>

