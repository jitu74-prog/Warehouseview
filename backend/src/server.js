import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import compression from 'compression'
import rateLimit from 'express-rate-limit'
import { createServer } from 'http'
import { Server } from 'socket.io'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config()

const app = express()
const server = createServer(app)

// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
})

// Middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://cdn.jsdelivr.net"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "ws:", "wss:"]
    }
  }
}))

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  credentials: true
}))

app.use(compression())
app.use(morgan('combined'))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
})
app.use('/api/', limiter)

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'GC Planning Backend',
    version: '1.0.0'
  })
})

// API Routes
app.use('/api/heap-areas', (req, res) => {
  // Mock heap areas data
  res.json([
    {
      id: 1,
      name: 'Terminal Area A',
      code: 'TA-A',
      type: 'container',
      description: 'Main container storage area'
    },
    {
      id: 2,
      name: 'Terminal Area B',
      code: 'TA-B',
      type: 'general',
      description: 'General cargo storage area'
    },
    {
      id: 3,
      name: 'Warehouse Complex',
      code: 'WH-C',
      type: 'warehouse',
      description: 'Covered storage facility'
    }
  ])
})

app.use('/api/cargo-blocks', (req, res) => {
  // Mock cargo blocks data
  res.json([
    {
      id: 1,
      heapAreaId: 1,
      name: 'Block A1',
      type: 'ground',
      dimensions: { rows: 10, cols: 8, tiers: 1 },
      occupancyRate: 0.75
    },
    {
      id: 2,
      heapAreaId: 1,
      name: 'Block A2',
      type: 'rack',
      dimensions: { rows: 8, cols: 6, tiers: 4 },
      occupancyRate: 0.60
    },
    {
      id: 3,
      heapAreaId: 2,
      name: 'Block B1',
      type: 'warehouse',
      dimensions: { rows: 12, cols: 10, tiers: 3 },
      occupancyRate: 0.85
    }
  ])
})

app.use('/api/grid-cells', (req, res) => {
  // Mock grid cells data
  const mockCells = []
  for (let r = 1; r <= 10; r++) {
    for (let c = 1; c <= 8; c++) {
      mockCells.push({
        id: `${r}-${c}-1`,
        gridId: 1,
        coordinates: { r, c, t: 1 },
        cargoDetails: Math.random() > 0.7 ? {
          type: 'Steel Coils',
          weight: Math.floor(Math.random() * 5000) + 1000,
          volume: Math.floor(Math.random() * 100) + 10,
          status: ['planned', 'allocated', 'occupied'][Math.floor(Math.random() * 3)]
        } : null
      })
    }
  }
  res.json(mockCells)
})

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id)
  
  // Join room for real-time updates
  socket.on('join-terminal', (terminalId) => {
    socket.join(`terminal-${terminalId}`)
    console.log(`Client ${socket.id} joined terminal ${terminalId}`)
  })
  
  // Handle cargo allocation updates
  socket.on('cargo-allocated', (data) => {
    // Broadcast to all clients in the same terminal
    socket.to(`terminal-${data.terminalId}`).emit('cargo-updated', data)
  })
  
  // Handle grid selection updates
  socket.on('grid-selection', (data) => {
    socket.to(`terminal-${data.terminalId}`).emit('selection-updated', data)
  })
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id)
  })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack)
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong!'
  })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// Start server
const PORT = process.env.PORT || 3001
server.listen(PORT, () => {
  console.log(`🚀 GC Planning Backend running on port ${PORT}`)
  console.log(`📊 Health check: http://localhost:${PORT}/health`)
  console.log(`🔌 Socket.IO ready for real-time updates`)
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`)
})

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully')
  server.close(() => {
    console.log('Process terminated')
  })
})

export default app

