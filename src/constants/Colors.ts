/**
 * SMSLive247 Official Brand Colors
 * Official brand identity colors for SMSLive247 mobile app
 */

export const Colors = {
  // Official Brand Colors
  primary: '#007bff',        // Brand Blue
  primaryDark: '#0056b3',    // Darker Blue for gradients
  primaryLight: '#4dabf7',   // Lighter Blue for accents
  
  // Brand Orange (Accent)
  accent: '#ff4500',         // Brand Orange
  accentLight: '#ff6b33',    // Lighter Orange
  accentDark: '#cc3700',     // Darker Orange
  
  // Neutral Brand Colors
  background: '#ffffff',      // Pure White
  backgroundSecondary: '#f8f8fa',  // Light Grey
  backgroundDark: '#333333',  // Brand Black
  
  // Text Colors
  text: '#333333',           // Brand Black for text
  textSecondary: '#666666',  // Medium Grey
  textLight: '#ffffff',      // White text
  textMuted: '#999999',      // Light Grey text
  
  // Status Colors (keeping consistent with brand)
  success: '#28a745',        // Green for success
  error: '#dc3545',          // Red for errors  
  warning: '#ff4500',        // Brand Orange for warnings
  info: '#007bff',           // Brand Blue for info
  
  // UI Colors
  border: '#e1e5e9',         // Subtle border
  borderLight: '#f1f3f4',    // Very light border
  shadow: 'rgba(51, 51, 51, 0.1)',  // Subtle shadow using brand black
  overlay: 'rgba(51, 51, 51, 0.6)', // Overlay using brand black
  
  // Gradient combinations
  gradientPrimary: ['#007bff', '#0056b3'],      // Blue gradient
  gradientAccent: ['#ff4500', '#cc3700'],       // Orange gradient
  gradientBackground: ['#ffffff', '#f8f8fa'],   // Subtle white to grey
  
  // Interactive states
  buttonPrimary: '#007bff',
  buttonPrimaryHover: '#0056b3',
  buttonSecondary: '#f8f8fa',
  buttonSecondaryHover: '#e9ecef',
  
} as const;

export type ColorKey = keyof typeof Colors;