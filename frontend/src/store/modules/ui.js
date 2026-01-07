// UI State Management Module
const state = {
  // Theme management
  isDarkMode: true,
  
  // Loading states
  isLoading: false,
  loadingMessage: 'Loading...',
  
  // Messages and notifications
  messages: [],
  messageIdCounter: 0,
  
  // Selection state
  selectedHeapAreaId: null,
  selectedBlockId: null,
  selectedCellIds: [],
  
  // View state
  currentView: 'satellite', // 'satellite' | 'grid'
  sidebarCollapsed: false,
  
  // Modal management
  activeModal: null,
  modalData: null,
  
  // Search and filters
  searchQuery: '',
  searchResults: [],
  
  // Active filters
  filters: {
    blockTypes: [],
    cargoTypes: [],
    statuses: [],
    occupancyRange: [0, 100]
  }
}

const getters = {
  // Theme getters
  isDarkMode: (state) => state.isDarkMode,
  
  // Loading getters
  isLoading: (state) => state.isLoading,
  loadingMessage: (state) => state.loadingMessage,
  
  // Message getters
  messages: (state) => state.messages,
  hasMessages: (state) => state.messages.length > 0,
  
  // Selection getters
  selectedHeapAreaId: (state) => state.selectedHeapAreaId,
  selectedBlockId: (state) => state.selectedBlockId,
  selectedCellIds: (state) => state.selectedCellIds,
  hasSelection: (state) => state.selectedCellIds.length > 0,
  
  // View getters
  currentView: (state) => state.currentView,
  isSatelliteView: (state) => state.currentView === 'satellite',
  isGridView: (state) => state.currentView === 'grid',
  sidebarCollapsed: (state) => state.sidebarCollapsed,
  
  // Modal getters
  activeModal: (state) => state.activeModal,
  modalData: (state) => state.modalData,
  hasActiveModal: (state) => !!state.activeModal,
  
  // Search getters
  searchQuery: (state) => state.searchQuery,
  searchResults: (state) => state.searchResults,
  hasSearchResults: (state) => state.searchResults.length > 0,
  
  // Filter getters
  filters: (state) => state.filters,
  hasActiveFilters: (state) => {
    const { blockTypes, cargoTypes, statuses, occupancyRange } = state.filters
    return blockTypes.length > 0 || 
           cargoTypes.length > 0 || 
           statuses.length > 0 || 
           occupancyRange[0] > 0 || 
           occupancyRange[1] < 100
  }
}

