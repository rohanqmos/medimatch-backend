const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Resolve '@/' → src/ and '@/app' → frontend/app/ (src and app sibling dirs)
// Actually, we just need std path aliases so that screens in src/ resolve @/ imports
module.exports = config;
