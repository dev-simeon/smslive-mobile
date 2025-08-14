/**
 * Design System - Sizes and Spacing
 * Consistent sizing for the entire app
 */

export const Sizes = {
  // Spacing (based on 4pt grid system)
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,

  // Font sizes
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    display: 48,
  },

  // Border radius
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    round: 50,
  },

  // Icon sizes
  icon: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 32,
    xl: 48,
    xxl: 64,
  },

  // Screen dimensions (will be updated with actual device dimensions)
  screen: {
    width: 375,  // Default iPhone width
    height: 812, // Default iPhone height
  },
} as const;

export type SizeKey = keyof typeof Sizes;