const mutations = {
  // Theme mutations
  SET_DARK_MODE(state, isDarkMode) {
    state.isDarkMode = isDarkMode
    
    // Update document class for Tailwind dark mode
    if (typeof document !== 'undefined') {
      if (isDarkMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
      
      // Store in localStorage
      localStorage.setItem('gc-planning-dark-mode', isDarkMode.toString())
    }
  },
  
  // Loading mutations
  SET_LOADING(state, { isLoading, message = 'Loading...' }) {
    state.isLoading = isLoading
    state.loadingMessage = message
  },
  
  // Message mutations
  ADD_MESSAGE(state, message) {
    const id = ++state.messageIdCounter
    state.messages.push({
      id,
      type: message.type || 'info',
      message: message.message,
      duration: message.duration || 5000,
      timestamp: Date.now()
    })
  },
  
  REMOVE_MESSAGE(state, messageId) {
    state.messages = state.messages.filter(msg => msg.id !== messageId)
  },
  
  CLEAR_MESSAGES(state) {
    state.messages = []
  },
  
  // Selection mutations
  SET_SELECTED_HEAP_AREA(state, heapAreaId) {
    state.selectedHeapAreaId = heapAreaId
    // Clear block and cell selections when heap area changes
    state.selectedBlockId = null
    state.selectedCellIds = []
  },
  
  SET_SELECTED_BLOCK(state, blockId) {
    state.selectedBlockId = blockId
    // Clear cell selection when block changes
    state.selectedCellIds = []
  },
  
  SET_SELECTED_CELLS(state, cellIds) {
    state.selectedCellIds = Array.isArray(cellIds) ? cellIds : [cellIds]
  },
  
  ADD_SELECTED_CELL(state, cellId) {
    if (!state.selectedCellIds.includes(cellId)) {
      state.selectedCellIds.push(cellId)
    }
  },
  
  REMOVE_SELECTED_CELL(state, cellId) {
    state.selectedCellIds = state.selectedCellIds.filter(id => id !== cellId)
  },
  
  CLEAR_SELECTION(state) {
    state.selectedCellIds = []
  },
  
  // View mutations
  SET_CURRENT_VIEW(state, view) {
    state.currentView = view
  },
  
  SET_SIDEBAR_COLLAPSED(state, collapsed) {
    state.sidebarCollapsed = collapsed
  },
  
  // Modal mutations
  SET_ACTIVE_MODAL(state, { modal, data = null }) {
    state.activeModal = modal
    state.modalData = data
  },
  
  CLOSE_MODAL(state) {
    state.activeModal = null
    state.modalData = null
  },
  
  // Search mutations
  SET_SEARCH_QUERY(state, query) {
    state.searchQuery = query
  },
  
  SET_SEARCH_RESULTS(state, results) {
    state.searchResults = results
  },
  
  // Filter mutations
  SET_FILTER(state, { filterType, value }) {
    if (state.filters.hasOwnProperty(filterType)) {
      state.filters[filterType] = value
    }
  },
  
  ADD_FILTER_VALUE(state, { filterType, value }) {
    if (Array.isArray(state.filters[filterType])) {
      if (!state.filters[filterType].includes(value)) {
        state.filters[filterType].push(value)
      }
    }
  },
  
  REMOVE_FILTER_VALUE(state, { filterType, value }) {
    if (Array.isArray(state.filters[filterType])) {
      state.filters[filterType] = state.filters[filterType].filter(v => v !== value)
    }
  },
  
  CLEAR_FILTERS(state) {
    state.filters = {
      blockTypes: [],
      cargoTypes: [],
      statuses: [],
      occupancyRange: [0, 100]
    }
  }
}

const actions = {
  // Theme actions
  toggleDarkMode({ commit, state }) {
    commit('SET_DARK_MODE', !state.isDarkMode)
  },
  
  setDarkMode({ commit }, isDarkMode) {
    commit('SET_DARK_MODE', isDarkMode)
  },
  
  initializeTheme({ commit }) {
    // Check localStorage for saved theme preference
    if (typeof localStorage !== 'undefined') {
      const savedTheme = localStorage.getItem('gc-planning-dark-mode')
      if (savedTheme !== null) {
        commit('SET_DARK_MODE', savedTheme === 'true')
      }
    }
  },
  
  // Loading actions
  setLoading({ commit }, payload) {
    commit('SET_LOADING', payload)
  },
  
  showLoading({ commit }, message = 'Loading...') {
    commit('SET_LOADING', { isLoading: true, message })
  },
  
  hideLoading({ commit }) {
    commit('SET_LOADING', { isLoading: false })
  },
  
  // Message actions
  showMessage({ commit }, message) {
    commit('ADD_MESSAGE', message)
    
    // Auto-dismiss message after duration
    if (message.duration && message.duration > 0) {
      setTimeout(() => {
        commit('REMOVE_MESSAGE', state.messageIdCounter)
      }, message.duration)
    }
  },
  
  dismissMessage({ commit }, messageId) {
    commit('REMOVE_MESSAGE', messageId)
  },
  
  clearMessages({ commit }) {
    commit('CLEAR_MESSAGES')
  },
  
  // Selection actions
  selectHeapArea({ commit }, heapAreaId) {
    commit('SET_SELECTED_HEAP_AREA', heapAreaId)
  },
  
  selectBlock({ commit }, blockId) {
    commit('SET_SELECTED_BLOCK', blockId)
  },
  
  selectCells({ commit }, cellIds) {
    commit('SET_SELECTED_CELLS', cellIds)
  },
  
  addCellToSelection({ commit }, cellId) {
    commit('ADD_SELECTED_CELL', cellId)
  },
  
  removeCellFromSelection({ commit }, cellId) {
    commit('REMOVE_SELECTED_CELL', cellId)
  },
  
  clearSelection({ commit }) {
    commit('CLEAR_SELECTION')
  },
  
  // View actions
  setCurrentView({ commit }, view) {
    commit('SET_CURRENT_VIEW', view)
  },
  
  toggleSidebar({ commit, state }) {
    commit('SET_SIDEBAR_COLLAPSED', !state.sidebarCollapsed)
  },
  
  // Modal actions
  openModal({ commit }, { modal, data = null }) {
    commit('SET_ACTIVE_MODAL', { modal, data })
  },
  
  closeModal({ commit }) {
    commit('CLOSE_MODAL')
  },
  
  // Search actions
  setSearchQuery({ commit }, query) {
    commit('SET_SEARCH_QUERY', query)
  },
  
  async performSearch({ commit, state }, query) {
    commit('SET_SEARCH_QUERY', query)
    
    // TODO: Implement actual search logic
    // For now, return mock results
    const mockResults = [
      { id: 1, type: 'block', name: 'Warehouse Block A1', description: 'Main storage area' },
      { id: 2, type: 'cargo', name: 'Steel Coils Batch #123', description: 'Heavy cargo allocation' }
    ]
    
    commit('SET_SEARCH_RESULTS', mockResults)
  },
  
  // Filter actions
  setFilter({ commit }, { filterType, value }) {
    commit('SET_FILTER', { filterType, value })
  },
  
  addFilterValue({ commit }, { filterType, value }) {
    commit('ADD_FILTER_VALUE', { filterType, value })
  },
  
  removeFilterValue({ commit }, { filterType, value }) {
    commit('REMOVE_FILTER_VALUE', { filterType, value })
  },
  
  clearFilters({ commit }) {
    commit('CLEAR_FILTERS')
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}

