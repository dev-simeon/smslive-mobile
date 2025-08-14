const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Reduce console warnings in development
if (process.env.NODE_ENV === 'development') {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    // Filter out known React Native Web warnings that don't affect functionality
    const message = args.join(' ');
    if (
      message.includes('props.pointerEvents is deprecated') ||
      message.includes('Image: style.resizeMode is deprecated') ||
      message.includes('"shadow*" style props are deprecated') ||
      message.includes('Sitemap.js')
    ) {
      return; // Suppress these warnings
    }
    originalWarn.apply(console, args);
  };
}

module.exports = config;