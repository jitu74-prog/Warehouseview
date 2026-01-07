# GC Planning UI - Terminal Operations

A high-density, data-rich Terminal Operations application for **General Cargo (GC) Planning**. This tool allows yard planners to manage cargo storage areas, configure grid-based storage blocks (ground, rack, warehouse), and allocate specific cargo items to these locations with real-time visual updates.

## 🚀 Features

### Core Functionality
- **🗺️ Satellite View**: OpenLayers-based interactive map showing warehouse blocks, RORO areas, liquid storage tanks, and rack storage
- **📊 Grid System**: Detailed grid visualization with multi-cell cargo spanning capability
- **📦 Cargo Management**: Allocate and track cargo across different storage types (break bulk, bulk, liquid, containers)
- **🔄 Real-time Updates**: Live synchronization of cargo movements and allocations
- **🌙 Dark Mode**: Professional operations center aesthetic with dark theme support

### Storage Types
- **Warehouse Blocks**: Large storage areas (Bulk1-4)
- **Liquid Storage**: Circular tank storage (Liq1-9)
- **RORO Areas**: Roll-on/Roll-off vehicle storage (R01-R04)
- **Rack Storage**: Vertical tiered storage with detailed grid cells (Van1)

### Technical Features
- **Multi-cell Spanning**: Cargo can span across multiple grid cells
- **Clean Architecture**: Strict separation with Anti-Corruption Layer (ACL)
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **High Performance**: Optimized for large datasets and concurrent users

## 🛠️ Tech Stack

### Frontend
- **Vue 3** with Composition API
- **Vuex 4** for state management
- **OpenLayers 8** for satellite mapping
- **Tailwind CSS** for styling
- **Lucide Vue** for icons
- **Vite** for build tooling

### Backend
- **Node.js** with Express
- **PostgreSQL** database
- **Drizzle ORM** for database operations
- **Socket.io** for real-time updates
- **JWT** for authentication

## 📁 Project Structure

```
gc-planning-ui/
├── frontend/                 # Vue 3 frontend application
│   ├── src/
│   │   ├── components/      # Reusable Vue components
│   │   │   ├── satellite/   # OpenLayers satellite view components
│   │   │   ├── grid/        # Grid system components
│   │   │   ├── layout/      # Layout components (header, sidebar)
│   │   │   └── forms/       # Dynamic form components
│   │   ├── views/           # Page-level components
│   │   ├── store/           # Vuex store modules
│   │   ├── services/        # API and ACL services
│   │   ├── models/          # Domain models (ES6+ classes)
│   │   ├── utils/           # Utility functions
│   │   └── styles/          # Global styles and themes
│   └── package.json
├── backend/                 # Node.js backend application
│   ├── src/
│   │   ├── domain/          # Domain models and business logic
│   │   ├── controllers/     # Request handlers
│   │   ├── services/        # Business services
│   │   ├── acl/             # Anti-Corruption Layer
│   │   ├── db/              # Database schema and migrations
│   │   └── routes/          # API routes
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm 9+
- PostgreSQL 14+
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gc-planning-ui
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   ```bash
   # Backend environment
   cp backend/.env.example backend/.env
   # Edit backend/.env with your database credentials
   
   # Frontend environment (optional)
   cp frontend/.env.example frontend/.env
   ```

4. **Set up the database**
   ```bash
   # Create database
   createdb gc_planning
   
   # Run migrations
   cd backend
   npm run db:migrate
   
   # Seed initial data
   npm run db:seed
   ```

5. **Start the development servers**
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or start individually
   npm run dev:frontend  # http://localhost:3000
   npm run dev:backend   # http://localhost:3001
   ```

## 🗺️ Satellite View Design

The satellite view is based on a professional terminal operations layout featuring:

- **Left Panel**: Vertical rack storage (Van1) with detailed grid visualization
- **Center Area**: Horizontal RORO sections (R01-R04) for vehicle storage
- **Right Area**: Large warehouse blocks (Bulk1-Bulk4) for general cargo
- **Top Right**: Circular liquid storage tanks (Liq1-Liq9)
- **Interactive Features**: Click blocks for details, zoom/pan controls, layer toggles

## 📊 Data Models

### HeapArea
- Terminal zones and storage areas
- Coordinates for OpenLayers mapping
- Type classification (terminal, yard, warehouse, roro, liquid)

### CargoBlockGrid
- Storage blocks within heap areas
- Grid dimensions (rows, cols, tiers)
- Physical properties and spatial data

### GridCell
- Individual storage locations
- Multi-cell spanning support
- Cargo allocation and status tracking

### CargoTypes
- Master data for different cargo categories
- Visual properties and handling requirements
- Default dimensions and weights

## 🔧 Development

### Available Scripts

```bash
# Development
npm run dev                 # Start both frontend and backend
npm run dev:frontend        # Start frontend only
npm run dev:backend         # Start backend only

# Building
npm run build              # Build both applications
npm run build:frontend     # Build frontend only
npm run build:backend      # Build backend only

# Testing
npm run test               # Run all tests
npm run test:frontend      # Run frontend tests
npm run test:backend       # Run backend tests

# Linting
npm run lint               # Lint all code
npm run lint:frontend      # Lint frontend code
npm run lint:backend       # Lint backend code

# Database
npm run db:generate        # Generate new migration
npm run db:migrate         # Run migrations
npm run db:seed            # Seed database
npm run db:studio          # Open Drizzle Studio
```

### Code Style

- **ESLint** for code linting
- **Prettier** for code formatting
- **Conventional Commits** for commit messages
- **Clean Architecture** principles

## 🌐 API Documentation

The backend provides RESTful APIs for:

- **Heap Areas**: `/api/heap-areas`
- **Cargo Blocks**: `/api/cargo-blocks`
- **Grid Cells**: `/api/grid-cells`
- **Cargo Types**: `/api/cargo-types`
- **Operations**: `/api/operations`

WebSocket endpoints for real-time updates:
- **Block Updates**: `block:updated`
- **Cargo Movements**: `cargo:moved`
- **System Notifications**: `system:notification`

## 🚀 Deployment

### Production Build

```bash
# Build for production
npm run build

# The built files will be in:
# - frontend/dist/ (static files)
# - backend/dist/ (if applicable)
```

### Environment Variables

**Backend (.env)**
```env
NODE_ENV=production
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_NAME=gc_planning
DB_USER=your_user
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret
```

**Frontend (.env)**
```env
VITE_API_BASE_URL=http://localhost:3001/api
VITE_WS_URL=http://localhost:3001
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation in `/docs`

## 🎯 Roadmap

- [ ] Advanced cargo optimization algorithms
- [ ] Mobile app for field operations
- [ ] Integration with external TOS systems
- [ ] Advanced reporting and analytics
- [ ] Multi-language support
- [ ] Offline mode capability

---

**Built with ❤️ for Terminal Operations Teams**

