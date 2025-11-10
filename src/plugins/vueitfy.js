import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'

// Custom Spacing
const spacingVariables = {
  'space-xs': '4px',
  'space-sm': '8px',
  'space-md': '16px',
  'space-lg': '24px',
  'space-xl': '40px',
}
// Custom font size
const fontVariables = {
  'font-xs': '12px',
  'font-sm': '14px',
  'font-md': '1.7rem',
  'font-lg': '20px',
  'font-xl': '28px',
  'font-xxl': '36px',
}

// Combine spacing + font variables
const sharedVariables = { ...spacingVariables, ...fontVariables }


// Light Theme
const lightTheme = {
  dark: false,
  colors: {
    primary: '#3F5AEA',
    secondary: '#2E7D32',
    accent: '#00C4CC',
    success: '#4CAF50',
    error: '#F44336',
    warning: '#FFC107',
    background: '#F9FAFB',
    surface: '#FFFFFF',
    textPrimary: '#111827',
    textSecondary: '#6B7280',
    divider: '#E5E7EB',
  },
  variables: sharedVariables,
}

// Dark Theme
const darkTheme = {
  dark: true,
  colors: {
    primary: '#3F5AEA',
    secondary: '#50C878',
    accent: '#00C4CC',
    success: '#4CAF50',
    error: '#FF6B6B',
    warning: '#FFD166',
    background: '#0F172A',
    surface: '#1E293B',   
    textPrimary: '#F9FAFB',
    textSecondary: '#CBD5E1',
    divider: '#334155',
  },
  variable: sharedVariables,
}

export default createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
  },
  theme: {
    defaultTheme: 'lightTheme',
    themes: {
      lightTheme,
      darkTheme,
    },
  },
})