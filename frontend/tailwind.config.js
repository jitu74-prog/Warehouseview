/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // Terminal Operations Color Palette
      colors: {
        // Primary terminal colors
        terminal: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617'
        },
        
        // Cargo status colors
        cargo: {
          planned: '#3b82f6',    // Blue
          allocated: '#f59e0b',  // Amber
          occupied: '#10b981',   // Emerald
          blocked: '#ef4444',    // Red
          maintenance: '#8b5cf6' // Purple
        },
        
        // Grid type colors
        grid: {
          ground: '#22c55e',     // Green
          rack: '#3b82f6',       // Blue
          warehouse: '#8b5cf6',  // Purple
          roro: '#f59e0b',       // Amber
          liquid: '#06b6d4'      // Cyan
        },
        
        // Occupancy level colors
        occupancy: {
          empty: '#22c55e',      // Green
          low: '#84cc16',        // Lime
          medium: '#f59e0b',     // Amber
          high: '#f97316',       // Orange
          full: '#ef4444'        // Red
        }
      },
      
      // Custom font family
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace']
      },
      
      // Custom animations
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out'
      },
      
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      },
      
      // Custom spacing for grid layouts
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      },
      
      // Custom grid configurations
      gridTemplateColumns: {
        '16': 'repeat(16, minmax(0, 1fr))',
        '20': 'repeat(20, minmax(0, 1fr))',
        '24': 'repeat(24, minmax(0, 1fr))'
      },
      
      // Custom shadows for depth
      boxShadow: {
        'terminal': '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)',
        'terminal-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.2)'
      },
      
      // Custom border radius
      borderRadius: {
        'terminal': '0.375rem'
      }
    },
  },
  plugins: [
    // Add any additional Tailwind plugins here
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography')
  ],
}

